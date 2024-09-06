"use client";
// Admin feedback list
import { useQuery } from "convex/react";
import { subDays, format, eachDayOfInterval } from "date-fns";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import FeedbackTable from "@/components/feedbackTable";
import {
  Card,
  CardContent,
  CardDescription,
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

  const timeFormat = new Intl.DateTimeFormat("en-us", {
    timeStyle: "long",
    dateStyle: "long",
    timeZone: "US/Central",
  });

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
      </Card>
      <FeedbackTable data={feedbackData} />
      {/* {feedbackData.map((data) => (
        <div
          key={data._id}
          className="flex cursor-pointer rounded-lg border bg-transparent p-2 hover:bg-secondary"
        >
          <div className="flex-1 flex-col">
            <div className="text-lg font-bold">
              {timeFormat.format(new Date(data.date))}
            </div>
            <p className="text-sm text-gray-400">{data.pathname}</p>
            <p className="text-sm text-gray-400">
              {data.challengeHandle}
              {data.resourceHandle}
              {data.topicHandle}
            </p>
            <div className="mt-2 flex items-center gap-4">
              <p>{data.message}</p>
            </div>
          </div>
        </div>
      ))} */}
    </div>
  );
}
