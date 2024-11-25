"use client";

import { useMemo, useState } from "react";

import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import Link from "next/link";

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
import SparklesText from "@/components/ui/sparkles-text";
import { Guide } from "@/lib/mdx";

export default function GuidesList({
  initialGuides,
}: {
  initialGuides: Guide[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showAllTags, setShowAllTags] = useState(false);

  const allTags = useMemo(() => {
    return Array.from(
      new Set(initialGuides.flatMap((sheet) => sheet.frontmatter.tags)),
    );
  }, [initialGuides]);

  const visibleTags = showAllTags ? allTags : allTags.slice(0, 10);

  const filteredGuides = useMemo(() => {
    return initialGuides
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
        // Sort free guides first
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
  }, [initialGuides, searchQuery, selectedTags]);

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
          <SparklesText text="Guides" sparklesCount={10} />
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

        {filteredGuides.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No guides found. Try adjusting your search or filters.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredGuides.map((sheet) => (
              <Link
                key={sheet.slug}
                href={`/resources/guides/${sheet.slug}`}
                className="relative block"
              >
                <Card className="h-full transition-shadow duration-200 hover:shadow-lg">
                  {sheet.frontmatter.accessLevel === "premium" && (
                    <PremiumOverlay label="Premium" buttonText="Upgrade" />
                  )}
                  <CardHeader>
                    <CardTitle className="line-clamp-1 text-xl">
                      {sheet.frontmatter.title} -{" "}
                      {sheet.frontmatter.accessLevel}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {sheet.frontmatter.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex h-[4.5rem] flex-wrap gap-2 overflow-hidden">
                      {sheet.frontmatter.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="h-7 rounded-full px-3 py-1 text-sm font-medium"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
