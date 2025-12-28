import { Document } from "~/components/domain/document/Document";
import { ExplorerCard } from "~/components/domain/explorer/ExplorerCard";
import { Breadcrumb } from "~/components/domain/navigation/Breadcrumb";
import { SidebarNavigation } from "~/components/domain/navigation/SidebarNavigation";
import { Main } from "~/components/layout/Main";
import type { DirectoryFileData, RootFileData } from "~/types/library";

interface Props {
  file: RootFileData | DirectoryFileData;
}

export function ExplorerView({ file }: Props) {
  return (
    <>
      <SidebarNavigation currentPath={file.path} />
      <Main>
        <Breadcrumb path={file.path} />
        <Document content={file.docs.content} title={file.title} />
        <ExplorerCard file={file} />
      </Main>
    </>
  );
}
