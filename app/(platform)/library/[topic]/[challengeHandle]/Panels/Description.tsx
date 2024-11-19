import { memo } from "react";

import { DiscordLogoIcon } from "@radix-ui/react-icons";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { challengesList } from "@/content/challenges/challengesList";
import { joinDiscord } from "@/lib/constants";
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
    <Card className="flex size-full flex-col overflow-auto rounded-none border-none">
      <CardHeader>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center align-middle">
                <SVGIcon name={topic} size={70} />
              </div>
              <div>
                <CardTitle className="mb-2 flex items-center gap-2">
                  {challengeData?.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-4">
                  <span className="capitalize">
                    {challengeData?.accessLevel}
                  </span>
                  <span>•</span>
                  <span
                    className={`capitalize ${difficultyColors[challengeData?.difficulty as keyof typeof difficultyColors] || "text-gray-500"}`}
                  >
                    {challengeData?.difficulty}
                  </span>
                </CardDescription>
                <div className="mt-2 flex gap-2">
                  {challengeData?.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="text-sm text-muted-foreground">
                Stuck or have questions about the challenge?
              </div>
              <Button
                variant="outline"
                size="default"
                className="group gap-2 border-[#5865F2]/30 bg-[#5865F2]/10 text-[#5865F2] transition-all hover:border-[#5865F2]/50 hover:bg-[#5865F2]/20"
                asChild
              >
                <a href={joinDiscord} target="_blank" rel="noopener noreferrer">
                  <DiscordLogoIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
                  <span>Join our Discord Community</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex size-full flex-col space-y-6">
        <DescriptionComponent />
      </CardContent>
    </Card>
  );
};

export default memo(Description);
