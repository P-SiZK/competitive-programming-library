import { StatusBadge } from "~/components/domain/file/StatusBadge";
import type { VerificationStatus } from "~/types/library";

import { DocumentDisplay } from "./DocumentDisplay";

type Props = {
  content: string;
  status?: VerificationStatus;
  title: string;
};

export function Document({ content, title, status }: Props) {
  return (
    <div className="doc-container flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-6 border-surface-border border-b pb-6">
        <h1>{title}</h1>
        {status && <StatusBadge status={status} />}
      </div>
      <DocumentDisplay source={content} />
    </div>
  );
}
