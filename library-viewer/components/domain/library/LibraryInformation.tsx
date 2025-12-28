import { FileListCard } from "~/components/domain/file/FileListCard";
import { MetadataCard } from "~/components/domain/file/MetadataCard";
import { getDependencies, getDependents } from "~/libs/library-api";
import type { LibraryFileData } from "~/types/library";

type Props = {
  file: LibraryFileData;
};

export async function LibraryInformation({ file }: Props) {
  const dependencies = await getDependencies(file);
  const dependents = await getDependents(file);

  const libraryDependents = dependents.filter((f) => f.type === "library");
  const testDependents = dependents.filter((f) => f.type === "test");

  return (
    <>
      <FileListCard
        title="Dependencies"
        files={dependencies}
        emptyMessage="No Dependencies"
        countLabel="Files"
      />
      <FileListCard
        title="Dependents"
        files={libraryDependents}
        emptyMessage="No Dependents"
        countLabel="Files"
      />
      <FileListCard
        title="Verified with"
        files={testDependents}
        emptyMessage="No Tests"
        countLabel="Tests"
      />
      <MetadataCard file={file} />
    </>
  );
}
