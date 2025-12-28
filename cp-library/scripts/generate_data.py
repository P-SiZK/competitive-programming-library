import argparse
import json
import pathlib
import subprocess
from logging import getLogger, NullHandler
from typing import Any, Dict, List, Optional

from competitive_verifier.models import VerificationInput, VerifyCommandResult

# Set up a null handler for the logger to avoid "No handler found" warnings
# if competitive-verifier is used as a library.
logger = getLogger("competitive_verifier")
logger.addHandler(NullHandler())

# Define paths
ROOT_DIR = pathlib.Path(__file__).parent.parent.parent.resolve()
CPLIB_DIR = ROOT_DIR / "cp-library"
VIEWER_DIR = ROOT_DIR / "library-viewer"
SRC_DIR = CPLIB_DIR / "src"
TEST_DIR = CPLIB_DIR / "test"
DOCS_DIR = CPLIB_DIR / "docs"
OUTPUT_PATH = VIEWER_DIR / "public" / "library-data.json"

def get_git_info(path: pathlib.Path) -> Dict[str, str]:
    try:
        # %cI: committer date, ISO 8601-like format
        # %H: commit hash
        output = subprocess.check_output(
            ["git", "log", "-1", "--format=%cI %H", str(path)],
            text=True
        ).strip()
        if not output:
            return {"date": "", "commit": ""}
        parts = output.split(" ", 1)
        return {"date": parts[0], "commit": parts[1] if len(parts) > 1 else ""}
    except Exception:
        return {"date": "", "commit": ""}

def extract_front_matter(content: str) -> Dict[str, str]:
    front_matter = {}
    lines = content.splitlines()
    if not lines or lines[0].strip() != "---":
        return front_matter
    
    for line in lines[1:]:
        if line.strip() == "---":
            break
        parts = line.split(":", 1)
        if len(parts) == 2:
            front_matter[parts[0].strip()] = parts[1].strip()
    return front_matter

# Helper to get relative path from CPLIB_DIR
def get_rel_path(p: pathlib.Path) -> Optional[str]:
    try:
        # Case 1: p is relative to CWD (repo root) or absolute
        return p.resolve().relative_to(CPLIB_DIR).as_posix()
    except (ValueError, RuntimeError):
        pass

    try:
        # Case 2: p is relative to CPLIB_DIR
        return (CPLIB_DIR / p).resolve().relative_to(CPLIB_DIR).as_posix()
    except (ValueError, RuntimeError):
        pass
        
    return None

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify-files", default=CPLIB_DIR / "competitive-verifier-result" / "verify_files.json", help="Path to verify_files.json")
    parser.add_argument("--verify-result", default=CPLIB_DIR / "competitive-verifier-result" / "result.json", help="Path to verification result JSON")
    args = parser.parse_args()

    # Ensure output directory exists
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    print("Running competitive-verifier to collect library data...")
    print(f"Loading verify_files from {args.verify_files}...")
    resolved = VerificationInput.parse_file_relative(args.verify_files)

    print(f"Loading verification result from {args.verify_result}...")
    result = VerifyCommandResult.parse_file_relative(args.verify_result)
    
    print("Processing files...")

    files_data: Dict[str, Dict[str, Any]] = {}

    # 1. Initialize all files found in VerificationInput (both src and test)
    for path_obj, verif_file in resolved.files.items():
        rel_path = get_rel_path(path_obj)
        if not rel_path:
            continue
        abs_path = CPLIB_DIR / rel_path

        # Determine type
        file_type = ""
        if rel_path.startswith("src/"):
            file_type = "library"
        elif rel_path.startswith("test/"):
            file_type = "test"
        else:
            continue # Skip files outside src and test

        # Read content
        try:
            content = abs_path.read_text(encoding="utf-8")
            line_count = len(content.splitlines())
        except Exception:
            content = ""
            line_count = 0

        # Read documentation if exists
        doc_content = ""
        doc_title = ""
        try:
            # Map rel_path (src/foo.hpp) to docs/src/foo.md
            # Map rel_path (test/bar.test.cpp) to docs/test/bar.test.md
            doc_path = DOCS_DIR / pathlib.Path(rel_path).with_suffix(".md")
            if doc_path.exists():
                doc_content = doc_path.read_text(encoding="utf-8")
                # Extract title from front matter using helper function
                doc_title = extract_front_matter(doc_content).get("title", "")
        except Exception:
            pass

        # Extract attributes and PROBLEM
        attributes = {k: v for k, v in verif_file.document_attributes.items() if not k.startswith('*')}
        
        problem_url = attributes.get("PROBLEM")
        if isinstance(problem_url, list):
            problem_url = str(problem_url[0]) if problem_url else None
        elif problem_url is not None:
            problem_url = str(problem_url)
            
        problem_data = None
        if problem_url:
            problem_data = {
                "url": problem_url,
                "title": problem_url.rstrip("/").split("/")[-1]
            }

        dependencies = []
        for dep in verif_file.dependencies:
            dep_rel = get_rel_path(dep)
            if dep_rel and dep_rel != rel_path:
                dependencies.append(dep_rel)

        git_info = get_git_info(abs_path)
        files_data[rel_path] = {
            "path": rel_path,
            "type": file_type,
            "title": doc_title or abs_path.name,
            "lastUpdated": git_info["date"],
            "commit": git_info["commit"],
            "lineCount": line_count,
            "content": content,
            "docs": {
                "content": doc_content,
            },
            "verification": {
                "status": "not_tested", # Default
                "results": []
            },
            "dependencies": dependencies,
            "dependents": [], # To be computed
        }
        
        if file_type == "test":
            files_data[rel_path]["problem"] = problem_data

    # 2. Process Verification Results (Test Execution Results)
    if result.files:
        for path_obj, file_res in result.files.items():
            rel_path = get_rel_path(path_obj)
            if not rel_path or rel_path not in files_data:
                continue
            
            # This is usually a test file
            verifications = []
            statuses = []
            
            for v in file_res.verifications:
                raw_status = v.status.value if hasattr(v.status, "value") else str(v.status)
                # Normalize status
                if raw_status == "success":
                    status = "verified"
                elif raw_status == "failure":
                    status = "failed"
                else:
                    status = "skipped"

                statuses.append(status)
                
                verifications.append({
                    "name": getattr(v, "verification_name", ""),
                    "status": status,
                    "problem": getattr(v, "problem", None),
                    "slowest": getattr(v, "slowest", None),
                    "heaviest": getattr(v, "heaviest", None),
                    "elapsed": getattr(v, "elapsed", None),
                })
            
            # Determine status for this file
            overall_status = "verified"
            if "failed" in statuses:
                overall_status = "failed"
            elif "skipped" in statuses and "verified" not in statuses:
                overall_status = "skipped"
            
            files_data[rel_path]["verification"]["results"] = verifications
            files_data[rel_path]["verification"]["status"] = overall_status
            
            # Backfill problem data if missing from attributes
            if files_data[rel_path]["type"] == "test" and files_data[rel_path].get("problem") is None:
                for v in file_res.verifications:
                    p_url = getattr(v, "problem", None)
                    if p_url:
                        files_data[rel_path]["problem"] = {
                            "url": p_url,
                            "title": p_url.rstrip("/").split("/")[-1]
                        }
                        break

    # 3. Compute Dependents and Propagate Verification Status to Libraries
    # First, build dependents list
    for rel_path, data in files_data.items():
        for dep in data["dependencies"]:
            if dep in files_data:
                files_data[dep]["dependents"].append(rel_path)

    # Now compute status for libraries based on dependents (tests)
    for rel_path, data in files_data.items():
        if data["type"] == "library":
            # Find all tests that depend on this library
            test_dependents = [d for d in data["dependents"] if files_data[d]["type"] == "test"]
            
            if not test_dependents:
                data["verification"]["status"] = "not_tested"
            else:
                # Aggregate status of these tests
                test_statuses = [files_data[t]["verification"]["status"] for t in test_dependents]
                
                if "failed" in test_statuses:
                    data["verification"]["status"] = "failed"
                elif "verified" in test_statuses:
                    data["verification"]["status"] = "verified"
                else:
                    data["verification"]["status"] = "skipped"

            # Add summary of verifying tests to results
            data["verification"]["results"] = [
                {
                    "path": t,
                    "status": files_data[t]["verification"]["status"],
                }
                for t in test_dependents
            ]

    # 4. Process Directories
    directories = set()
    for path in files_data.keys():
        parts = path.split("/")
        for i in range(len(parts) - 1):
            dir_path = "/".join(parts[:i+1])
            directories.add(dir_path)

    for dir_path in directories:
        # Check docs/dir_path/index.md
        doc_path = DOCS_DIR / dir_path / "index.md"
        doc_content = ""
        doc_title = ""
        
        if doc_path.exists():
            try:
                doc_content = doc_path.read_text(encoding="utf-8")
                doc_title = extract_front_matter(doc_content).get("title", "")
            except Exception:
                pass
        
        files_data[dir_path] = {
            "path": dir_path,
            "type": "directory",
            "title": doc_title or pathlib.Path(dir_path).name,
            "docs": {
                "content": doc_content,
            },
        }
    
    # 5. Process Root Document
    root_doc_path = DOCS_DIR / "index.md"
    if root_doc_path.exists():
        try:
            doc_content = root_doc_path.read_text(encoding="utf-8")
            front_matter = extract_front_matter(doc_content)
            doc_title = front_matter.get("title", "Home")
            git_info = get_git_info(root_doc_path)
            
            # Add a special entry for the root page.
            # This won't be part of the tree, but will be available for app/page.tsx
            files_data["@root"] = {
                "path": "", # Root path
                "type": "root", # Special type
                "title": doc_title,
                "docs": {
                    "content": doc_content,
                },
            }
        except Exception as e:
            print(f"Warning: Could not process root document {root_doc_path}: {e}")
    
    # Create tree structure for navigation
    # Exclude the special @root key from tree generation
    tree_paths = [p for p in files_data.keys() if p != "@root"]
    tree = build_tree(tree_paths, files_data)

    final_data = {
        "tree": tree,
        "files": files_data,
    }

    print(f"Writing data for {len(files_data)} files to {OUTPUT_PATH}...")
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(final_data, f, ensure_ascii=False, indent=2)

    print("Done.")


def build_tree(paths: List[str], files_data: Dict[str, Dict[str, Any]]) -> Dict[str, Any]:
    tree: Dict[str, Any] = {"name": "root", "title": "Root", "type": "directory", "children": []}

    for path in sorted(paths):
        parts = path.split("/")
        node = tree
        for i, part in enumerate(parts):
            is_file = i == len(parts) - 1
            children = node.get("children")
            if children is None:
                children = []
                node["children"] = children

            child_node = next((n for n in children if n["name"] == part), None)
            if not child_node:
                child_node = {
                    "name": part,
                    "path": "/".join(parts[:i + 1]),
                    "title": part,
                    "type": "file" if is_file else "directory",
                }
                
                # Enrich with title from files_data
                if child_node["path"] in files_data:
                    child_node["title"] = files_data[child_node["path"]].get("title", part)

                children.append(child_node)
            
            if not is_file:
                child_node["type"] = "directory"
            node = child_node
    return tree


if __name__ == "__main__":
    main()
