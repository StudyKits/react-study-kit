import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";

interface DynamicMDXProps {
  guide: string;
}

export default function DynamicMDX({ guide }: DynamicMDXProps) {
  const MDXComponent = dynamic(
    () => import(`../../../content/resources/guides/${guide}.mdx`),
  );

  return (
    <MDXProvider>
      <div className="markdown-body overflow-auto p-4">
        <MDXComponent />
      </div>
    </MDXProvider>
  );
}
