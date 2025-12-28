import production from "react/jsx-runtime";
import rehypeExternalLinks from "rehype-external-links";
import rehypeKatex from "rehype-katex";
import rehypeReact from "rehype-react";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

type Props = {
  source: string;
};

export async function DocumentDisplay({ source }: Props) {
  const processor = unified()
    .use(remarkParse)
    .use(remarkFrontmatter)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeExternalLinks, { target: "_blank", rel: "noreferrer" })
    .use(rehypeKatex)
    .use(rehypeReact, production);
  const result = await processor.process(source);

  return result.result as React.ReactNode;
}
