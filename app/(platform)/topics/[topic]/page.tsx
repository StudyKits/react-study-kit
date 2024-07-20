"use client";

import { useState } from "react";

import { useQuery } from "convex/react";
import { useRouter } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/convex/_generated/api";
import { topics } from "@/lib/mockData";
import { Challenge } from "@/lib/types";
import { cn, topicRoutingMap } from "@/lib/utils";

import ChallengesTable from "./challengesTable";

export default function TopicsPage({ params }: { params: { topic: string } }) {
  const router = useRouter();

  const convexUser = useQuery(api.users.current);
  const topicsMetadata = useQuery(api.challenges.getTopicsMetadata);

  const [selectedTopic, setSelectedTopic] = useState(
    topicRoutingMap[params.topic],
  );

  const challengesData = useQuery(
    api.challenges.getChallengesByTopic,
    selectedTopic
      ? {
          topic: selectedTopic,
        }
      : "skip",
  );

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

  function topicSelection(topic: string) {
    // Update url without refresh and convert url to lowercase lettering
    const newPath = `/topics/${topic.toLowerCase()}`;
    router.replace(newPath);

    if (topic) {
      setSelectedTopic(topic);
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="lg:flex lg:w-full lg:items-start lg:gap-4 lg:px-6 lg:pt-6">
        {/* Desktop view */}
        <div className="hidden w-full lg:block">
          <div className="mb-3 text-xl font-semibold">Topics</div>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Button
                key={topic.name}
                variant="ghost"
                className={cn(
                  "flex items-center gap-1 rounded-md px-4 py-2 transition-colors duration-300",
                  selectedTopic === topic.handle && "bg-primary text-white",
                )}
                onClick={() => topicSelection(topic.handle)}
                aria-label={`Select ${topic.name}`}
              >
                <SVGIcon name={topic.name} size={30} />
                <div className="ml-2 text-xs">{topic.name}</div>
              </Button>
            ))}
          </div>
        </div>

        {/* Mobile view */}
        <div className="w-full px-6 py-6 lg:hidden">
          <div className="mb-3 text-xl font-semibold">Select Topic</div>
          <Select value={selectedTopic} onValueChange={topicSelection}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Topics</SelectLabel>
                {topics.map((topic) => (
                  <SelectItem key={topic.handle} value={topic.handle}>
                    {topic.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="h-[calc(100vh-128)] lg:flex lg:p-6">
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
