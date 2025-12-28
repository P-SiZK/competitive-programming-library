"use client";

import { useState } from "react";

import Link from "next/link";

import { MaterialSymbol } from "~/components/ui/MaterialSymbol";
import type { FileNode } from "~/types/library";

interface Props {
  tree: FileNode;
  currentPath?: string;
}

export function SidebarContent({ tree, currentPath }: Props) {
  const isHomeActive = !currentPath;

  return (
    <nav
      aria-label="Sidebar"
      className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 flex-col border-border border-r bg-background md:flex"
    >
      <div className="custom-scrollbar flex flex-col overflow-y-auto py-4">
        <div className="mb-6 px-4">
          <div className="mb-2 px-2 font-semibold text-secondary text-xs uppercase tracking-wider">
            Navigation
          </div>
          <Link
            className={`flex items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-surface ${
              isHomeActive ? "bg-surface text-primary" : ""
            }`}
            href="/"
            aria-current={isHomeActive ? "page" : undefined}
          >
            <MaterialSymbol size={22}>home</MaterialSymbol>
            Home
          </Link>
        </div>
        <div className="px-4">
          <div className="mb-2 px-2 font-semibold text-secondary text-xs uppercase tracking-wider">
            Modules
          </div>
          {tree.children?.map((child) => (
            <TreeNode key={child.path} node={child} currentPath={currentPath} />
          ))}
        </div>
      </div>
    </nav>
  );
}

function TreeNode({
  node,
  currentPath,
}: {
  node: FileNode;
  currentPath?: string;
}) {
  const isFile = node.type === "file";
  const isActive = currentPath === node.path;

  // Check if this directory contains the current path
  const shouldBeOpen =
    !isFile &&
    !!currentPath &&
    (currentPath === node.path || currentPath.startsWith(`${node.path}/`));

  const [isOpen, setIsOpen] = useState(shouldBeOpen);

  if (isFile) {
    return (
      <Link
        className={`block truncate rounded px-2 py-1 text-sm hover:bg-surface ${
          isActive ? "bg-surface text-primary" : ""
        }`}
        href={`/${node.path}`}
        title={node.title}
        aria-current={isActive ? "page" : undefined}
      >
        {node.title}
      </Link>
    );
  }

  return (
    <details
      className="mb-1"
      open={isOpen}
      onToggle={(e) => setIsOpen(e.currentTarget.open)}
    >
      <summary
        className={`flex cursor-pointer select-none list-none items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-surface ${
          isActive ? "bg-surface text-primary" : ""
        }`}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <MaterialSymbol size={22} className="shrink-0">
            {isOpen ? "folder_open" : "folder"}
          </MaterialSymbol>
          <span className="truncate">{node.title}</span>
        </div>
        <MaterialSymbol
          size={22}
          className={`shrink-0 opacity-50 transition-transform ${isOpen ? "rotate-90" : ""}`}
        >
          chevron_right
        </MaterialSymbol>
      </summary>
      <div className="mt-1 ml-3.5 flex flex-col space-y-0.5 border-border border-l pl-3">
        {node.children?.map((child) => (
          <TreeNode key={child.path} node={child} currentPath={currentPath} />
        ))}
      </div>
    </details>
  );
}
