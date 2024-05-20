import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";

import { topic } from "@/lib/types";

interface DynamicMDXProps {
  topic: topic;
  type: "description" | "solutions";
  question: string;
}

export default function DynamicMDX({ topic, type, question }: DynamicMDXProps) {
  const MDXComponent = dynamic(
    () =>
      import(`../../../../../lib/questions/${topic}/${question}-${type}.mdx`),
  );

  return (
    <MDXProvider>
      <div className="markdown-body h-screen overflow-auto p-4 ">
        <MDXComponent />
      </div>
    </MDXProvider>
  );
}
