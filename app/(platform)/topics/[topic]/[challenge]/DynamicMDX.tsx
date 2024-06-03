import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";

import { TopicHandle } from "@/lib/types";

interface DynamicMDXProps {
  topic: TopicHandle;
  type: "description" | "solutions";
  challenge: string;
}

export default function DynamicMDX({
  topic,
  type,
  challenge,
}: DynamicMDXProps) {
  const MDXComponent = dynamic(
    () =>
      import(
        `../../../../../content/challenges/${topic}/${challenge}/${type}.mdx`
      ),
  );

  return (
    <MDXProvider>
      <div className="markdown-body h-screen overflow-auto p-4 ">
        <MDXComponent />
      </div>
    </MDXProvider>
  );
}
