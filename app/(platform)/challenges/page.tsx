import { Suspense } from "react";

import { Metadata } from "next";

import ChallengesWithData from "./components/ChallengesWithData";

export const metadata: Metadata = {
  title: "Challenges | ReactStudyKit",
  description: "Browse our collection of challenges",
};

export default async function ChallengesPage() {
  return (
    <div className="container relative mx-auto h-[calc(100vh-100px)] overflow-hidden px-4 py-8">
      <Suspense fallback={<div>Loading challenges...</div>}>
        <ChallengesWithData />
      </Suspense>
    </div>
  );
}
