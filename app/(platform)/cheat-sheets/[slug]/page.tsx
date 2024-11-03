import { Suspense } from "react";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getCheatSheetBySlug, getCheatSheets } from "@/lib/mdx";

import CheatSheetContent from "./CheatSheetContent";
import DownloadButton from "./DownloadButton";
import TableOfContents from "./TableOfContents";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const cheatSheets = await getCheatSheets();
  return cheatSheets.map((sheet) => ({
    slug: sheet.slug,
  }));
}

export async function generateMetadata(props: { params: Params }) {
  const params = await props.params;
  const cheatSheet = await getCheatSheetBySlug(params.slug);

  if (!cheatSheet) {
    return {
      title: "Cheat Sheet Not Found",
    };
  }

  return {
    title: `${cheatSheet.frontmatter.title} | ReactStudyKit Cheat Sheets`,
    description: cheatSheet.frontmatter.description,
  };
}

export default async function CheatSheetPage(props: { params: Params }) {
  const params = await props.params;
  const cheatSheet = await getCheatSheetBySlug(params.slug);

  if (!cheatSheet) {
    notFound();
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
              <Suspense fallback={<CheatSheetSkeleton />}>
                <CheatSheetContent content={content} />
              </Suspense>
            </div>
          </div>
          <div className="mt-8 lg:mt-0 lg:w-1/4">
            <div className="sticky top-8">
              <Suspense fallback={<div>Loading Table of Contents...</div>}>
                <TableOfContents />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheatSheetSkeleton() {
  return (
    <div className="animate-pulse p-6">
      <div className="mb-4 h-4 w-3/4 rounded bg-gray-300"></div>
      <div className="mb-4 h-4 w-1/2 rounded bg-gray-300"></div>
      <div className="mb-4 h-4 w-5/6 rounded bg-gray-300"></div>
      <div className="mb-4 h-4 w-2/3 rounded bg-gray-300"></div>
    </div>
  );
}
