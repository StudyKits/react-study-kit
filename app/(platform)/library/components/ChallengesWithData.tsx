"use client";

import { useEffect, useMemo, useState } from "react";

import { CheckBadgeIcon } from "@heroicons/react/24/outline";
import { useQuery } from "convex/react";
import { MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";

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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { api } from "@/convex/_generated/api";
import { Challenge as OriginalChallenge } from "@/lib/types";
import { cn } from "@/lib/utils";

type Challenge = OriginalChallenge & {
  isCompleted?: boolean;
};

interface ChallengesWithDataProps {
  selectedTopic: string;
  setSelectedTopic: (topic: string) => void;
}

export default function ChallengesWithData({
  selectedTopic,
  setSelectedTopic,
}: ChallengesWithDataProps) {
  const convexUser = useQuery(api.users.current);
  const challengesData = useQuery(api.challenges.getChallenges);

  const isAuthenticated = !!convexUser;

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

  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const [filterByCompletion, setFilterByCompletion] = useState<
    "all" | "completed" | "notCompleted"
  >("all");

  useEffect(() => {
    setFilteredData(
      data.filter(
        (challenge: Challenge) =>
          challenge.title.toLowerCase().includes(search.toLowerCase()) &&
          (selectedTopic === "all" || challenge.topic === selectedTopic) &&
          (filterByCompletion === "all" ||
            (filterByCompletion === "completed" && challenge.isCompleted) ||
            (filterByCompletion === "notCompleted" && !challenge.isCompleted)),
      ),
    );
  }, [data, search, selectedTopic, filterByCompletion]);

  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function toggleFilterByCompletion(value: "completed" | "notCompleted") {
    setFilterByCompletion((prev) => (prev === value ? "all" : value));
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-col gap-4 p-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row">
          <Input
            placeholder="Search by challenge title..."
            value={search}
            onChange={handleSearch}
            className="max-w-sm bg-transparent"
          />
          <ToggleGroup variant="outline" type="single">
            <ToggleGroupItem
              value="completed"
              aria-label="Show completed challenges"
              onClick={() => toggleFilterByCompletion("completed")}
              disabled={!isAuthenticated}
            >
              Completed
            </ToggleGroupItem>
            <ToggleGroupItem
              value="notCompleted"
              aria-label="Show not completed challenges"
              onClick={() => toggleFilterByCompletion("notCompleted")}
              disabled={!isAuthenticated}
            >
              Not Completed
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {!isAuthenticated && (
          <p className="text-center text-gray-500">
            Log in to track your progress and see completed challenges!
          </p>
        )}
      </div>

      <div className="flex-grow overflow-auto p-4">
        <div className="grid gap-4">
          {filteredData.length ? (
            filteredData.map((challenge: Challenge) => (
              <div
                key={challenge.id}
                onClick={() =>
                  router.push(`/library/${challenge.topic}/${challenge.handle}`)
                }
                className="flex h-32 cursor-pointer rounded-lg border bg-transparent p-4 hover:bg-secondary"
              >
                <div className="flex w-12 items-start pt-1">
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
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="line-clamp-1 text-lg font-bold">
                      {challenge.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-gray-400">
                      {challenge.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <SVGIcon name={challenge.topic} size={20} />
                    <Badge
                      variant={challenge.difficulty}
                      className={cn("capitalize")}
                    >
                      {challenge.difficulty}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-start">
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
                          e.stopPropagation();
                          navigator.clipboard.writeText(
                            `/library/${challenge.topic}/${challenge.handle}`,
                          );
                        }}
                      >
                        Copy challenge link
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer">
                        Add to My Playlist
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No results.</p>
          )}
        </div>
      </div>
    </div>
  );
}
