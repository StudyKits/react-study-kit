/* eslint-disable import/order */
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCheatSheetBySlug, getCheatSheets } from "@/lib/mdx";

import DownloadButton from "./DownloadButton";
import TableOfContents from "./TableOfContents";

export async function generateStaticParams() {
  const cheatSheets = await getCheatSheets();
  return cheatSheets.map((cheatSheet) => ({
    slug: cheatSheet.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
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

export default async function CheatSheetPage({
  params,
}: {
  params: { slug: string };
}) {
  const cheatSheet = await getCheatSheetBySlug(params.slug);

  if (!cheatSheet) {
    notFound();
  }

  const { frontmatter, content, rawContent } = cheatSheet;

  return (
    <div className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/cheat-sheets" className="inline-flex items-center">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Cheat Sheets
            </Link>
          </Button>
          <DownloadButton
            content={rawContent}
            filename={`${params.slug}.mdx`}
          />
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-4xl font-extrabold">
              {frontmatter.title}
            </CardTitle>
            <div className="mt-4 flex flex-wrap gap-2">
              {frontmatter.tags.map((tag: string) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-3/4 lg:pr-8">
                <div className="prose max-w-none dark:prose-invert">
                  <MDXRemote source={content as any} />
                </div>
              </div>
              <div className="mt-8 lg:mt-0 lg:w-1/4">
                <div className="sticky top-8">
                  <TableOfContents />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
