"use client";

import { useMemo, useState } from "react";

import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import Link from "next/link";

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

interface CheatSheetFrontmatter {
  title: string;
  description: string;
  tags: string[];
}

interface CheatSheet {
  slug: string;
  frontmatter: CheatSheetFrontmatter;
}

export default function CheatSheetList({
  initialCheatSheets,
}: {
  initialCheatSheets: CheatSheet[];
}) {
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
    return initialCheatSheets.filter((sheet) => {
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
              <Link
                key={sheet.slug}
                href={`/resources/cheat-sheets/${sheet.slug}`}
                className="block"
              >
                <Card className="h-full transition-shadow duration-200 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl">
                      {sheet.frontmatter.title}
                    </CardTitle>
                    <CardDescription>
                      {sheet.frontmatter.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {sheet.frontmatter.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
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
