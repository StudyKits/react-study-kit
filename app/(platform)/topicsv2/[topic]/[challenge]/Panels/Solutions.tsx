import { memo, useEffect, useState } from "react";

import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

import { Card } from "@/components/ui/card";
import { TopicHandle } from "@/lib/types";

import Loading from "../Loading";

interface SolutionsProps {}

const Solutions = ({}: SolutionsProps) => {
  const { topic, challenge } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();

  const [loading, setLoading] = useState(true);
  const MDXComponent = dynamic(
    () =>
      import(
        `../../../../../../content/challenges/${topic}/${challenge}/solutions.mdx`
      ),
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer); // Clear timeout if component unmounts
  }, []);

  return (
    <Card className="flex h-full items-center justify-center overflow-auto">
      {loading ? (
        <Loading title="solutions" />
      ) : (
        <MDXProvider>
          <div className="markdown-body size-full p-4">
            <MDXComponent />
          </div>
        </MDXProvider>
      )}
    </Card>
  );
};

export default memo(Solutions);
