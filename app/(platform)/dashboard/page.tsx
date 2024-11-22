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

  return (
    <div className="container mx-auto h-[calc(100vh-65px)] space-y-6 overflow-hidden p-2">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {user?.firstName ? `Welcome back, ${user.firstName}!` : "Welcome!"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            Let&apos;s dive deeper into your learning adventure!
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-card p-2">
        <ChallengeProgress />
      </div>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
        <QuickLinks />
      </div>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Challenges</CardTitle>
            </CardHeader>
            <CardContent className="max-h-[600px] overflow-auto">
              {challenges && <DashboardChallengesTable data={challenges} />}
            </CardContent>
          </Card>
        </div>
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityList />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
