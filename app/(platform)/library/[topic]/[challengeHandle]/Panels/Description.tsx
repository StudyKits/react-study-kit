import { memo } from "react";

import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { challengesList } from "@/content/challenges/challengesList";
import { TopicHandle } from "@/lib/types";

interface DescriptionProps {}

const difficultyColors = {
  easy: "text-green-500",
  medium: "text-yellow-500",
  hard: "text-red-500",
};

const Description = ({}: DescriptionProps) => {
  const { topic, challengeHandle } = useParams<{
    topic: TopicHandle;
    challengeHandle: string;
  }>();
  const challengeData = challengesList.find(
    (c) => c.handle === challengeHandle,
  );

  const DescriptionComponent = dynamic(async () => {
    if (!challengeData?.fileName) {
      throw new Error(
        `Challenge ${challengeHandle} not found or missing fileName`,
      );
    }

    const challengeModule = await import(
      `../../../../../../content/challenges/${challengeData.fileName}`
    );
    return challengeModule.Description;
  });

  return (
    <Card className="flex size-full flex-col overflow-auto rounded-none">
      <CardHeader className="flex flex-col gap-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center">
            <SVGIcon name={topic} size={40} />
          </div>
          <div>
            <CardTitle className="mb-2 flex items-center gap-2">
              {challengeData?.title}
            </CardTitle>
            <CardDescription className="flex items-center gap-4">
              <span className="capitalize">{challengeData?.accessLevel}</span>
              <span>•</span>
              <span
                className={`capitalize ${difficultyColors[challengeData?.difficulty as keyof typeof difficultyColors] || "text-gray-500"}`}
              >
                {challengeData?.difficulty}
              </span>
            </CardDescription>
          </div>
        </div>
        <div className="mt-2 flex gap-2">
          {challengeData?.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="flex size-full">
        <DescriptionComponent />
      </CardContent>
    </Card>
  );
};

export default memo(Description);
