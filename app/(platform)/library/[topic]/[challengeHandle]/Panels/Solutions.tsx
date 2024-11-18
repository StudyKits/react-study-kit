import { memo } from "react";

import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

import { Card } from "@/components/ui/card";
import { challengesList } from "@/content/challenges/challengesList";
import { TopicHandle } from "@/lib/types";

interface SolutionsProps {}

const Solutions = ({}: SolutionsProps) => {
  const { topic, challengeHandle } = useParams<{
    topic: TopicHandle;
    challengeHandle: string;
  }>();

  const SolutionsComponent = dynamic(async () => {
    const challengeData = challengesList.find(
      (c) => c.handle === challengeHandle,
    );
    if (!challengeData?.fileName) {
      throw new Error(
        `Challenge ${challengeHandle} not found or missing fileName`,
      );
    }

    const challengeModule = await import(
      `../../../../../../content/challenges/${challengeData.fileName}`
    );
    return challengeModule.Solutions;
  });

  return (
    <Card className="flex h-full items-center justify-center overflow-auto rounded-none">
      <div className="size-full bg-inherit p-4">
        <SolutionsComponent />
      </div>
    </Card>
  );
};

export default memo(Solutions);
