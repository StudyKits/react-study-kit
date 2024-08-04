"use client";

import { useQuery } from "convex/react";

import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { api } from "@/convex/_generated/api";
import { Challenge } from "@/lib/types";

import ChallengesTable from "./ChallengesTable";

export default function ChallengeSelection() {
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
    <div className="flex h-full flex-col">
      <div className="h-[calc(100vh-128)] pt-2 lg:flex lg:p-6">
        {challenges ? (
          <ChallengesTable data={challenges} />
        ) : (
          <div className="flex flex-col items-center justify-center p-6">
            <LoadingSpinner />
            <div className="mt-4 text-gray-600">Loading challenges...</div>
          </div>
        )}
      </div>
    </div>
  );
}
