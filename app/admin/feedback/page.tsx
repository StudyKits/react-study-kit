"use client";

import * as React from "react";

import { useQuery } from "convex/react";
import { subDays, format, eachDayOfInterval } from "date-fns";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import FeedbackTable from "@/components/feedbackTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { api } from "@/convex/_generated/api";

const chartConfig = {
  feedback: {
    label: "Feedback",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export default function Feedback() {
  const feedbackData = useQuery(api.feedback.getFeedback);

  if (!feedbackData) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-y-2">
        <LoadingSpinner size={50} /> <div>Loading...</div>
      </div>
    );
  }

  const today = new Date();
  const sevenDaysAgo = subDays(today, 6);

  const dateRange = eachDayOfInterval({
    start: sevenDaysAgo,
    end: today,
  }).map((date) => format(date, "MM-dd"));

  console.log(dateRange);

  const filteredData = feedbackData.filter((data) => {
    const creationDate = new Date(data.date);
    const formattedDate = format(creationDate, "MM-dd");
    return (
      formattedDate >= format(sevenDaysAgo, "MM-dd") &&
      formattedDate <= format(today, "MM-dd")
    );
  });

  const aggregatedData = filteredData.reduce<{ [key: string]: number }>(
    (acc, data) => {
      const date = format(new Date(data.date), "MM-dd");
      if (!acc[date]) {
        acc[date] = 0;
      }
      acc[date] += 1;
      return acc;
    },
    {},
  );

  const chartData = dateRange.map((date) => ({
    date,
    feedback: aggregatedData[date] || 0,
  }));

  const statusCounts = feedbackData.reduce(
    (acc, feedback) => {
      console.log(feedback.status);
      switch (feedback.status) {
        case "New":
          acc.newStatus += 1;
          break;
        case "Resolved":
          acc.resolvedStatus += 1;
          break;
        case "Reviewed":
          acc.reviewedStatus += 1;
          break;
        default:
          break;
      }
      return acc;
    },
    { newStatus: 0, resolvedStatus: 0, reviewedStatus: 0 },
  );

  return (
    <div className="flex size-full flex-col gap-4 p-4">
      <h1>Admin Feedback</h1>
      <Card className="mx-auto w-[50%] max-w-[50%]">
        <CardHeader>
          <CardTitle>Feedback Chart</CardTitle>
          <CardDescription>Showing total feedbacks with dates</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{
                top: 20,
                left: 20,
                right: 20,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 5)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" hideLabel />}
              />
              <Area
                dataKey="feedback"
                type="linear"
                fill="var(--color-feedback)"
                fillOpacity={0.4}
                stroke="var(--color-feedback)"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
        <CardFooter>
          <div className="flex w-full items-start gap-2 text-sm">
            <div className="grid gap-2">
              <div className="flex items-center gap-2 font-medium leading-none">
                Total Feedback: {feedbackData.length}
              </div>
              <div className="flex items-center gap-2 font-medium leading-none">
                New Status: {statusCounts.newStatus}
              </div>
              <div className="flex items-center gap-2 font-medium leading-none">
                Resolved Status: {statusCounts.resolvedStatus}
              </div>
              <div className="flex items-center gap-2 font-medium leading-none">
                Reviewed Status: {statusCounts.reviewedStatus}
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
      <FeedbackTable data={feedbackData} />
    </div>
  );
}
