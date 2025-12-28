export interface LibraryData {
  tree: FileNode;
  files: Record<string, FileData>;
}

export interface FileNode {
  name: string;
  path: string;
  title: string;
  type: "directory" | "file";
  children?: FileNode[];
}

export type VerificationStatus =
  | "verified"
  | "failed"
  | "skipped"
  | "not_tested";

export type TestResultStatus = VerificationStatus;

export interface ProblemData {
  url: string;
  title: string;
}

interface FileDataBase {
  path: string;
  title: string;
  docs: DocsData;
}

interface SourceFileData extends FileDataBase {
  lastUpdated: string;
  commit: string;
  lineCount: number;
  content: string;
  dependencies: string[];
  dependents: string[];
}

export interface LibraryFileData extends SourceFileData {
  type: "library";
  verification: {
    status: VerificationStatus;
    results: LibraryVerificationResult[];
  };
}

export interface TestFileData extends SourceFileData {
  type: "test";
  problem?: ProblemData;
  verification: {
    status: VerificationStatus;
    results: TestExecutionResult[];
  };
}

export interface DirectoryFileData extends FileDataBase {
  type: "directory";
}

export interface RootFileData extends FileDataBase {
  type: "root";
}

export type FileData =
  | LibraryFileData
  | TestFileData
  | DirectoryFileData
  | RootFileData;

export interface DocsData {
  content: string;
}

export interface LibraryVerificationResult {
  path: string;
  status: VerificationStatus;
}

export interface TestExecutionResult {
  name: string;
  status: TestResultStatus;
  problem?: string;
  slowest?: number;
  heaviest?: number;
  elapsed?: number;
}
