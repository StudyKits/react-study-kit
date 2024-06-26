"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import DynamicMDX from "./DynamicMDX";

export default function ResourcesPage() {
  const [selectedGuide, setSelectedGuide] = useState("Resume");

  const guides = [
    "Resume",
    "LinkedIn",
    "Scheduling",
    "Git",
    "Git Cheat Sheet",
    "Creating Effective Tickets",
    "Agile vs Waterfall",
    "Hooks",
    "Popular React Libraries",
    "State Management",
    "Functional vs Class Components",
    "Markdown",
    "Pull Requests",
    "Code Reviews",
    "1:1s",
  ];

  return (
    <div className="flex h-full w-full">
      <div className="flex w-1/4 flex-col border-r p-4">
        <h1 className="mb-4 text-xl font-bold">Guides</h1>
        <ul className="space-y-2">
          {guides.map((guide) => (
            <li
              key={guide}
              className={cn(
                "cursor-pointer rounded-md p-2 hover:bg-gray-400",
                selectedGuide === guide && "bg-blue-600",
              )}
              onClick={() => setSelectedGuide(guide)}
            >
              {guide}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex w-3/4 flex-col p-4">
        <div className="flex-1 overflow-auto rounded-b-lg bg-primary-foreground">
          <DynamicMDX guide={selectedGuide.toLowerCase().replace(/\s/g, "-")} />
        </div>
      </div>
    </div>
  );
}
