"use client";

import { useState } from "react";

import { Code, List } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import CustomPanel from "@/components/CustomPanel";
import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { topics } from "@/content/topics/topics";
import { TopicHandle } from "@/lib/types";
import { cn, topicRoutingMap } from "@/lib/utils";

import ChallengesWithData from "../components/ChallengesWithData";

export default function LibraryPage() {
  const router = useRouter();
  const { topic } = useParams<{ topic: TopicHandle }>();

  const [selectedTopic, setSelectedTopic] = useState(
    topicRoutingMap[topic] || "all",
  );

  function handleTopicSelection(topic: string) {
    setSelectedTopic(topic);
    updateURLParams(topic);
  }

  function updateURLParams(topic: string) {
    const newPath = topic !== "all" ? `/library/${topic}` : "/library";
    router.push(newPath);
  }

  return (
    <div className="flex size-full flex-col gap-4 p-2 md:flex-row md:p-4">
      {/* Select Menu for Topics and Playlists on Mobile */}
      <div className="w-full md:w-1/4">
        <Select
          onValueChange={(value) => handleTopicSelection(value)}
          defaultValue={selectedTopic}
        >
          <SelectTrigger className="mb-2 mt-2 w-full md:hidden">
            <SelectValue placeholder="Select Topic or Playlist" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              <div className="flex">
                <Code size={20} className="mr-2" />
                All
              </div>
            </SelectItem>
            {topics.map((topic) => (
              <SelectItem key={topic.handle} value={topic.handle}>
                <div className="flex">
                  <SVGIcon name={topic.name} size={20} className="mr-2" />
                  {topic.name}
                </div>
              </SelectItem>
            ))}
            <SelectItem value="playlists" disabled>
              Your Playlists (Coming soon)
            </SelectItem>
            <SelectItem value="community" disabled>
              Community Playlists (Coming soon)
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Desktop View - Topics and Playlists Panel */}
        <CustomPanel title="Library" className="hidden md:block">
          <div className="space-y-4 py-4">
            <div className="px-3 py-2">
              <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                Topics
              </h2>
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-2",
                    selectedTopic === "all" &&
                      "border border-primary text-primary",
                  )}
                  onClick={() => handleTopicSelection("all")}
                >
                  <Code size={20} />
                  All
                </Button>
                {topics.map((topic) => (
                  <Button
                    key={topic.name}
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-2",
                      selectedTopic === topic.handle &&
                        "border border-primary text-primary",
                    )}
                    onClick={() => handleTopicSelection(topic.handle)}
                    aria-label={`Select ${topic.name}`}
                  >
                    <SVGIcon name={topic.name} size={20} />
                    {topic.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Playlists Section */}
            <div className="py-2">
              <h2 className="relative px-4 text-lg font-semibold tracking-tight">
                Your Playlists
              </h2>
              <div className="space-y-1 p-2">
                {[...Array(3)].map((_, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start font-normal"
                    disabled
                  >
                    <List size={20} />
                    Coming soon
                  </Button>
                ))}
              </div>
            </div>

            {/* Community Playlists Section */}
            <div className="py-2">
              <h2 className="relative px-4 text-lg font-semibold tracking-tight">
                Community Playlists
              </h2>
              <div className="space-y-1 p-2">
                {[...Array(4)].map((_, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start font-normal"
                    disabled
                  >
                    <List size={20} />
                    Coming soon
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </CustomPanel>
      </div>

      {/* Challenges Panel */}
      <CustomPanel
        title="Challenges"
        className="w-full overflow-hidden md:w-3/4"
      >
        <ChallengesWithData
          selectedTopic={selectedTopic}
          setSelectedTopic={handleTopicSelection}
        />
      </CustomPanel>
    </div>
  );
}
