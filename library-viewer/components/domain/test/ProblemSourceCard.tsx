import Image, { type StaticImageData } from "next/image";

import { Card, CardHeader } from "~/components/ui/Card";
import { CopyableText } from "~/components/ui/CopyableText";
import { MaterialSymbol } from "~/components/ui/MaterialSymbol";

import AOJIcon from "./images/aoj.png";
import AtCoderIcon from "./images/atcoder.png";
import LibraryCheckerIcon from "./images/library_checker.png";
import YukicoderIcon from "./images/yukicoder.jpg";

type Judge = {
  key: string;
  name: string;
  icon: {
    src: StaticImageData;
    alt: string;
  };
  match: (url: string) => boolean;
};

const JUDGES: Judge[] = [
  {
    key: "AC",
    name: "AtCoder",
    icon: { src: AtCoderIcon, alt: "AtCoder Logo" },
    match: (url: string) => url.includes("atcoder.jp"),
  },
  {
    key: "AOJ",
    name: "Aizu Online Judge",
    icon: { src: AOJIcon, alt: "AOJ Logo" },
    match: (url: string) => url.includes("onlinejudge.u-aizu.ac.jp"),
  },
  {
    key: "LC",
    name: "Library Checker",
    icon: { src: LibraryCheckerIcon, alt: "Library Checker Logo" },
    match: (url: string) => url.includes("judge.yosupo.jp"),
  },
  {
    key: "YC",
    name: "yukicoder",
    icon: { src: YukicoderIcon, alt: "yukicoder Logo" },
    match: (url: string) => url.includes("yukicoder.me"),
  },
];

interface Props {
  problemUrl: string;
  title: string;
}

export function ProblemSourceCard({ problemUrl, title }: Props) {
  const judge = JUDGES.find((j) => j.match(problemUrl));

  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <h3 className="font-bold text-primary text-sm">Problem Source</h3>
        <MaterialSymbol size={24} className="text-secondary">
          public
        </MaterialSymbol>
      </CardHeader>
      <div className="p-4">
        <div className="mb-4 flex items-center gap-3">
          {judge && (
            <Image
              src={judge.icon.src}
              alt={judge.icon.alt}
              width={40}
              height={40}
              className="size-10 shrink-0 rounded-lg bg-primary object-contain"
            />
          )}
          <div className="overflow-hidden">
            <p className="truncate font-medium text-secondary text-xs">
              {judge?.name}
            </p>
            <p className="truncate font-bold text-primary text-sm">{title}</p>
          </div>
        </div>
        <CopyableText text={problemUrl} />
        <a
          className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-2.5 font-bold text-background text-sm transition-colors hover:bg-secondary"
          href={problemUrl}
          target="_blank"
          rel="noreferrer"
        >
          View Problem
          <MaterialSymbol>open_in_new</MaterialSymbol>
        </a>
      </div>
    </Card>
  );
}
