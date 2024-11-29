import { memo } from "react";

import { DiscordLogoIcon } from "@radix-ui/react-icons";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

import { FeedbackDialog } from "@/components/FeedbackDialog";
import SVGIcon from "@/components/SVGIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { challengesList } from "@/content/challenges/challengesList";
import { joinDiscord } from "@/lib/constants";

interface DescriptionProps {}

const difficultyColors = {
  easy: "text-green-500",
  medium: "text-yellow-500",
  hard: "text-red-500",
};

const Description = ({}: DescriptionProps) => {
  const { challengeHandle } = useParams<{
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
      `@/content/challenges/${challengeData.fileName}`
    );
    return challengeModule.Description;
  });

  return (
    <Card className="flex size-full flex-col overflow-auto rounded-none border-none">
      <CardHeader>
        <div className="flex flex-col gap-6">
          <div>
            <CardTitle className="mb-3">{challengeData?.title}</CardTitle>
            <div className="flex flex-wrap items-center gap-4">
              <SVGIcon name={"react"} size={16} />
              <span
                className={`capitalize ${difficultyColors[challengeData?.difficulty as keyof typeof difficultyColors] || "text-gray-500"}`}
              >
                {challengeData?.difficulty}
              </span>
              <span className="scrollbar-none flex max-w-[100%] overflow-x-auto">
                <span className="flex gap-2 px-0.5">
                  {challengeData?.tags?.slice(1).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="shrink-0 text-xxs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-md bg-muted/50 p-2.5 text-xs sm:flex-row sm:justify-between">
            <span className="text-center text-muted-foreground sm:text-left">
              We&apos;re just getting started! Every piece of{" "}
              <FeedbackDialog>
                <span className="cursor-pointer text-blue-600 underline">
                  feedback
                </span>
              </FeedbackDialog>{" "}
              helps us grow ❤️
            </span>
            <Button
              variant="outline"
              size="xs"
              className="group w-full gap-2 border-[#5865F2]/30 bg-[#5865F2]/10 text-[#5865F2] transition-all hover:border-[#5865F2]/50 hover:bg-[#5865F2]/20 sm:w-auto"
              asChild
            >
              <a href={joinDiscord} target="_blank" rel="noopener noreferrer">
                <DiscordLogoIcon className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
                <span>Discord</span>
              </a>
            </Button>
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
