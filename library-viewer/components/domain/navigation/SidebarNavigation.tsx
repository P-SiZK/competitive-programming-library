import { SidebarContent } from "~/components/domain/navigation/SidebarContent";
import { getTree } from "~/libs/library-api";

interface Props {
  currentPath?: string;
}

export async function SidebarNavigation({ currentPath }: Props) {
  const tree = await getTree();

  return <SidebarContent tree={tree} currentPath={currentPath} />;
}
