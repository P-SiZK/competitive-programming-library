import { GITHUB_MAIN_BRANCH, GITHUB_REPOSITORY_URL } from "~/constants/env";

const LIBRARY_ROOT_PATH = "cp-library";

export function getGitHubFileUrl(filePath: string): string {
  return `${GITHUB_REPOSITORY_URL}/blob/${GITHUB_MAIN_BRANCH}/${LIBRARY_ROOT_PATH}/${filePath}`;
}

export function getGitHubCommitUrl(commitHash: string): string {
  return `${GITHUB_REPOSITORY_URL}/commit/${commitHash}`;
}
