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
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:items-start md:flex-row">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <SVGIcon name={"react"} size={70} />
                </div>
                <div className="min-w-0 flex-1">
                  <CardTitle className="mb-2 flex items-center gap-2 break-words">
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
                  <div className="mt-2 flex flex-wrap gap-2">
                    {challengeData?.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex-shrink-0">
                <div className="text-xs text-muted-foreground">
                  Stuck or have questions?
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="group mt-2 gap-2 border-[#5865F2]/30 bg-[#5865F2]/10 text-[#5865F2] transition-all hover:border-[#5865F2]/50 hover:bg-[#5865F2]/20"
                  asChild
                >
                  <a
                    href={joinDiscord}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <DiscordLogoIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
                    <span>Discuss in Discord</span>
                  </a>
                </Button>
              </div>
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
