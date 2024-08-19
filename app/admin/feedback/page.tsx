"use client";
// Admin feedback list
import { useQuery } from "convex/react";

import { api } from "@/convex/_generated/api";

export default function Feedback() {
  const data = useQuery(api.feedback.getFeedback);

  if (!data) {
    return <div>Loading...</div>;
  }

  const timeFormat = new Intl.DateTimeFormat("en-us", {
    timeStyle: "short",
    dateStyle: "long",
  });

  return (
    <div className="flex size-full flex-col gap-4 p-4">
      <h1>Admin Feedback</h1>
      {data.map((data) => (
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
