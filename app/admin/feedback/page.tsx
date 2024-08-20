"use client";
// Admin feedback list
import { useQuery } from "convex/react";

import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { api } from "@/convex/_generated/api";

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

  return (
    <div className="flex size-full flex-col gap-4 p-4">
      <h1>Admin Feedback</h1>
      {feedbackData.map((data) => (
        <div
          key={data._id}
          className="flex cursor-pointer rounded-lg border bg-transparent p-2 hover:bg-secondary"
        >
          <div className="flex-1 flex-col">
            <div className="text-lg font-bold">
              {timeFormat.format(new Date(data._creationTime))}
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
      ))}
    </div>
  );
}
