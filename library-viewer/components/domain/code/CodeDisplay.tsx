import { codeToHtml } from "shiki";

import type { LibraryFileData, TestFileData } from "~/types/library";

import { CodeBlock } from "./CodeBlock";

interface Props {
  file: LibraryFileData | TestFileData;
}

export async function CodeDisplay({ file }: Props) {
  const htmlCode = await codeToHtml(file.content, {
    lang: "cpp",
    theme: "dark-plus",
    transformers: [
      {
        pre(node) {
          this.addClassToHast(node, "min-w-max p-4");
        },
      },
    ],
  });

  return (
    <CodeBlock
      fileName={file.path.split("/").pop() ?? ""}
      lineCount={file.lineCount}
      rawCode={file.content}
      htmlCode={htmlCode}
    />
  );
}
