import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";

interface DynamicMDXProps {
  guide: string;
}

export default function DynamicMDX({ guide }: DynamicMDXProps) {
  const MDXComponent = dynamic(
    () => import(`../../../lib/resources/guides/${guide}.mdx`),
  );

  return (
    <MDXProvider>
      <div className="markdown-body h-screen overflow-auto p-4">
        <MDXComponent />
      </div>
    </MDXProvider>
  );
}
