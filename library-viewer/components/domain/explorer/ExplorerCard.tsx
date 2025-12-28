import Link from "next/link";

import { Card, CardHeader } from "~/components/ui/Card";
import { getDirectoryChildren, getFile } from "~/libs/library-api";
import type {
  DirectoryFileData,
  FileData,
  RootFileData,
} from "~/types/library";

import { MaterialSymbol } from "../../ui/MaterialSymbol";
import { StatusBadge } from "../file/StatusBadge";

type Props = {
  file: RootFileData | DirectoryFileData;
};

export async function ExplorerCard({ file }: Props) {
  const childrenNode = await getDirectoryChildren(file.path);
  const children = (
    await Promise.all(childrenNode.map((child) => getFile(child.path)))
  ).filter((child) => child !== null);

  return (
    <Card>
      <CardHeader>
        <h3 className="font-bold text-primary text-sm">Name</h3>
      </CardHeader>
      {children.length === 0 ? (
        <div className="p-4 text-secondary text-xs">No files</div>
      ) : (
        <ul className="flex flex-col">
          {children.map((file, i) => (
            <ExplorerListItem
              file={file}
              className={
                i !== children.length - 1
                  ? "border-border-dark border-b"
                  : undefined
              }
              key={file.path}
            />
          ))}
        </ul>
      )}
    </Card>
  );
}

type ExplorerListItemProps = {
  file: FileData;
  className?: string;
};

export function ExplorerListItem({ file, className }: ExplorerListItemProps) {
  const isFile = file.type === "library" || file.type === "test";

  return (
    <li className={className}>
      <Link
        className="group flex items-center justify-between p-4 hover:bg-primary/5"
        href={`/${file.path}`}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <MaterialSymbol size={22}>
            {isFile ? "draft" : "folder"}
          </MaterialSymbol>
          <span className="text-primary text-sm group-hover:underline">
            {file.title}
          </span>
        </div>
        {isFile && (
          <StatusBadge status={file.verification.status} showLabel={false} />
        )}
      </Link>
    </li>
  );
}
