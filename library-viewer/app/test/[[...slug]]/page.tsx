import { notFound } from "next/navigation";

import { ExplorerView } from "~/components/view/ExplorerView";
import { TestView } from "~/components/view/TestView";
import { getAllPaths, getFile } from "~/libs/library-api";

export const dynamicParams = false;

export async function generateStaticParams() {
  const paths = await getAllPaths();
  return [
    { slug: undefined },
    ...paths
      .filter((p) => p.startsWith("test/") && p !== "test")
      .map((p) => ({ slug: p.replace("test/", "").split("/") })),
  ];
}

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export default async function TestPage({ params }: Props) {
  const { slug } = await params;
  const filePath = ["test", ...(slug ?? [])].join("/");
  const file = await getFile(filePath);

  if (!file || (file.type !== "directory" && file.type !== "test")) notFound();

  if (file.type === "directory") return <ExplorerView file={file} />;
  return <TestView file={file} />;
}
