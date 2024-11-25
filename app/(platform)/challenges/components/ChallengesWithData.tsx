"use client";

import { useMemo, useState } from "react";

import { CheckBadgeIcon } from "@heroicons/react/24/outline";
import { useMutation, useQuery } from "convex/react";
import {
  Check,
  ChevronDown,
  Filter,
  LayoutGrid,
  List,
  MoreVertical,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { PremiumOverlay } from "@/components/premium-overlay";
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import SparklesText from "@/components/ui/sparkles-text";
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

  const filteredData = useMemo(() => {
    return data
      .filter((challenge) => {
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

        return (
          matchesSearch && matchesTags && matchesDifficulty && matchesStudylist
        );
      })
      .sort((a, b) => {
        // Sort by access level first (free problems come first)
        if (a.accessLevel === "free" && b.accessLevel === "premium") return -1;
        if (a.accessLevel === "premium" && b.accessLevel === "free") return 1;

        // If access level is the same, maintain the original order
        return 0;
      });
  }, [
    data,
    search,
    selectedTags,
    selectedDifficulties,
    selectedStudylist,
    studylists,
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

  const clearFilters = () => {
    setSearch("");
    setSelectedTags([]);
    setSelectedDifficulties([]);
    setSelectedStudylist(null);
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
        return "text-green-500 bg-green-500/10";
      case "medium":
        return "text-yellow-500 bg-yellow-500/10";
      case "hard":
        return "text-red-500 bg-red-500/10";
      default:
        return "text-gray-500 bg-gray-500/10";
    }
  };

  const isSubscribed = useIsSubscribed();

  return (
    <div className="h-full">
      <div className="flex h-full">
        <div className="flex-1">
          {/* Fixed Header */}
          <div className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">
                  <SparklesText text="Challenges" sparklesCount={10} />
                </h1>
              </div>

              {isAuthenticated && (
                <>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant={selectedStudylist ? "default" : "outline"}
                        className="flex items-center gap-2"
                      >
                        <List className="h-4 w-4" />
                        {selectedStudylist
                          ? studylists?.find((s) => s._id === selectedStudylist)
                              ?.studylistName
                          : "Study Lists"}
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[200px]">
                      <DropdownMenuItem
                        onClick={() => setSelectedStudylist(null)}
                        className="flex items-center justify-between"
                      >
                        All Challenges
                        {!selectedStudylist && <Check className="h-4 w-4" />}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {studylists?.map((list) => (
                        <DropdownMenuItem
                          key={list._id}
                          onClick={() => setSelectedStudylist(list._id)}
                          className="flex items-center justify-between"
                        >
                          {list.studylistName}
                          {selectedStudylist === list._id && (
                            <Check className="h-4 w-4" />
                          )}
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => setShowNewStudylistDialog(true)}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Create New List
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              )}
            </div>

            {/* Search & Filters - Desktop */}
            <div className="flex items-center gap-4 border-t p-4">
              {/* Search */}
              <div className="relative w-[320px]">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  type="search"
                  placeholder="Search challenges..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Filters */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Difficulty:
                  </span>
                  {["Easy", "Medium", "Hard"].map((diff) => (
                    <Button
                      key={diff}
                      variant={
                        selectedDifficulties.includes(diff)
                          ? "default"
                          : "secondary"
                      }
                      size="sm"
                      onClick={() => toggleDifficulty(diff)}
                      className="h-8"
                    >
                      {diff}
                    </Button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Tags:</span>
                  {allTags.slice(0, 5).map((tag) => (
                    <Button
                      key={tag}
                      variant={
                        selectedTags.includes(tag) ? "default" : "secondary"
                      }
                      size="sm"
                      onClick={() => toggleTag(tag)}
                      className="h-8"
                    >
                      {tag}
                    </Button>
                  ))}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="secondary" size="sm" className="h-8">
                        More Tags <ChevronDown className="ml-1 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[200px]">
                      {allTags.slice(5).map((tag) => (
                        <DropdownMenuItem
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className="flex items-center justify-between"
                        >
                          {tag}
                          {selectedTags.includes(tag) && (
                            <Check className="h-4 w-4" />
                          )}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* View Toggle */}
              <div className="ml-auto flex items-center gap-2">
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

            {/* Search & Filters - Mobile */}
            <div className="border-t md:hidden">
              <div className="space-y-2 p-4">
                <div className="relative">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <Input
                    type="search"
                    placeholder="Search challenges..."
                    className="pl-10"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setIsMobileFilters(true)}
                >
                  <Filter className="mr-2 h-4 w-4" />
                  Filters{" "}
                  {(selectedTags.length > 0 ||
                    selectedDifficulties.length > 0) &&
                    `(${selectedTags.length + selectedDifficulties.length})`}
                </Button>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedTags.length > 0 || selectedDifficulties.length > 0) && (
              <div className="flex flex-wrap gap-2 border-t px-4 py-2">
                {selectedDifficulties.map((difficulty) => (
                  <Badge
                    key={difficulty}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {difficulty}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => toggleDifficulty(difficulty)}
                    />
                  </Badge>
                ))}
                {selectedTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {tag}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => toggleTag(tag)}
                    />
                  </Badge>
                ))}
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
              </div>
            )}
          </div>

          {/* Scrollable Content */}
          <div className="h-[calc(100vh-8rem)] overflow-y-auto p-4">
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
                        if (challenge.accessLevel === "free" || isSubscribed) {
                          router.push(`/challenges/${challenge.handle}`);
                        }
                      }}
                    >
                      <div className="flex-shrink-0">
                        {challenge.isCompleted ? (
                          <CheckBadgeIcon className="h-6 w-6 text-primary" />
                        ) : (
                          <div className="h-6 w-6" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium transition-colors group-hover:text-primary">
                            {challenge.title}
                          </h3>
                          <Badge
                            className={cn(
                              "ml-2",
                              getDifficultyColor(challenge.difficulty),
                            )}
                          >
                            {challenge.difficulty}
                          </Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {challenge.description}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1">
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
                            {studylists?.map((list) => (
                              <DropdownMenuItem
                                key={list._id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAddToStudylist(challenge, list._id);
                                }}
                              >
                                Add to {list.studylistName}
                              </DropdownMenuItem>
                            ))}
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
                    {challenge.accessLevel === "premium" && !isSubscribed && (
                      <PremiumOverlay
                        label="Premium challenge"
                        buttonText="Unlock this challenge"
                      />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredData.map((challenge) => (
                  <div key={challenge.handle} className="relative">
                    <Card
                      className="group cursor-pointer transition-shadow hover:shadow-md"
                      onClick={() => {
                        if (challenge.accessLevel === "free" || isSubscribed) {
                          router.push(`/challenges/${challenge.handle}`);
                        }
                      }}
                    >
                      <CardHeader className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium group-hover:text-primary">
                              {challenge.title}
                            </h3>
                            {challenge.isCompleted && (
                              <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-primary">
                                <CheckBadgeIcon className="h-5 w-5" />
                                <span className="text-xs font-medium">
                                  Completed
                                </span>
                              </div>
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
                                {studylists?.map((list) => (
                                  <DropdownMenuItem
                                    key={list._id}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAddToStudylist(challenge, list._id);
                                    }}
                                  >
                                    Add to {list.studylistName}
                                  </DropdownMenuItem>
                                ))}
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
                      <CardContent className="px-4 pb-2">
                        <p className="line-clamp-2 text-sm text-muted-foreground">
                          {challenge.description}
                        </p>
                      </CardContent>
                      <CardFooter className="flex flex-wrap gap-2 px-4 py-3">
                        <Badge
                          className={cn(
                            getDifficultyColor(challenge.difficulty),
                          )}
                        >
                          {challenge.difficulty}
                        </Badge>
                        {challenge.tags?.slice(0, 2).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {(challenge.tags?.length || 0) > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{challenge.tags!.length - 2}
                          </Badge>
                        )}
                      </CardFooter>
                    </Card>
                    {challenge.accessLevel === "premium" && !isSubscribed && (
                      <PremiumOverlay
                        label="Premium challenge"
                        buttonText="Unlock this challenge"
                      />
                    )}
                  </div>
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
          <div className="space-y-4 py-4">
            <Input
              value={newStudylistName}
              onChange={(e) => setNewStudylistName(e.target.value)}
              placeholder="Enter list name..."
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowNewStudylistDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleAddStudylist}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
