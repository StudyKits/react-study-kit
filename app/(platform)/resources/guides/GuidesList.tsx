"use client";

import { useMemo, useState } from "react";

import { LockClosedIcon } from "@heroicons/react/24/outline";
import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import SparklesText from "@/components/ui/sparkles-text";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { Guide } from "@/lib/mdx";

export default function GuidesList({
  initialGuides,
}: {
  initialGuides: Guide[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showAllTags, setShowAllTags] = useState(false);
  const { isSubscribed } = useIsSubscribed();
  const router = useRouter();
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);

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

  const handleGuideClick = (guide: Guide, e: React.MouseEvent) => {
    if (guide.frontmatter.accessLevel === "premium" && !isSubscribed) {
      e.preventDefault();
      setSelectedGuide(guide);
      setShowUpgradeDialog(true);
    }
  };

  return (
    <>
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
              {filteredGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/resources/guides/${guide.slug}`}
                  className="relative block"
                  onClick={(e) => handleGuideClick(guide, e)}
                >
                  <Card className="h-full transition-shadow duration-200 hover:shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        {guide.frontmatter.accessLevel === "premium" &&
                          !isSubscribed && (
                            <LockClosedIcon className="h-6 w-6 text-orange-500" />
                          )}
                        <div className="flex flex-1 items-center justify-between">
                          <CardTitle className="line-clamp-1 text-xl">
                            {guide.frontmatter.title}
                          </CardTitle>
                          {guide.frontmatter.accessLevel === "premium" && (
                            <span className="text-xs text-orange-500">
                              Premium
                            </span>
                          )}
                        </div>
                      </div>
                      <CardDescription className="line-clamp-2">
                        {guide.frontmatter.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex h-[4.5rem] flex-wrap gap-2 overflow-hidden">
                        {guide.frontmatter.tags.map((tag) => (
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

      <Dialog open={showUpgradeDialog} onOpenChange={setShowUpgradeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upgrade to Premium</DialogTitle>
            <DialogDescription>
              This guide is part of our premium content. Upgrade to access:
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6">
            <h3 className="font-semibold">
              {selectedGuide?.frontmatter.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {selectedGuide?.frontmatter.description}
            </p>
            <div className="mt-6">
              <Button
                className="w-full"
                onClick={() => router.push("/settings/billing")}
              >
                Upgrade to Premium
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
