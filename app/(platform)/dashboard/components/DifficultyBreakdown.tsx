"use client";

import { useMemo } from "react";

import { useQuery } from "convex/react";
import {
  Bar,
  BarChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { challengesList } from "@/content/challenges/challengesList";
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";

export default function DifficultyBreakdown() {
  const user = useQuery(api.users.current);

  const difficultyData = useMemo(() => {
    if (!challengesList || !user?.completedChallenges) return [];

    const topicDifficulties = topics.map((topic) => {
      const topicChallenges = challengesList.filter(
        (challenge) => challenge.topic === topic.handle,
      );
      const difficultyCounts = { easy: 0, medium: 0, hard: 0 };

      topicChallenges.forEach((challenge) => {
        if (
          user.completedChallenges[`${challenge.topic}/${challenge.handle}`]
        ) {
          difficultyCounts[
            challenge.difficulty as keyof typeof difficultyCounts
          ]++;
        }
      });

      return {
        topic: topic.name,
        ...difficultyCounts,
      };
    });

    return topicDifficulties.filter(
      (topic) => topic.easy + topic.medium + topic.hard > 0,
    );
  }, [user?.completedChallenges]);

  const chartConfig: ChartConfig = {
    easy: { label: "Easy", color: "hsl(152, 70%, 50%)" },
    medium: { label: "Medium", color: "hsl(228, 70%, 50%)" },
    hard: { label: "Hard", color: "hsl(360, 70%, 50%)" },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Difficulty Breakdown by Topic</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={difficultyData} layout="vertical">
              <XAxis type="number" />
              <YAxis dataKey="topic" type="category" width={100} />
              <Tooltip />
              <Legend />
              {Object.entries(chartConfig).map(([key, { label, color }]) => (
                <Bar
                  key={key}
                  dataKey={key}
                  name={label as string}
                  stackId="a"
                  fill={color}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
