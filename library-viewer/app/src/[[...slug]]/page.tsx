import { notFound } from "next/navigation";

import { ExplorerView } from "~/components/view/ExplorerView";
import { LibraryView } from "~/components/view/LibraryView";
import { getAllPaths, getFile } from "~/libs/library-api";

export const dynamicParams = false;

export async function generateStaticParams() {
  const paths = await getAllPaths();
  return [
    { slug: undefined },
    ...paths
      .filter((p) => p.startsWith("src/") && p !== "src")
      .map((p) => ({ slug: p.replace("src/", "").split("/") })),
  ];
}

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export default async function SrcPage({ params }: Props) {
  const { slug } = await params;
  const filePath = ["src", ...(slug ?? [])].join("/");
  const file = await getFile(filePath);

  if (!file || (file.type !== "directory" && file.type !== "library"))
    notFound();

  if (file.type === "directory") return <ExplorerView file={file} />;
  return <LibraryView file={file} />;
}
