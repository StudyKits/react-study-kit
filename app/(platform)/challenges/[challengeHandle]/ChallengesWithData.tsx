"use client";

import { useEffect, useMemo, useState } from "react";

import { CheckBadgeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { useQuery } from "convex/react";
import { MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";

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
import { api } from "@/convex/_generated/api";
import { Challenge as OriginalChallenge } from "@/lib/types";
import { cn } from "@/lib/utils";

// Extend the existing Challenge type locally
type Challenge = OriginalChallenge & {
  isCompleted?: boolean;
};

export default function ChallengesWithData() {
  const convexUser = useQuery(api.users.current);
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState<Challenge[]>([]);

  const data: Challenge[] = useMemo(
    () =>
      challengesList?.map<Challenge>((challenge) => {
        const isCompleted =
          convexUser?.completedChallenges?.[`${challenge.handle}`];
        return {
          id: challenge.id,
          description: challenge.description,
          difficulty: challenge.difficulty,
          handle: challenge.handle,
          title: challenge.title,
          lastUpdated: challenge.lastUpdated,
          tags: challenge.tags,
          accessLevel: challenge.accessLevel,
          status: challenge.status,
          isCompleted,
        };
      }) || [],
    [convexUser],
  );

  useEffect(() => {
    setFilteredData(
      data.filter(
        (challenge: Challenge) =>
          challenge.title.toLowerCase().includes(search.toLowerCase()) ||
          challenge.tags?.some((tag) =>
            tag.toLowerCase().includes(search.toLowerCase()),
          ),
      ),
    );
  }, [data, search]);

  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  return (
    <div className="flex size-full flex-col gap-4 p-4">
      <h1 className="text-xl font-bold">Challenges</h1>
      <div className="flex w-full flex-col justify-center gap-4 sm:mx-0 sm:justify-between lg:flex-row">
        <Input
          placeholder="Search by challenge title or tag..."
          value={search}
          onChange={handleSearch}
          className="max-w-sm bg-transparent"
        />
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
                router.push(`/challenges/${challenge.handle}`);
              }}
              className={cn(
                "group relative flex cursor-pointer rounded-lg border bg-transparent p-2 hover:bg-secondary",
                challenge.accessLevel === "premium" &&
                  !convexUser &&
                  "cursor-not-allowed opacity-75",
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
                        e.stopPropagation();
                        navigator.clipboard.writeText(
                          `/challenges/${challenge.handle}`,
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
