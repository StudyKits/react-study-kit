"use client";

import { useEffect, useState } from "react";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import CheatSheetContent from "./CheatSheetContent";
import DownloadButton from "./DownloadButton";
import TableOfContents from "./TableOfContents";

interface CheatSheet {
  frontmatter: {
    title: string;
    description: string;
  };
  content: string;
  rawContent: string;
}

export default function CheatSheetPage() {
  const params = useParams();
  const router = useRouter();
  const [cheatSheet, setCheatSheet] = useState<CheatSheet | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchCheatSheet() {
      if (typeof params.slug !== "string") {
        router.push("/404");
        return;
      }

      try {
        const response = await fetch(`/api/cheat-sheets/${params.slug}`);
        if (!response.ok) {
          throw new Error("Failed to fetch cheat sheet");
        }
        const data = await response.json();
        setCheatSheet(data);
      } catch (error) {
        console.error("Error fetching cheat sheet:", error);
        router.push("/404");
      } finally {
        setIsLoading(false);
      }
    }

    fetchCheatSheet();
  }, [params.slug, router]);

  if (isLoading) {
    return <CheatSheetSkeleton />;
  }

  if (!cheatSheet) {
    return null;
  }

  const { frontmatter, content, rawContent } = cheatSheet;

  return (
    <div className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/cheat-sheets"
            className="inline-flex items-center text-primary hover:text-primary/80"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cheat Sheets
          </Link>
          <DownloadButton
            content={rawContent}
            filename={`${params.slug}.mdx`}
          />
        </div>
        <h1 className="mb-6 text-4xl font-extrabold text-foreground">
          {frontmatter.title}
        </h1>
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-3/4 lg:pr-8">
            <div className="overflow-hidden rounded-lg bg-card text-card-foreground shadow-lg">
              <CheatSheetContent content={content} />
            </div>
          </div>
          <div className="mt-8 lg:mt-0 lg:w-1/4">
            <div className="sticky top-8">
              <TableOfContents />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheatSheetSkeleton() {
  return (
    <div className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 h-8 w-40 rounded bg-gray-300"></div>
        <div className="mb-6 h-12 w-3/4 rounded bg-gray-300"></div>
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-3/4 lg:pr-8">
            <div className="overflow-hidden rounded-lg bg-card text-card-foreground shadow-lg">
              <div className="animate-pulse p-6">
                <div className="mb-4 h-4 w-3/4 rounded bg-gray-300"></div>
                <div className="mb-4 h-4 w-1/2 rounded bg-gray-300"></div>
                <div className="mb-4 h-4 w-5/6 rounded bg-gray-300"></div>
                <div className="mb-4 h-4 w-2/3 rounded bg-gray-300"></div>
              </div>
            </div>
          </div>
          <div className="mt-8 lg:mt-0 lg:w-1/4">
            <div className="sticky top-8">
              <div className="h-40 w-full rounded bg-gray-300"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
