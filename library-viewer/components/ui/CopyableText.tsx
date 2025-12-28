"use client";

import { useClipboard } from "~/hooks/useClipboard";

import { MaterialSymbol } from "./MaterialSymbol";

interface Props {
  text: string;
}

export function CopyableText({ text }: Props) {
  const { copied, copy } = useClipboard();

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      className="group mb-4 flex w-full items-center justify-between gap-2 rounded border border-primary/5 bg-surface p-2.5 transition-colors hover:border-primary/10"
      aria-label={`Copy text: ${text}`}
    >
      <span className="truncate font-mono text-secondary text-xs">{text}</span>
      <MaterialSymbol
        size={18}
        className="text-secondary transition-colors group-hover:text-primary"
      >
        {copied ? "check" : "content_copy"}
      </MaterialSymbol>
    </button>
  );
}
