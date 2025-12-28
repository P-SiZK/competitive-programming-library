import { CodeDisplay } from "~/components/domain/code/CodeDisplay";
import { Document } from "~/components/domain/document/Document";
import { LibraryInformation } from "~/components/domain/library/LibraryInformation";
import { Breadcrumb } from "~/components/domain/navigation/Breadcrumb";
import { SidebarNavigation } from "~/components/domain/navigation/SidebarNavigation";
import { Main } from "~/components/layout/Main";
import { SidebarInformation } from "~/components/layout/SidebarInformation";
import type { LibraryFileData } from "~/types/library";

interface Props {
  file: LibraryFileData;
}

export function LibraryView({ file }: Props) {
  return (
    <>
      <SidebarNavigation currentPath={file.path} />
      <div className="flex min-w-0 flex-1 flex-col gap-8 xl:flex-row">
        <Main>
          <Breadcrumb path={file.path} />
          <Document
            content={file.docs.content}
            status={file.verification.status}
            title={file.title}
          />
          <CodeDisplay file={file} />
        </Main>
        <SidebarInformation>
          <LibraryInformation file={file} />
        </SidebarInformation>
      </div>
    </>
  );
}
