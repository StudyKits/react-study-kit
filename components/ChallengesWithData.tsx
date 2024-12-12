"use client";

import { useMemo, useState } from "react";

import { CheckBadgeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { useMutation, useQuery } from "convex/react";
import {
  Check,
  ChevronDown,
  LayoutGrid,
  List,
  MoreVertical,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { challengesList } from "@/content/challenges/challengesList";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { cn } from "@/lib/utils";

export default function ChallengesWithData() {
  const router = useRouter();
  const convexUser = useQuery(api.users.current);
  const isAuthenticated = !!convexUser;
  const rawStudylists = useQuery(api.studylist.getStudylists) || [];
  const studylists = rawStudylists.filter(
    (studylist: { userId: string }) => studylist.userId === convexUser?._id,
  );
  // State
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>(
    [],
  );
  const [selectedStudylist, setSelectedStudylist] = useState<string | null>(
    null,
  );
  const [newStudylistName, setNewStudylistName] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [showNewStudylistDialog, setShowNewStudylistDialog] = useState(false);
  const [isMobileFilters, setIsMobileFilters] = useState(false);
  const [selectedCircuits, setSelectedCircuits] = useState<string[]>([]);

  // Mutations
  const createStudylist = useMutation(api.studylist.createStudylist);
  const addToStudylist = useMutation(api.studylist.addToStudylist);
  const removeFromStudylist = useMutation(api.studylist.removeFromStudylist);

  // Data processing
  const data = useMemo(
    () =>
      challengesList?.map((challenge) => ({
        ...challenge,
        isCompleted:
          convexUser?.completedChallenges?.[challenge.handle] || false,
      })),
    [convexUser],
  );

  const allTags = useMemo(() => {
    return Array.from(
      new Set(data.flatMap((challenge) => challenge.tags || [])),
    ).sort();
  }, [data]);

  const allCircuits = useMemo(() => {
    return Array.from(new Set(data.map((challenge) => challenge.circuit?.id)))
      .filter(Boolean)
      .sort() as string[];
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter((challenge) => {
      const matchesSearch =
        challenge.title.toLowerCase().includes(search.toLowerCase()) ||
        challenge.tags?.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase()),
        );

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => challenge.tags?.includes(tag));

      const matchesDifficulty =
        selectedDifficulties.length === 0 ||
        selectedDifficulties.some(
          (diff) => diff.toLowerCase() === challenge.difficulty.toLowerCase(),
        );

      const matchesStudylist =
        !selectedStudylist ||
        studylists
          ?.find((s) => s._id === selectedStudylist)
          ?.studylistChallenges?.includes(challenge.handle);

      const matchesCircuits =
        selectedCircuits.length === 0 ||
        selectedCircuits.includes(challenge.circuit?.id || "");

      return (
        matchesSearch &&
        matchesTags &&
        matchesDifficulty &&
        matchesStudylist &&
        matchesCircuits
      );
    });
  }, [
    data,
    search,
    selectedTags,
    selectedDifficulties,
    selectedStudylist,
    studylists,
    selectedCircuits,
  ]);

  // Handlers
  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty)
        ? prev.filter((d) => d !== difficulty)
        : [...prev, difficulty],
    );
  };

  const toggleCircuit = (circuit: string) => {
    setSelectedCircuits((prev) =>
      prev.includes(circuit)
        ? prev.filter((c) => c !== circuit)
        : [...prev, circuit],
    );
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedTags([]);
    setSelectedDifficulties([]);
    setSelectedStudylist(null);
    setSelectedCircuits([]);
  };

  const handleAddStudylist = async () => {
    if (newStudylistName.trim() === "") return;

    try {
      const newList = await createStudylist({
        studylistName: newStudylistName,
      });
      setNewStudylistName("");
      setShowNewStudylistDialog(false);
      setSelectedStudylist(newList);
      toast.success("Study list created successfully");
    } catch (error) {
      toast.error("Failed to create study list");
    }
  };

  const handleAddToStudylist = async (challenge: any, studylistId: string) => {
    try {
      await addToStudylist({
        studylistId: studylistId as Id<"studylist">,
        challengeHandle: challenge.handle,
      });
      toast.success("Added to study list");
    } catch (error) {
      toast.error("Failed to add to study list");
    }
  };

  const handleRemoveFromStudylist = async (challenge: any) => {
    if (!selectedStudylist) return;
    try {
      await removeFromStudylist({
        studylistId: selectedStudylist as Id<"studylist">,
        challengeHandle: challenge.handle,
      });
      toast.success("Removed from study list");
    } catch (error) {
      toast.error("Failed to remove from study list");
    }
  };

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

  const { isSubscribed } = useIsSubscribed();
  // Helper function to format circuit name
  const formatCircuitName = (circuitId: string) => {
    return circuitId
      .split("-")
      .slice(0, -1) // Remove the '-circuit' suffix
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getSelectedStudylistName = (id: string | null) => {
    if (id) {
      const selected = studylists.find((studylist) => studylist._id === id);
      return selected ? selected.studylistName : "Study Lists";
    }
    return "Study Lists";
  };

  return (
    <div className="size-full overflow-hidden p-2">
      <div className="flex h-full flex-col space-y-6">
        {/* Search Row */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={16}
            />
            <Input
              type="search"
              placeholder="Search challenges..."
              className="h-10 bg-background/50 pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* View Toggle */}
          <div className="flex shrink-0 items-center rounded-lg border bg-background/50 p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className={cn(
                "h-8 w-8 rounded-md p-0",
                viewMode === "grid"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "hover:bg-muted",
              )}
            >
              <LayoutGrid size={16} />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className={cn(
                "h-8 w-8 rounded-md p-0",
                viewMode === "list"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "hover:bg-muted",
              )}
            >
              <List size={16} />
            </Button>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap gap-2">
          {/* Difficulty Pills */}
          <div className="flex rounded-lg border bg-background/50 p-1">
            {["Easy", "Medium", "Hard"].map((diff) => (
              <Button
                key={diff}
                variant={
                  selectedDifficulties.includes(diff) ? "default" : "ghost"
                }
                size="sm"
                onClick={() => toggleDifficulty(diff)}
                className={cn(
                  "h-8 rounded-md",
                  selectedDifficulties.includes(diff)
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "hover:bg-muted",
                )}
              >
                {diff}
              </Button>
            ))}
          </div>

          {/* Tags Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-10">
                Tags
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="max-h-[300px] w-[200px] overflow-y-auto p-2">
              <div className="grid grid-cols-1 gap-1">
                {allTags.map((tag) => (
                  <Button
                    key={tag}
                    variant={selectedTags.includes(tag) ? "default" : "ghost"}
                    size="sm"
                    onClick={() => toggleTag(tag)}
                    className="justify-start"
                  >
                    {selectedTags.includes(tag) && (
                      <Check className="mr-2 h-4 w-4" />
                    )}
                    {tag}
                  </Button>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Study Lists Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-10">
                {getSelectedStudylistName(selectedStudylist)}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuLabel>Your Studylists</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {studylists.map((studylist) => (
                <DropdownMenuItem
                  key={studylist._id}
                  onClick={() => setSelectedStudylist(studylist._id)}
                  className="flex items-center justify-between"
                >
                  {studylist.studylistName}
                  {selectedStudylist === studylist._id && (
                    <Check className="h-4 w-4" />
                  )}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => setShowNewStudylistDialog(true)}
                className="text-primary"
              >
                <Plus className="mr-2 h-4 w-4" />
                Create new studylist
              </DropdownMenuItem>
              {selectedStudylist && (
                <DropdownMenuItem
                  onClick={() => setSelectedStudylist(null)}
                  className="text-muted-foreground"
                >
                  <X className="mr-2 h-4 w-4" />
                  Clear selection
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Results Count */}
        <div className="-mt-4 text-sm text-muted-foreground">
          {filteredData.length} challenge{filteredData.length !== 1 ? "s" : ""}{" "}
        </div>

        {/* Challenge List */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-4 pb-24">
            {/* Challenge list/grid content */}
            {filteredData.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <p className="text-center text-muted-foreground">
                  No challenges found. Try adjusting your search or filters.
                </p>
              </div>
            ) : viewMode === "list" ? (
              <div className="space-y-2">
                {filteredData.map((challenge) => (
                  <div key={challenge.handle} className="relative">
                    <div
                      className="group flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
                      onClick={() => {
                        router.push(`/challenges/${challenge.handle}`);
                      }}
                    >
                      <div className="flex-shrink-0">
                        {challenge.isCompleted ? (
                          <CheckBadgeIcon className="h-6 w-6 text-primary" />
                        ) : challenge.accessLevel === "premium" &&
                          !isSubscribed ? (
                          <LockClosedIcon className="h-6 w-6 text-orange-500" />
                        ) : (
                          <div className="h-6 w-6" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium transition-colors group-hover:text-primary">
                            {challenge.title}
                          </h3>
                          {challenge.accessLevel === "premium" && (
                            <span className="ml-2 text-xs text-orange-500">
                              Premium
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {challenge.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="flex max-w-full items-center gap-2 overflow-hidden">
                              <div className="flex flex-wrap gap-1">
                                {challenge.icons?.map((icon) => (
                                  <SVGIcon key={icon} name={icon} size={16} />
                                ))}
                              </div>
                              <span className="text-muted-foreground">•</span>
                              <span
                                className={getDifficultyColor(
                                  challenge.difficulty,
                                )}
                              >
                                {challenge.difficulty}
                              </span>
                              <span className="text-muted-foreground">•</span>
                              <div className="flex flex-wrap gap-1">
                                {challenge.tags?.map((tag) => (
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
                      </div>
                      {isAuthenticated && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => e.stopPropagation()}
                              className="opacity-0 transition-opacity group-hover:opacity-100"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>
                              Your Studylists
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {studylists.length > 0 ? (
                              studylists.map((list) => (
                                <DropdownMenuItem
                                  className="cursor-pointer"
                                  key={list._id}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddToStudylist(challenge, list._id);
                                  }}
                                >
                                  Add to {list.studylistName}
                                </DropdownMenuItem>
                              ))
                            ) : (
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowNewStudylistDialog(true);
                                }}
                                className="text-muted"
                              >
                                No studylists found. Create a new one.
                              </DropdownMenuItem>
                            )}
                            {selectedStudylist && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemoveFromStudylist(challenge);
                                  }}
                                  className="text-destructive"
                                >
                                  Remove from list
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredData.map((challenge) => (
                  <Card
                    key={challenge.handle}
                    className="group h-full min-w-0 cursor-pointer transition-shadow hover:shadow-md"
                    onClick={() => {
                      router.push(`/challenges/${challenge.handle}`);
                    }}
                  >
                    <CardHeader className="min-w-0 p-4">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2">
                          {challenge.accessLevel === "premium" &&
                            !isSubscribed && (
                              <LockClosedIcon className="h-6 w-6 text-orange-500" />
                            )}
                          <h3 className="font-medium group-hover:text-primary">
                            {challenge.title}
                          </h3>
                          {challenge.accessLevel === "premium" && (
                            <span className="ml-2 text-xs text-orange-500">
                              Premium
                            </span>
                          )}
                        </div>
                        {isAuthenticated && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => e.stopPropagation()}
                                className="opacity-0 group-hover:opacity-100"
                              >
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>
                                Your Studylists
                              </DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              {studylists.length > 0 ? (
                                studylists.map((list) => (
                                  <DropdownMenuItem
                                    className="cursor-pointer"
                                    key={list._id}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAddToStudylist(challenge, list._id);
                                    }}
                                  >
                                    Add to {list.studylistName}
                                  </DropdownMenuItem>
                                ))
                              ) : (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setShowNewStudylistDialog(true);
                                  }}
                                  className="text-muted"
                                >
                                  No studylists found. Create a new one.
                                </DropdownMenuItem>
                              )}
                              {selectedStudylist && (
                                <>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRemoveFromStudylist(challenge);
                                    }}
                                    className="text-destructive"
                                  >
                                    Remove from list
                                  </DropdownMenuItem>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="min-w-0 px-4 pb-2">
                      <p className="line-clamp-2 text-sm text-muted-foreground">
                        {challenge.description}
                      </p>
                    </CardContent>
                    <CardFooter className="flex min-w-0 gap-2 px-4 py-3">
                      <div className="flex w-full flex-col gap-2">
                        {/* Icons row - fixed height, no wrap, truncate if needed */}
                        <div className="flex items-center gap-2 overflow-hidden">
                          <div className="flex flex-row gap-1">
                            {challenge.icons?.map((icon) => (
                              <SVGIcon
                                key={icon}
                                name={icon}
                                size={16}
                                className="shrink-0"
                              />
                            ))}
                          </div>
                          <span className="shrink-0 text-muted-foreground">
                            •
                          </span>
                          <span
                            className={cn(
                              getDifficultyColor(challenge.difficulty),
                              "shrink-0",
                            )}
                          >
                            {challenge.difficulty}
                          </span>
                        </div>

                        {/* Badges - explicit min-height for two rows */}
                        <div className="flex flex-wrap gap-1">
                          {challenge.tags?.map((tag) => (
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
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Dialog */}
      <Dialog open={isMobileFilters} onOpenChange={setIsMobileFilters}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filters</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h3 className="mb-2 font-medium">Difficulty</h3>
              <div className="flex gap-2">
                {["Easy", "Medium", "Hard"].map((diff) => (
                  <Button
                    key={diff}
                    variant={
                      selectedDifficulties.includes(diff)
                        ? "default"
                        : "outline"
                    }
                    size="sm"
                    onClick={() => toggleDifficulty(diff)}
                  >
                    {diff}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-2 font-medium">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <Button
                    key={tag}
                    variant={selectedTags.includes(tag) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-2 font-medium">Circuits</h3>
              <div className="flex flex-wrap gap-2">
                {allCircuits.map((circuit) => (
                  <Button
                    key={circuit}
                    variant={
                      selectedCircuits.includes(circuit) ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => toggleCircuit(circuit)}
                  >
                    {formatCircuitName(circuit)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => clearFilters()}>
              Clear All
            </Button>
            <Button onClick={() => setIsMobileFilters(false)}>
              Apply Filters
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Studylist Dialog */}
      <Dialog
        open={showNewStudylistDialog}
        onOpenChange={setShowNewStudylistDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Study List</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddStudylist();
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label htmlFor="studylist-name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="studylist-name"
                value={newStudylistName}
                onChange={(e) => setNewStudylistName(e.target.value)}
                placeholder="Enter a name for your study list..."
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setNewStudylistName("");
                  setShowNewStudylistDialog(false);
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={!newStudylistName.trim()}>
                Create
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
