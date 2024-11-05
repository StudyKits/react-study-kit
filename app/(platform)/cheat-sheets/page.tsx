import { Suspense } from "react";

import { Metadata } from "next";

import { CheatSheet, getCheatSheets } from "@/lib/mdx";

import CheatSheetList from "./CheatSheetList";

export const metadata: Metadata = {
  title: "Cheat Sheets | ReactStudyKit",
  description: "Browse our collection of React cheat sheets",
};

export default async function CheatSheetsPage() {
  const cheatSheets: CheatSheet[] = await getCheatSheets();

  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<div>Loading cheat sheets...</div>}>
        <CheatSheetList initialCheatSheets={cheatSheets} />
      </Suspense>
    </div>
  );
}
