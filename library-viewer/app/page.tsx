import { notFound } from "next/navigation";

import { ExplorerView } from "~/components/view/ExplorerView";
import { getRootFile } from "~/libs/library-api";

export default async function HomePage() {
  const file = await getRootFile();

  if (!file || file.type !== "root") notFound();

  return <ExplorerView file={file} />;
}
