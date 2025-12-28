import Link from "next/link";

import { StatusBadge } from "~/components/domain/file/StatusBadge";
import { Card, CardHeader } from "~/components/ui/Card";
import type { LibraryFileData, TestFileData } from "~/types/library";

interface Props {
  title: string;
  files: (LibraryFileData | TestFileData)[];
  emptyMessage: string;
  countLabel: string;
}

export function FileListCard({
  title,
  files,
  emptyMessage,
  countLabel,
}: Props) {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <h3 className="font-bold text-primary text-sm">{title}</h3>
        <span className="rounded-full border border-primary/5 bg-primary/10 px-2 py-0.5 font-bold text-[10px] text-secondary uppercase">
          {files.length} {countLabel}
        </span>
      </CardHeader>
      {files.length === 0 ? (
        <div className="p-4 text-secondary text-xs">{emptyMessage}</div>
      ) : (
        <ul className="flex flex-col">
          {files.map((file, i) => (
            <FileListItem
              file={file}
              className={
                i !== files.length - 1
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

type FileListItemProps = {
  file: LibraryFileData | TestFileData;
  className?: string;
};

function FileListItem({ file, className }: FileListItemProps) {
  return (
    <li className={className}>
      <Link
        className="group flex items-center justify-between p-4 hover:bg-primary/5"
        href={`/${file.path}`}
      >
        <div>
          <div className="mb-0.5 font-mono text-primary text-sm group-hover:underline">
            {file.path.split("/").pop()}
          </div>
          <div className="text-secondary text-xs">{file.title}</div>
        </div>
        <StatusBadge status={file.verification.status} showLabel={false} />
      </Link>
    </li>
  );
}
