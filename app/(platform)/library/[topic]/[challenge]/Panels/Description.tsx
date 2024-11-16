import { memo } from "react";

import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

import { Card } from "@/components/ui/card";
import { TopicHandle } from "@/lib/types";

interface DescriptionProps {}

const Description = ({}: DescriptionProps) => {
  const { topic, challenge } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();

  const MDXComponent = dynamic(
    () =>
      import(
        `../../../../../../content/challenges/${topic}/${challenge}/description.mdx`
      ),
  );

  return (
    <Card className="flex h-full items-center justify-center overflow-auto rounded-none">
      <MDXProvider>
        <div className="markdown-body size-full bg-inherit p-4">
          <MDXComponent />
        </div>
      </MDXProvider>
    </Card>
  );
};

export default memo(Description);
