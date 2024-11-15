"use client";

import { useClerk } from "@clerk/nextjs";
import { useQuery } from "convex/react";

import { ActivityList } from "@/components/ActivityList";
import DashboardChallengesTable from "@/components/dashboardChallengesTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { challengesList } from "@/content/challenges/challengesList";
import { api } from "@/convex/_generated/api";
import { Challenge } from "@/lib/types";

import ChallengeProgress from "./components/ChallengeProgress";
import QuickLinks from "./components/Quicklinks";

export default function DashboardPage() {
  const { user } = useClerk();
  const convexUser = useQuery(api.users.current);

  const challenges = challengesList?.map<Challenge>((challenge) => {
    const isCompleted =
      convexUser?.completedChallenges?.[
        `${challenge.topic}/${challenge.handle}`
      ];
    return {
      id: challenge.id,
      description: challenge.description,
      difficulty: challenge.difficulty,
      handle: challenge.handle,
      title: challenge.title,
      topic: challenge.topic,
      lastUpdated: challenge.lastUpdated,
      tags: challenge.tags,
      accessLevel: challenge.accessLevel,
      status: challenge.status,
      isCompleted,
    };
  });

  const description = "Let's dive deeper into your learning adventure!";

  return (
    <div className="m-4 flex h-full flex-col gap-4">
      <div className="size-full">
        <h1 className="mb-2 text-3xl font-bold tracking-tight">
          {user?.firstName ? `Welcome back, ${user.firstName}!` : "Welcome!"}
        </h1>
        <p className="text-muted-foreground">{description}</p>
      </div>

      <ChallengeProgress />

      {/* <div className="flex flex-col gap-4 md:flex-row">
        <TopicDistribution />
        <DifficultyBreakdown />
      </div> */}

      <QuickLinks />

      <div className="flex flex-col gap-4 md:flex-row">
        <Card>
          <CardHeader>
            <CardTitle>Challenges</CardTitle>
          </CardHeader>
          <CardContent>
            {challenges && <DashboardChallengesTable data={challenges} />}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityList />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
