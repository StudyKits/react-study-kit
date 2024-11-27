"use client";

import { useState } from "react";

import { CheckBadgeIcon } from "@heroicons/react/24/outline";
import { useQuery } from "convex/react";
import { ChevronDown, LayoutGrid, List, Search } from "lucide-react";
import { useRouter } from "next/navigation";

import SVGIcon from "@/components/SVGIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import SparklesText from "@/components/ui/sparkles-text";
import { challengesList } from "@/content/challenges/challengesList";
import { Circuit, circuitsList } from "@/content/challenges/circuitsList";
import { api } from "@/convex/_generated/api";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { cn } from "@/lib/utils";

// Add this helper function at the top with other functions
const getDifficultyColor = (difficulty: string) => {
  switch (difficulty.toLowerCase()) {
    case "easy":
      return "text-green-500 text-xs font-medium";
    case "medium":
      return "text-yellow-500 text-xs font-medium";
    case "hard":
      return "text-red-500 text-xs font-medium";
    default:
      return "text-gray-500 text-xs font-medium";
  }
};

export default function CircuitsWithData() {
  const router = useRouter();
  const { isSubscribed } = useIsSubscribed();

  // State
  const [search, setSearch] = useState("");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(
    [],
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);

  // Get all unique tags across circuits
  const allTags = Array.from(
    new Set(Object.values(circuitsList).flatMap((circuit) => circuit.tags)),
  ).sort();

  // Filter circuits based on search and filters
  const filteredCircuits = Object.values(circuitsList)
    .filter((circuit) => {
      const matchesSearch =
        circuit.title.toLowerCase().includes(search.toLowerCase()) ||
        circuit.description.toLowerCase().includes(search.toLowerCase()) ||
        circuit.tags.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase()),
        );

      const matchesDifficulty =
        selectedDifficulties.length === 0 ||
        selectedDifficulties.includes(circuit.difficulty);

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => circuit.tags.includes(tag as never));

      return matchesSearch && matchesDifficulty && matchesTags;
    })
    .sort((a, b) => {
      // First sort by access level (free first)
      if (a.accessLevel !== b.accessLevel) {
        return a.accessLevel === "free" ? -1 : 1;
      }
      // Then sort by order
      return a.order - b.order;
    });

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty)
        ? prev.filter((d) => d !== difficulty)
        : [...prev, difficulty],
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedDifficulties([]);
    setSelectedTags([]);
  };

  const handleCircuitClick = (circuit: Circuit) => {
    setSelectedCircuit(circuit);
  };

  const renderCircuitCard = (circuit: Circuit) => {
    return (
      <Card
        key={circuit.id}
        className={cn(
          "group relative cursor-pointer transition-shadow hover:shadow-md",
        )}
        onClick={() => handleCircuitClick(circuit)}
      >
        {circuit.challengeCount === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-lg font-bold text-white">
            Coming Soon
          </div>
        )}
        <CardHeader className="p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium group-hover:text-primary">
              {circuit.title}
            </h3>
            {circuit.accessLevel === "premium" && !isSubscribed && (
              <span className="text-xs text-orange-500">Premium</span>
            )}
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-2">
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {circuit.description}
          </p>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <span>{circuit.challengeCount} challenges</span>
            <span>•</span>
            <span>{circuit.estimatedHours}h</span>
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2 px-4 py-3">
          <Badge className={cn(getDifficultyColor(circuit.difficulty))}>
            {circuit.difficulty}
          </Badge>
          {circuit.tags.slice(0, 2).map((tag: string) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
          {circuit.tags.length > 2 && (
            <Badge variant="outline">+{circuit.tags.length - 2}</Badge>
          )}
        </CardFooter>
      </Card>
    );
  };

  const renderCircuitListItem = (circuit: Circuit) => {
    return (
      <div
        key={circuit.id}
        className={cn(
          "group relative flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50",
        )}
        onClick={() => handleCircuitClick(circuit)}
      >
        {circuit.challengeCount === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-lg font-bold text-white">
            Coming Soon
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-medium transition-colors group-hover:text-primary">
              {circuit.title}
            </h3>
            {circuit.accessLevel === "premium" && !isSubscribed && (
              <span className="text-xs text-orange-500">Premium</span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {circuit.description}
          </p>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <span>{circuit.challengeCount} challenges</span>
            <span>•</span>
            <span>{circuit.estimatedHours}h</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {circuit.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Helper function to get challenge details from handle
  const getChallengeDetails = (handle: string) => {
    return challengesList.find((challenge) => challenge.handle === handle);
  };

  // Add this query near the top with other hooks
  const convexUser = useQuery(api.users.current);

  return (
    <div className="min-h-screen">
      <div className="flex h-full">
        <div className="flex-1">
          {/* Fixed Header */}
          <div className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">
                  <SparklesText text="Learning Circuits" sparklesCount={10} />
                </h1>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "h-8 w-8 p-0",
                    viewMode === "grid" && "bg-muted",
                  )}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "h-8 w-8 p-0",
                    viewMode === "list" && "bg-muted",
                  )}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Search & Filters */}
            <div className="flex items-center gap-4 border-t p-4">
              <div className="relative w-[320px]">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  type="search"
                  placeholder="Search circuits..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Difficulty:
                  </span>
                  {["beginner", "intermediate", "advanced"].map((diff) => (
                    <Button
                      key={diff}
                      variant={
                        selectedDifficulties.includes(diff)
                          ? "default"
                          : "secondary"
                      }
                      size="sm"
                      onClick={() => toggleDifficulty(diff)}
                      className="h-8 capitalize"
                    >
                      {diff}
                    </Button>
                  ))}
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-8">
                      Tags <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-[200px]">
                    {allTags.map((tag) => (
                      <DropdownMenuItem
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className="flex items-center justify-between"
                      >
                        {tag}
                        {selectedTags.includes(tag) && (
                          <CheckBadgeIcon className="h-4 w-4" />
                        )}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedDifficulties.length > 0 || selectedTags.length > 0) && (
              <div className="flex flex-wrap gap-2 border-t px-4 py-2">
                {selectedDifficulties.map((difficulty) => (
                  <Badge
                    key={difficulty}
                    variant="secondary"
                    className="flex items-center gap-1 capitalize"
                  >
                    {difficulty}
                    <button
                      onClick={() => toggleDifficulty(difficulty)}
                      className="ml-1 rounded-full hover:bg-muted"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
                {selectedTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {tag}
                    <button
                      onClick={() => toggleTag(tag)}
                      className="ml-1 rounded-full hover:bg-muted"
                    >
                      ×
                    </button>
                  </Badge>
                ))}
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
              </div>
            )}
          </div>

          {/* Circuits Grid/List */}
          <div className="h-[calc(100vh-8rem)] overflow-y-auto p-4">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCircuits.map(renderCircuitCard)}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredCircuits.map(renderCircuitListItem)}
              </div>
            )}
          </div>
        </div>
      </div>

      <Sheet
        open={selectedCircuit !== null}
        onOpenChange={() => setSelectedCircuit(null)}
      >
        <SheetContent className="w-[400px] overflow-y-auto sm:w-[540px]">
          <SheetHeader>
            <SheetTitle>{selectedCircuit?.title}</SheetTitle>
            <SheetDescription>{selectedCircuit?.description}</SheetDescription>
          </SheetHeader>

          <div className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Challenges</h3>
                {convexUser && (
                  <p className="text-sm text-muted-foreground">
                    {selectedCircuit?.challengeHandles.filter(
                      (handle) => convexUser?.completedChallenges?.[handle],
                    ).length || 0}
                    {" / "}
                    {selectedCircuit?.challengeHandles.length} completed
                  </p>
                )}
              </div>
              <Button
                onClick={() => {
                  if (!selectedCircuit?.challengeHandles) return;

                  // Find the first incomplete challenge
                  const nextChallengeHandle =
                    selectedCircuit.challengeHandles.find(
                      (handle) => !convexUser?.completedChallenges?.[handle],
                    );

                  // If all challenges are complete, go to first challenge
                  // Otherwise go to the next incomplete challenge
                  const targetHandle =
                    nextChallengeHandle || selectedCircuit.challengeHandles[0];
                  router.push(`/challenges/${targetHandle}`);
                }}
              >
                {selectedCircuit?.challengeHandles.some(
                  (handle) => convexUser?.completedChallenges?.[handle],
                )
                  ? "Continue Circuit"
                  : "Start Circuit"}
              </Button>
            </div>

            <div className="space-y-2">
              {selectedCircuit?.challengeHandles.map((handle, index) => {
                const challenge = getChallengeDetails(handle);
                const isCompleted =
                  convexUser?.completedChallenges?.[handle] || false;

                return (
                  <div
                    key={handle}
                    onClick={() => router.push(`/challenges/${handle}`)}
                    className={cn(
                      "group flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50",
                      isCompleted && "border-primary/50 bg-primary/5", // Highlight completed challenges
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
                        isCompleted ? "bg-primary/10 text-primary" : "bg-muted",
                      )}
                    >
                      {index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium group-hover:text-primary">
                          {challenge?.title}
                        </h4>
                        {isCompleted && (
                          <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                            <CheckBadgeIcon className="h-4 w-4" />
                            Completed
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {challenge?.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <div className="flex flex-row gap-1">
                          {challenge?.icons?.map((icon) => (
                            <SVGIcon
                              key={icon}
                              name={icon}
                              size={16}
                              className="shrink-0"
                            />
                          ))}
                        </div>
                        <span className="text-muted-foreground">•</span>
                        <span
                          className={getDifficultyColor(
                            challenge?.difficulty || "",
                          )}
                        >
                          {challenge?.difficulty}
                        </span>
                        <span className="text-muted-foreground">•</span>
                        <div className="flex flex-wrap gap-1">
                          {challenge?.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
