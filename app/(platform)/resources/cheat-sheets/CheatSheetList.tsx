"use client";

import { useMemo, useState } from "react";

import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";

import { PremiumOverlay } from "@/components/premium-overlay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import WordFadeIn from "@/components/ui/word-fade-in";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { CheatSheet } from "@/lib/mdx";
import { cn } from "@/lib/utils";

export default function CheatSheetList({
  initialCheatSheets,
}: {
  initialCheatSheets: CheatSheet[];
}) {
  const router = useRouter();
  const { isSubscribed } = useIsSubscribed();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showAllTags, setShowAllTags] = useState(false);

  const allTags = useMemo(() => {
    return Array.from(
      new Set(initialCheatSheets.flatMap((sheet) => sheet.frontmatter.tags)),
    );
  }, [initialCheatSheets]);

  const visibleTags = showAllTags ? allTags : allTags.slice(0, 10);

  const filteredCheatSheets = useMemo(() => {
    return initialCheatSheets
      .filter((sheet) => {
        const matchesSearch =
          sheet.frontmatter.title
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          sheet.frontmatter.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesTags =
          selectedTags.length === 0 ||
          selectedTags.every((tag) => sheet.frontmatter.tags.includes(tag));
        return matchesSearch && matchesTags;
      })
      .sort((a, b) => {
        // Sort free cheat sheets first
        if (
          a.frontmatter.accessLevel === "free" &&
          b.frontmatter.accessLevel === "premium"
        )
          return -1;
        if (
          a.frontmatter.accessLevel === "premium" &&
          b.frontmatter.accessLevel === "free"
        )
          return 1;
        return 0;
      });
  }, [initialCheatSheets, searchQuery, selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedTags([]);
  };

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-center text-4xl font-extrabold text-gray-900 dark:text-white">
          <WordFadeIn words="Cheat Sheets" />
        </h1>

        <div className="mb-8 space-y-4">
          <div className="relative mx-auto max-w-md">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 transform text-muted-foreground"
              size={18}
            />
            <Input
              type="search"
              placeholder="Search guides..."
              className="border-input bg-background pl-10 pr-10 transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 transform text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {visibleTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>

          {allTags.length > 10 && (
            <div className="flex justify-center">
              <Button
                variant="ghost"
                onClick={() => setShowAllTags(!showAllTags)}
              >
                {showAllTags ? (
                  <>
                    Show Less <ChevronUp className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  <>
                    Show More <ChevronDown className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          )}

          {(searchQuery || selectedTags.length > 0) && (
            <div className="flex justify-center">
              <Button variant="ghost" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </div>

        {filteredCheatSheets.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No cheat sheets found. Try adjusting your search or filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCheatSheets.map((sheet) => (
              <div
                key={sheet.slug}
                className={cn(
                  "group relative h-full cursor-pointer",
                  sheet.frontmatter.accessLevel === "premium" &&
                    !isSubscribed &&
                    "hover:shadow-primary/5",
                )}
                onClick={() => {
                  if (
                    sheet.frontmatter.accessLevel === "premium" &&
                    !isSubscribed
                  ) {
                    return;
                  }
                  router.push(`/resources/cheat-sheets/${sheet.slug}`);
                }}
              >
                <Card className="flex h-full flex-col">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">
                        {sheet.frontmatter.title}
                      </CardTitle>
                    </div>
                    <CardDescription className="line-clamp-2">
                      {sheet.frontmatter.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {sheet.frontmatter.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                {sheet.frontmatter.accessLevel === "premium" &&
                  !isSubscribed && (
                    <PremiumOverlay
                      label="Premium cheat sheet"
                      buttonText="Unlock premium cheat sheets"
                      className="rounded-lg"
                    />
                  )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
