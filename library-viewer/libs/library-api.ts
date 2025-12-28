import fs from "node:fs";
import path from "node:path";

import type {
  FileData,
  FileNode,
  LibraryData,
  LibraryFileData,
  TestFileData,
} from "~/types/library";

const DATA_PATH = path.join(process.cwd(), "public", "library-data.json");

let cachedData: LibraryData | null = null;

export async function getLibraryData(): Promise<LibraryData> {
  if (cachedData && process.env.NODE_ENV === "production") {
    return cachedData;
  }

  try {
    const json = await fs.promises.readFile(DATA_PATH, "utf-8");
    cachedData = JSON.parse(json) as LibraryData;
    return cachedData;
  } catch (e) {
    console.error("Failed to load library data", e);
    throw e;
  }
}

export async function getTree(): Promise<FileNode> {
  const data = await getLibraryData();
  return data.tree;
}

export async function getFile(pathStr: string): Promise<FileData | null> {
  const data = await getLibraryData();
  return data.files[pathStr] || null;
}

export async function getRootFile(): Promise<FileData | null> {
  const data = await getLibraryData();
  return data.files["@root"] || null;
}

export async function getDependencies(
  file: LibraryFileData | TestFileData,
): Promise<LibraryFileData[]> {
  const dependencies = await Promise.all(
    file.dependencies.map((depPath) => getFile(depPath)),
  );
  return dependencies.filter(
    (dep) => dep !== null && dep.type === "library",
  ) as LibraryFileData[];
}

export async function getDependents(
  file: LibraryFileData,
): Promise<(LibraryFileData | TestFileData)[]> {
  const dependents = await Promise.all(
    file.dependents.map((depPath) => getFile(depPath)),
  );
  return dependents.filter(
    (dep) => dep !== null && (dep.type === "library" || dep.type === "test"),
  );
}

export async function getAllPaths(): Promise<string[]> {
  const data = await getLibraryData();
  return Object.keys(data.files);
}

export async function getDirectoryChildren(
  pathStr: string,
): Promise<FileNode[]> {
  const tree = await getTree();
  if (!pathStr) return tree.children || [];

  const parts = pathStr.split("/");
  let current: FileNode | undefined = tree;

  for (const part of parts) {
    if (!current || !current.children) return [];
    current = current.children.find((c) => c.name === part);
  }

  return current?.children || [];
}
