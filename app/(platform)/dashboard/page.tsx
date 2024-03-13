"use client";

import { PropsWithChildren } from "react";

import { useClerk } from "@clerk/nextjs";
import Link from "next/link";

import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { topics } from "@/lib/mockData";
import type { TopicName } from "@/lib/types";
import { cn } from "@/lib/utils";

import QuestionsTable from "../topics/questionsTable";

interface QuestionProgress {
  numCompleted: number;
  totalQuestions: number;
}

const QuestionProgress = () => {
  const questionProgress: Record<TopicName, QuestionProgress> = {
    CSS: {
      numCompleted: 3,
      totalQuestions: 9,
    },
    HTML: {
      numCompleted: 4,
      totalQuestions: 9,
    },
    JavaScript: {
      numCompleted: 5,
      totalQuestions: 9,
    },
    React: {
      numCompleted: 6,
      totalQuestions: 9,
    },
    TypeScript: {
      numCompleted: 7,
      totalQuestions: 9,
    },
  };

  return (
    <Card className="flex w-full flex-wrap justify-center p-2">
      {Object.entries(questionProgress).map(([topic, progress]) => {
        const { numCompleted, totalQuestions } = progress;
        const progressPercent = Math.floor(
          (numCompleted / totalQuestions) * 100,
        );

        return (
          <div className="m-4 min-w-48" key={topic}>
            <p className="text-sm font-medium leading-tight">{topic}</p>
            <div className="flex items-center">
              <Progress className="mr-2 mt-1" value={progressPercent} />
              <p className="text-sm font-medium">{`${progressPercent}%`}</p>
            </div>
            <p className="text-xs text-muted-foreground">{`${numCompleted}/${totalQuestions} completed`}</p>
          </div>
        );
      })}
    </Card>
  );
};

const StreakCalendar = () => {
  const streak = 6;

  return (
    <div className="flex flex-col items-center space-y-2">
      {streak > 3 && (
        <h3 className="text-lg font-medium">{`You're on a ${streak} day streak!`}</h3>
      )}
      <Card className="p-4">
        <Calendar
          mode="range"
          selected={{
            from: new Date(new Date().getTime() - streak * 24 * 60 * 60 * 1000),
            to: new Date(),
          }}
        />
      </Card>
    </div>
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
    <div className="flex flex-col space-x-0 space-y-6 md:flex-row md:space-x-6 md:space-y-0">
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

  const questions = topics.flatMap((topic) => topic.questions);

  return (
    <div className="flex w-screen justify-center overflow-auto md:w-full">
      <div className="flex max-w-screen-2xl flex-col space-y-6 px-10 py-20 md:px-20 xl:px-40">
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
              <QuestionProgress />
            </DashboardItem>
            <DashboardItem title="Quick Links">
              <QuickLinks />
            </DashboardItem>
          </DashboardColumn>
          <DashboardColumn>
            <DashboardItem compress>
              <StreakCalendar />
            </DashboardItem>
          </DashboardColumn>
        </DashboardRow>
        <DashboardItem>
          <QuestionsTable data={questions} />
        </DashboardItem>
      </div>
    </div>
  );
}
