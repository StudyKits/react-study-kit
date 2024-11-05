"use client";

import { MDXRemote } from "next-mdx-remote";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const components = {
  h1: ({ children, ...props }: any) => (
    <h1
      id={children.toString().toLowerCase().replace(/\s+/g, "-")}
      className="mb-4 mt-8 text-3xl font-bold text-foreground"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: any) => (
    <h2
      id={children.toString().toLowerCase().replace(/\s+/g, "-")}
      className="mb-3 mt-6 text-2xl font-semibold text-foreground"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: any) => (
    <h3
      id={children.toString().toLowerCase().replace(/\s+/g, "-")}
      className="mb-2 mt-4 text-xl font-medium text-foreground"
      {...props}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...props }: any) => (
    <h4
      id={children.toString().toLowerCase().replace(/\s+/g, "-")}
      className="mb-2 mt-3 text-lg font-medium text-foreground"
      {...props}
    >
      {children}
    </h4>
  ),
  p: (props: any) => <p className="mb-4 text-muted-foreground" {...props} />,
  ul: (props: any) => (
    <ul className="mb-4 list-disc pl-6 text-muted-foreground" {...props} />
  ),
  ol: (props: any) => (
    <ol className="mb-4 list-decimal pl-6 text-muted-foreground" {...props} />
  ),
  li: (props: any) => <li className="mb-2" {...props} />,
  code: ({ className, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || "");
    return match ? (
      <SyntaxHighlighter
        style={atomDark}
        language={match[1]}
        PreTag="div"
        className="rounded-md"
        {...props}
      />
    ) : (
      <code
        className="rounded bg-muted px-1 py-0.5 text-muted-foreground"
        {...props}
      />
    );
  },
};

export default function CheatSheetContent({ content }: { content: any }) {
  return (
    <div className="prose prose-lg max-w-none p-8">
      <MDXRemote {...content} components={components} />
    </div>
  );
}
