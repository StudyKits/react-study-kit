import { Suspense } from "react";

import { Metadata } from "next";

import ChallengesWithData from "@/components/ChallengesWithData";
import SparklesText from "@/components/ui/sparkles-text";

export const metadata: Metadata = {
  title: "Challenges | ReactStudyKit",
  description: "Browse our collection of challenges",
};

export default async function ChallengesPage() {
  return (
    <div className="container relative mx-auto h-[calc(100vh-100px)] overflow-hidden px-4 py-8">
      <Suspense fallback={<div>Loading challenges...</div>}>
        {/* Title Row - Made smaller */}
        <div className="flex items-center justify-between p-3">
          <h1 className="text-2xl font-bold">
            <SparklesText text="Challenges" sparklesCount={10} />
          </h1>
        </div>
        <ChallengesWithData />
      </Suspense>
    </div>
  );
}
