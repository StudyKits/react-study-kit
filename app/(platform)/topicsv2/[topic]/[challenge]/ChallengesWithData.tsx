import { useEffect, useMemo, useState } from "react";

import { CheckBadgeIcon } from "@heroicons/react/24/outline";
import { useQuery } from "convex/react";
import { useParams, useRouter } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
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
  const challengesData = useQuery(api.challenges.getChallenges);
  const data: Challenge[] = useMemo(
    () =>
      challengesData?.map<Challenge>((challenge) => {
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
      }) || [],
    [challengesData, convexUser],
  );

  const { topic } = useParams<{ topic: TopicHandle }>();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(topicRoutingMap[topic]);
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    setFilteredData(
      data.filter(
        (challenge: any) =>
          challenge.title.toLowerCase().includes(search.toLowerCase()) &&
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
    <div className="flex size-full flex-col overflow-auto p-2">
      <div className="mb-4 flex w-full flex-col justify-center sm:mx-0 sm:justify-between">
        <div className="mb-1 flex w-full justify-between">
          <Input
            placeholder="Search by challenge title..."
            value={search}
            onChange={handleSearch}
            className="max-w-sm"
          />
          <Button onClick={resetFilters} className="flex">
            Reset Filters
          </Button>
        </div>
        <div className="flex flex-wrap justify-between gap-2">
          {topics.map((topic) => (
            <Button
              key={topic.name}
              variant="ghost"
              className={cn(
                "flex items-center gap-1 rounded-md px-2 py-2 transition-colors duration-300",
                selectedTopic === topic.handle && "bg-primary text-white",
              )}
              onClick={() => handleTopicSelection(topic.handle)}
              aria-label={`Select ${topic.name}`}
            >
              <SVGIcon name={topic.name} size={10} />
              <div className="ml-1 text-xs">{topic.name}</div>
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredData.length ? (
          filteredData.map((challenge: any) => (
            <Card
              key={challenge.id}
              onClick={() =>
                router.push(`/topicsv2/${challenge.topic}/${challenge.handle}`)
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex">
                    {challenge.isCompleted && (
                      <CheckBadgeIcon
                        height={24}
                        width={24}
                        className="text-primary"
                      />
                    )}
                    <h2 className="text-lg font-bold">{challenge.title}</h2>
                  </div>
                  <p className="capitalize">{challenge.difficulty}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p>{challenge.description}</p>
                <p className="capitalize">Difficulty: {challenge.difficulty}</p>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click event
                        navigator.clipboard.writeText(
                          `/topicsv2/${challenge.topic}/${challenge.handle}`,
                        );
                      }}
                    >
                      Copy challenge link
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="col-span-full text-center">No results.</p>
        )}
      </div>
    </div>
  );
}
