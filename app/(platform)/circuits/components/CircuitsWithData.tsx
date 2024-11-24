"use client";

import { useState } from "react";

import { CheckBadgeIcon } from "@heroicons/react/24/outline";
import { ChevronDown, LayoutGrid, List, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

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
import SparklesText from "@/components/ui/sparkles-text";
import { Circuit, circuitsList } from "@/content/challenges/circuitsList";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { cn } from "@/lib/utils";

import { PremiumCircuitOverlay } from "./PremiumCircuitOverlay";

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
        selectedTags.every((tag) => circuit.tags.includes(tag));

      return matchesSearch && matchesDifficulty && matchesTags;
    })
    .sort((a, b) => a.order - b.order);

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

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "text-green-500 bg-green-500/10";
      case "intermediate":
        return "text-yellow-500 bg-yellow-500/10";
      case "advanced":
        return "text-red-500 bg-red-500/10";
      default:
        return "text-gray-500 bg-gray-500/10";
    }
  };

  const renderCircuitCard = (circuit: Circuit) => (
    <Card
      key={circuit.id}
      className={cn(
        "group relative cursor-pointer transition-shadow hover:shadow-md",
        circuit.accessLevel === "premium" &&
          !isSubscribed &&
          "hover:shadow-primary/5",
      )}
      onClick={() => {
        if (circuit.accessLevel === "premium" || isSubscribed) {
          router.push(`/circuits/${circuit.id}`);
        }
      }}
    >
      <CardHeader className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium group-hover:text-primary">
            {circuit.title}
          </h3>
          {circuit.accessLevel === "premium" && (
            <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-medium text-primary">Premium</span>
            </div>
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
          <span>•</span>
          <span>{circuit.completionPercentageRequired}% to complete</span>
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
      {circuit.accessLevel === "premium" && !isSubscribed && (
        <PremiumCircuitOverlay />
      )}
    </Card>
  );

  const renderCircuitListItem = (circuit: Circuit) => (
    <div
      key={circuit.id}
      className={cn(
        "group relative flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50",
        circuit.accessLevel === "premium" &&
          !isSubscribed &&
          "hover:shadow-primary/5",
      )}
      onClick={() => {
        if (circuit.accessLevel === "premium" || isSubscribed) {
          router.push(`/circuits/${circuit.id}`);
        }
      }}
    >
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-medium transition-colors group-hover:text-primary">
            {circuit.title}
          </h3>
          {circuit.accessLevel === "premium" && (
            <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-medium text-primary">Premium</span>
            </div>
          )}
          <Badge className={cn(getDifficultyColor(circuit.difficulty))}>
            {circuit.difficulty}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {circuit.description}
        </p>
        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span>{circuit.challengeCount} challenges</span>
          <span>•</span>
          <span>{circuit.estimatedHours}h</span>
          <span>•</span>
          <span>{circuit.completionPercentageRequired}% to complete</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {circuit.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      {circuit.accessLevel === "free" && !isSubscribed && (
        <PremiumCircuitOverlay />
      )}
    </div>
  );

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
    </div>
  );
}
