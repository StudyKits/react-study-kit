"use client";

import { useState } from "react";

import { useQuery } from "convex/react";
import { useRouter } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";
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
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-[200px] rounded-lg border"
    >
      <ResizablePanel defaultSize={25} minSize={25} maxSize={50}>
        <div className="flex h-full flex-col items-start gap-10 p-6">
          <div className="w-full space-y-5">
            <div className="text-xl font-semibold">Topics</div>
            <div className="w-full space-y-4">
              {topics.map((topic) => (
                <Button
                  key={topic.name}
                  variant="ghost"
                  className={cn(
                    "flex h-full w-full justify-start space-x-4 text-lg",
                    selectedTopic === topic.handle && "bg-primary",
                  )}
                  onClick={() => topicSelection(topic.handle)}
                >
                  <SVGIcon name={topic.name} />
                  <div className="flex flex-col space-y-1 text-start">
                    <div className="text-sm">{topic.name}</div>
                    <div className="text-xs">
                      {topicsMetadata &&
                        `${topicsMetadata[topic.handle].challengesCount}
                        challenges`}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={75}>
        {challenges ? (
          <div className="flex h-full flex-col gap-10 p-6">
            <ChallengesTable data={challenges} />
          </div>
        ) : (
          <div className="flex h-screen flex-col items-center justify-center">
            <LoadingSpinner />
          </div>
        )}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
