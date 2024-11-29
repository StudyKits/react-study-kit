import { Suspense } from "react";

import { Metadata } from "next";

import CircuitsWithData from "./components/CircuitsWithData";

export const metadata: Metadata = {
  title: "Learning Circuits | ReactStudyKit",
  description: "Browse our structured learning paths",
};

export default async function CircuitsPage() {
  return (
    <div className="container relative mx-auto h-[calc(100vh-100px)] overflow-hidden px-4 py-8">
      <Suspense fallback={<div>Loading circuits...</div>}>
        <CircuitsWithData />
      </Suspense>
    </div>
  );
}
