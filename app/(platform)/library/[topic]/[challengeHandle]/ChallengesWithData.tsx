"use client";

import { useEffect, useMemo, useState } from "react";

import { CheckBadgeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { useQuery } from "convex/react";
import { MoreHorizontal } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { challengesList } from "@/content/challenges/challengesList";
import { topics } from "@/content/topics/topics";
import { api } from "@/convex/_generated/api";
import { Challenge as OriginalChallenge, TopicHandle } from "@/lib/types";
import { cn, topicRoutingMap } from "@/lib/utils";

// Extend the existing Challenge type locally
type Challenge = OriginalChallenge & {
  isCompleted?: boolean;
};

export default function ChallengesWithData() {
  const convexUser = useQuery(api.users.current);
  const data: Challenge[] = useMemo(
    () =>
      challengesList?.map<Challenge>((challenge) => {
        const isCompleted =
          convexUser?.completedChallenges?.[
            `${challenge.topic}/${challenge.handle}`
          ];
        return {
          id: challenge.id,
          description: challenge.description,
          difficulty: challenge.difficulty,
          handle: challenge.handle,
          title: challenge.title,
          topic: challenge.topic,
          lastUpdated: challenge.lastUpdated,
          tags: challenge.tags,
          accessLevel: challenge.accessLevel,
          status: challenge.status,
          isCompleted,
        };
      }) || [],
    [challengesList, convexUser],
  );

  const { topic } = useParams<{ topic: TopicHandle }>();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(topicRoutingMap[topic]);
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    setFilteredData(
      data.filter(
        (challenge: Challenge) =>
          (challenge.title.toLowerCase().includes(search.toLowerCase()) ||
            challenge.tags?.some((tag) =>
              tag.toLowerCase().includes(search.toLowerCase()),
            )) &&
          (!selectedTopic || challenge.topic === selectedTopic),
      ),
    );
  }, [data, search, selectedTopic]);

  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function handleTopicSelection(topic: string) {
    setSelectedTopic(topic);
  }

  function resetFilters() {
    setSearch("");
    setSelectedTopic("");
  }

  return (
    <div className="flex size-full flex-col gap-4 p-4">
      <h1 className="text-xl font-bold">Challenges by Topic</h1>
      <div className="flex w-full flex-col justify-center gap-4 sm:mx-0 sm:justify-between lg:flex-row">
        <Input
          placeholder="Search by challenge title or tag..."
          value={search}
          onChange={handleSearch}
          className="max-w-sm bg-transparent"
        />
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={resetFilters}
            className={cn(
              "text-s flex",
              selectedTopic === "" && "border border-b-primary",
            )}
            variant={"ghost"}
          >
            All
          </Button>
          {topics.map((topic) => (
            <Button
              key={topic.name}
              variant="ghost"
              className={cn(
                "flex items-center gap-1 rounded-md px-2 py-2 transition-colors duration-300",
                selectedTopic === topic.handle &&
                  "border border-b-primary text-white",
              )}
              onClick={() => handleTopicSelection(topic.handle)}
              aria-label={`Select ${topic.name}`}
            >
              <SVGIcon name={topic.name} size={20} />
              <div className="text-ss ml-1">{topic.name}</div>
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 overflow-auto">
        {filteredData.length ? (
          filteredData.map((challenge: Challenge) => (
            <div
              key={challenge.id}
              onClick={(e) => {
                if (challenge.accessLevel === "premium" && !convexUser) {
                  e.preventDefault();
                  return;
                }
                router.push(`/library/${challenge.topic}/${challenge.handle}`);
              }}
              className={cn(
                "group relative flex cursor-pointer rounded-lg border bg-transparent p-2 hover:bg-secondary",
                challenge.accessLevel === "premium" &&
                  !convexUser &&
                  "opacity-75",
                challenge.accessLevel === "premium" &&
                  !convexUser &&
                  "cursor-not-allowed",
              )}
            >
              {challenge.accessLevel === "premium" && !convexUser && (
                <div
                  className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-background/80 backdrop-blur-[1px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex flex-col items-center gap-2">
                    <LockClosedIcon className="h-6 w-6 text-primary" />
                    <span className="text-sm font-semibold text-primary">
                      Premium Challenge
                    </span>
                  </div>
                </div>
              )}
              <div className="flex w-12 items-center">
                {challenge.isCompleted ? (
                  <CheckBadgeIcon
                    height={30}
                    width={30}
                    className="text-primary"
                  />
                ) : (
                  <div className="w-10"></div>
                )}
              </div>
              <div className="flex-1 flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">{challenge.title}</span>
                </div>
                <p className="text-sm text-gray-400">{challenge.description}</p>
                <div className="mt-2 flex items-center gap-4">
                  <SVGIcon name={challenge.topic} size={20} />
                  <Badge
                    variant={challenge.difficulty as any}
                    className={cn("capitalize")}
                  >
                    {challenge.difficulty}
                  </Badge>
                  {challenge.tags &&
                    challenge.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                </div>
              </div>
              <div className="flex items-center">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click event
                        navigator.clipboard.writeText(
                          `/library/${challenge.topic}/${challenge.handle}`,
                        );
                      }}
                    >
                      Copy challenge link
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center">No results.</p>
        )}
      </div>
    </div>
  );
}
