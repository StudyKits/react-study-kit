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
      {/* <div className="absolute inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black/70 to-black/60 backdrop-blur-sm">
        <div className="animate-fade-in rounded-xl border border-white/20 bg-white/15 p-8 shadow-2xl backdrop-blur-sm">
          <h2 className="mb-3 text-3xl font-bold text-white">Coming Soon</h2>
          <p className="text-gray-200">
            This feature is currently under development
          </p>
        </div>
      </div> */}

      <Suspense fallback={<div>Loading circuits...</div>}>
        <CircuitsWithData />
      </Suspense>
    </div>
  );
}
