import { Suspense } from "react";

import { Metadata } from "next";

import { getGuides, Guide } from "@/lib/mdx";

import GuidesList from "./GuidesList";

export const metadata: Metadata = {
  title: "Guides | ReactStudyKit",
  description: "Browse our collection of guides",
};

export default async function CheatSheetsPage() {
  const guides: Guide[] = await getGuides();

  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<div>Loading guides...</div>}>
        <GuidesList initialGuides={guides} />
      </Suspense>
    </div>
  );
}
