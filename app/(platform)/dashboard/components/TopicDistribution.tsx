"use client";

import { useMemo } from "react";

import { useQuery } from "convex/react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { api } from "@/convex/_generated/api";
import { TopicColors } from "@/lib/types";
import { topicFormattedNameMap } from "@/lib/utils";

const topicColors: TopicColors = {
  React: "hsl(193, 95%, 68%)",
  HTML: "hsl(13, 95%, 68%)",
  CSS: "hsl(220, 95%, 68%)",
  JavaScript: "hsl(52, 95%, 68%)",
  TypeScript: "hsl(199, 95%, 68%)",
};

export default function TopicDistribution() {
  const user = useQuery(api.users.current);
  const topicData = useMemo(() => {
    if (!user?.completedChallenges) return [];
    const topicCounts: Record<string, number> = {};
    Object.keys(user.completedChallenges).forEach((challengeKey) => {
      const topic = challengeKey.split("/")[0];
      topicCounts[topic] = (topicCounts[topic] || 0) + 1;
    });
    return Object.entries(topicCounts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [user?.completedChallenges]);

  const chartConfig = useMemo<ChartConfig>(() => {
    return topicData.reduce<ChartConfig>(
      (acc, { name }) => ({
        ...acc,
        [name]: {
          label: name,
          color:
            topicColors[name] ||
            `hsl(${Object.keys(acc).length * 45}, 70%, 50%)`,
        },
      }),
      {},
    );
  }, [topicData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Topic Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={topicData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius="80%"
                label={({ name, percent }) =>
                  `${topicFormattedNameMap[name]} ${(percent * 100).toFixed(0)}%`
                }
              >
                {topicData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={chartConfig[entry.name].color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
