"use client";

import { useState } from "react";

import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { topics } from "@/lib/mockData";
import { TopicName } from "@/lib/types";
import { cn, topicRoutingMap } from "@/lib/utils";

import ChallengesTable from "./challengesTable";

export default function TopicsPage({ params }: { params: { topic: string } }) {
  const [selectedTopic, setSelectedTopic] = useState(
    topicRoutingMap[params.topic],
  );

  function topicSelection(topic: TopicName) {
    // Update url without refresh and convert url to lowercase lettering
    const newPath = `/topics/${topic.toLowerCase()}`;
    window.history.replaceState(null, "", newPath);

    setSelectedTopic(topic);
  }

  const topicData =
    topics.find((topic) => topic.name === selectedTopic) || topics[0];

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
                    selectedTopic === topic.name && "bg-blue-600",
                  )}
                  onClick={() => topicSelection(topic.name)}
                >
                  <SVGIcon name={topic.name} />
                  <div className="flex flex-col space-y-1 text-start">
                    <div className="text-sm">{topic.name}</div>
                    <div className="text-xs">3 challenges</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={75}>
        <div className="flex h-full flex-col gap-10 p-6">
          <ChallengesTable data={topicData.challenges} />
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
