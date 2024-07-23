"use client";

import { PropsWithChildren } from "react";

import { useClerk } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import Link from "next/link";

import { ActivityCalendar } from "@/components/ActivityCalendar";
import { ActivityList } from "@/components/ActivityList";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";
import { Challenge } from "@/lib/types";
import { cn } from "@/lib/utils";

import DashboardChallengesTable from "@/components/dashboardChallengesTable";

const ChallengeProgress = () => {
  const topicsMetadata = useQuery(api.challenges.getTopicsMetadata);
  const user = useQuery(api.users.current);

  if (!topicsMetadata) {
    return null;
  }

  return (
    <Card className="flex w-full flex-wrap justify-center p-2">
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
          <div className="m-4 min-w-48" key={topic.handle}>
            <p className="text-sm font-medium leading-tight">{topic.name}</p>
            <div className="flex items-center">
              <Progress className="mr-2 mt-1" value={progressPercent} />
              <p className="text-sm font-medium">{`${progressPercent}%`}</p>
            </div>
            <p className="text-xs text-muted-foreground">{`${numCompleted}/${totalChallenges} completed`}</p>
          </div>
        );
      })}
    </Card>
  );
};

interface QuickLink {
  path: string;
  title: string;
  description?: string;
}

const quickLinks: QuickLink[] = [
  {
    title: "Topics",
    description:
      "Dive into a wide range of topics from CSS to TypeScript. Explore tutorials, challenges, and in-depth articles tailored to all levels. Perfect your skills, one topic at a time.",
    path: "/topics",
  },
  {
    title: "Flashcards",
    description:
      "Boost your memory and reinforce learning with our interactive flashcards. Covering key concepts across all topics, they're your go-to tool for quick revisions and mastering the fundamentals.",
    path: "/flashcards",
  },
  {
    title: "Resources",
    description:
      "Access an extensive collection of resources including documentation, best practices, and cutting-edge tools. Elevate your development workflow and stay updated with the latest in web technologies.",
    path: "/resources",
  },
];

const QuickLinks = () => {
  return (
    <Card className="flex flex-wrap p-2 xl:flex-nowrap">
      {quickLinks.map(({ path, title, description }) => (
        <Link className="m-2 flex" href={path} key={title}>
          <Card className="flex-1 p-4 pt-3 hover:bg-secondary">
            <CardHeader className="p-0 text-sm font-semibold">
              {title}
            </CardHeader>
            {!!description && (
              <CardContent className="p-0 pt-2 text-xs">
                {description}
              </CardContent>
            )}
          </Card>
        </Link>
      ))}
    </Card>
  );
};

interface DashboardColumnProps extends PropsWithChildren {
  flex?: boolean;
}

const DashboardColumn = ({ children, flex }: DashboardColumnProps) => {
  return (
    <div className={cn("flex-col items-center space-y-6", flex && "flex-1")}>
      {children}
    </div>
  );
};

const DashboardRow = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col space-x-0 space-y-6 xl:flex-row xl:space-x-6 xl:space-y-0">
      {children}
    </div>
  );
};

interface DashboardItemProps extends PropsWithChildren {
  compress?: boolean;
  title?: string;
}

const DashboardItem = ({ children, compress, title }: DashboardItemProps) => {
  if (compress) {
    return (
      <div className="flex">
        <div className="flex-col space-y-2">
          {!!title && <h3 className="text-lg font-semibold">{title}</h3>}
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-col space-y-2">
      {!!title && <h3 className="text-lg font-semibold">{title}</h3>}
      {children}
    </div>
  );
};

export default function DashboardPage() {
  const { user } = useClerk();
  const convexUser = useQuery(api.users.current);

  const challengesData = useQuery(api.challenges.getChallenges);

  const challenges = challengesData?.map<Challenge>((challenge) => {
    const isCompleted =
      convexUser?.completedChallenges?.[
        `${challenge.topic}/${challenge.handle}`
      ];
    return {
      id: challenge._id,
      description: challenge.description,
      difficulty: challenge.difficulty,
      handle: challenge.handle,
      title: challenge.title,
      topic: challenge.topic,
      isCompleted,
    };
  });

  return (
    <div className="flex h-full w-screen justify-center lg:w-full">
      <div className="flex max-w-[100vw] flex-col space-y-6 overflow-auto px-10 py-10 md:px-20 lg:px-24 lg:py-20 xl:px-40">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {user?.firstName ? `Welcome back, ${user.firstName}!` : "Welcome!"}
          </h2>
          <p className="text-muted-foreground">
            {"Let's dive deeper into your learning adventure!"}
          </p>
        </div>
        <DashboardRow>
          <DashboardColumn flex>
            <DashboardItem>
              <ChallengeProgress />
            </DashboardItem>
            <DashboardItem title="Quick Links">
              <QuickLinks />
            </DashboardItem>
            <DashboardItem>
              {challenges && <DashboardChallengesTable data={challenges} />}
            </DashboardItem>
          </DashboardColumn>
          <DashboardColumn>
            {convexUser && (
              <DashboardItem compress>
                <ActivityCalendar />
              </DashboardItem>
            )}
            {convexUser && (
              <DashboardItem compress title="Activity List">
                <ActivityList />
              </DashboardItem>
            )}
          </DashboardColumn>
        </DashboardRow>
      </div>
    </div>
  );
}
