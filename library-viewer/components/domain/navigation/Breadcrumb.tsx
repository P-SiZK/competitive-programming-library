import Link from "next/link";

import { MaterialSymbol } from "~/components/ui/MaterialSymbol";
import { getFile } from "~/libs/library-api";

interface Props {
  path?: string;
}

export async function Breadcrumb({ path }: Props) {
  const parts = path ? path.split("/") : [];

  const breadcrumbParts = await Promise.all(
    parts.map(async (part, index) => {
      const currentPath = parts.slice(0, index + 1).join("/");
      const file = await getFile(currentPath);
      return {
        href: `/${currentPath}`,
        title: file?.title ?? part,
        isLast: index === parts.length - 1,
      };
    }),
  );

  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-secondary text-sm">
      <ol className="flex flex-wrap items-center">
        <li className="flex items-center">
          {parts.length === 0 ? (
            <span
              className="flex items-center gap-1 font-medium text-primary"
              aria-current="page"
            >
              <MaterialSymbol size={20}>home</MaterialSymbol>
              Home
            </span>
          ) : (
            <Link href="/" className="flex items-center gap-1">
              <MaterialSymbol size={20}>home</MaterialSymbol>
              <span className="sr-only">Home</span>
            </Link>
          )}
        </li>

        {breadcrumbParts.map((part) => {
          return (
            <li key={part.href} className="flex items-center">
              <MaterialSymbol size={20} className="mx-1 text-secondary">
                chevron_right
              </MaterialSymbol>
              {part.isLast ? (
                <span className="font-medium text-primary" aria-current="page">
                  {part.title}
                </span>
              ) : (
                <Link href={part.href} className="hover:no-underline">
                  <span className="hover:underline">{part.title}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
