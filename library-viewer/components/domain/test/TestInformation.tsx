import { FileListCard } from "~/components/domain/file/FileListCard";
import { MetadataCard } from "~/components/domain/file/MetadataCard";
import { getDependencies } from "~/libs/library-api";
import type { TestFileData } from "~/types/library";

import { ProblemSourceCard } from "./ProblemSourceCard";

interface Props {
  file: TestFileData;
}

export async function TestInformation({ file }: Props) {
  const dependencies = await getDependencies(file);

  return (
    <>
      {file.problem && (
        <ProblemSourceCard
          problemUrl={file.problem.url}
          title={file.problem.title}
        />
      )}
      <FileListCard
        title="Dependencies"
        files={dependencies}
        emptyMessage="No dependencies"
        countLabel="Files"
      />
      <MetadataCard file={file} />
    </>
  );
}
