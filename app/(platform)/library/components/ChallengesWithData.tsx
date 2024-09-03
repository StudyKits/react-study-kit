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

// Extend the existing Challenge type locally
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
  const convexUser = useQuery(api.users.current); // Fetch current user data
  const challengesData = useQuery(api.challenges.getChallenges); // Fetch challenges data

  const isAuthenticated = !!convexUser; // Check if user is authenticated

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
    <div className="flex size-full flex-col gap-4 p-2 md:p-4">
      <div className="flex w-full flex-col justify-center gap-4 sm:mx-0 sm:justify-between lg:flex-row">
        <Input
          placeholder="Search by challenge title..."
          value={search}
          onChange={handleSearch}
          className="max-w-sm bg-transparent"
        />
        <div className="flex">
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
      </div>

      {!isAuthenticated && (
        <p className="text-center text-gray-500">
          Log in to track your progress and see completed challenges!
        </p>
      )}

      <div className="grid size-full grid-cols-1 gap-2 overflow-auto">
        {filteredData.length ? (
          filteredData.map((challenge: Challenge) => (
            <div
              key={challenge.id}
              onClick={() =>
                router.push(`/library/${challenge.topic}/${challenge.handle}`)
              }
              className="flex cursor-pointer rounded-lg border bg-transparent p-2 hover:bg-secondary"
            >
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
                <div className="text-lg font-bold">{challenge.title}</div>
                <p className="text-sm text-gray-400">{challenge.description}</p>
                <div className="mt-2 flex items-center gap-4">
                  <SVGIcon name={challenge.topic} size={20} />
                  <Badge
                    variant={challenge.difficulty}
                    className={cn("capitalize")}
                  >
                    {challenge.difficulty}
                  </Badge>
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
