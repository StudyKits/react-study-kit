"use client";

import { useQuery } from "convex/react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";
import { getTopicsMetadata } from "@/lib/utils";

export default function ChallengeProgress() {
  const topicsMetadata = getTopicsMetadata();
  const user = useQuery(api.users.current);

  if (!topicsMetadata) {
    return null;
  }

  return (
    <Card className="size-fullp-4">
      <CardHeader>
        <CardTitle>Challenge Progress</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {topics.map((topic) => {
          const numCompleted = Object.keys(
            (user?.completedChallenges ?? {}) as Record<string, boolean>,
          ).filter((challengeKey) =>
            challengeKey.startsWith(topic.handle),
          ).length;
          const totalChallenges = topicsMetadata[topic.handle].challengesCount;

          const progressPercent =
            numCompleted !== undefined && totalChallenges !== undefined
              ? Math.floor((numCompleted / totalChallenges) * 100)
              : 0;

          return (
            <div key={topic.handle} className="flex flex-col space-y-2">
              <p className="text-sm font-medium">{topic.name}</p>
              <Progress value={progressPercent} className="w-full" />
              <p className="text-xs text-muted-foreground">
                {`${numCompleted}/${totalChallenges} (${progressPercent}%)`}
              </p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
