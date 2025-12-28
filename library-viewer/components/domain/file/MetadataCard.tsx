import { Card, CardHeader } from "~/components/ui/Card";
import { MaterialSymbol } from "~/components/ui/MaterialSymbol";
import { getGitHubCommitUrl, getGitHubFileUrl } from "~/libs/github";
import type { LibraryFileData, TestFileData } from "~/types/library";

interface Props {
  file: LibraryFileData | TestFileData;
}

export function MetadataCard({ file }: Props) {
  return (
    <Card>
      <CardHeader>
        <h3 className="font-bold text-primary text-sm">Metadata</h3>
      </CardHeader>
      <div className="p-4">
        <ul className="space-y-4">
          <li className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-secondary">
              <MaterialSymbol size={22}>update</MaterialSymbol>
              <span>Last Updated</span>
            </div>
            <span className="font-mono text-secondary text-xs">
              {new Date(file.lastUpdated).toLocaleString()}
            </span>
          </li>
          <li className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-secondary">
              <MaterialSymbol size={22}>commit</MaterialSymbol>
              <span>Commit</span>
            </div>
            <a
              href={getGitHubCommitUrl(file.commit)}
              className="link-external font-mono text-xs"
              title={file.commit}
              target="_blank"
              rel="noreferrer"
            >
              {file.commit.substring(0, 7)}
            </a>
          </li>
          <li className="mt-2 flex items-center justify-between border-border-dark border-t pt-4 text-sm">
            <div className="flex items-center gap-2 text-secondary">
              <MaterialSymbol size={22}>folder</MaterialSymbol>
              <span>Repository</span>
            </div>
            <a
              className="link-external group flex items-center gap-1 text-xs hover:no-underline"
              href={getGitHubFileUrl(file.path)}
              target="_blank"
              rel="noreferrer"
            >
              <span className="group-hover:underline">GitHub</span>
              <MaterialSymbol>open_in_new</MaterialSymbol>
              <span className="sr-only">Opens in a new tab</span>
            </a>
          </li>
        </ul>
      </div>
    </Card>
  );
}
