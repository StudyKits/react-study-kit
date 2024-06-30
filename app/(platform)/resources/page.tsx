"use client";

import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Guide } from "@/lib/types";
import { cn } from "@/lib/utils";

import DynamicMDX from "./DynamicMDX";

const guides: Guide[] = [
  {
    category: "Github",
    sections: [
      {
        sectionTitle: "Git",
        pages: [
          { pageTitle: "Git Basics", path: "git" },
          { pageTitle: "Git Cheat Sheet", path: "git-cheat-sheet" },
        ],
      },
      {
        sectionTitle: "Markdown",
        pages: [{ pageTitle: "Markdown Cheat Sheet", path: "markdown" }],
      },
      {
        sectionTitle: "Pull Requests",
        pages: [{ pageTitle: "Creating Pull Requests", path: "pull-requests" }],
      },
      {
        sectionTitle: "Code Reviews",
        pages: [{ pageTitle: "Performing Code Reviews", path: "code-reviews" }],
      },
    ],
  },
  {
    category: "Job Search",
    sections: [
      {
        sectionTitle: "Resume",
        pages: [{ pageTitle: "Building a Resume", path: "resume" }],
      },
      {
        sectionTitle: "Interviews",
        pages: [{ pageTitle: "Scheduling", path: "scheduling" }],
      },
      {
        sectionTitle: "Networking",
        pages: [{ pageTitle: "Utilizing LinkedIn", path: "linkedin" }],
      },
    ],
  },
  {
    category: "Workflows",
    sections: [
      {
        sectionTitle: "Types of Project Management",
        pages: [
          { pageTitle: "Agile vs Waterfall", path: "agile-vs-waterfall" },
        ],
      },
      {
        sectionTitle: "Tickets",
        pages: [
          {
            pageTitle: "Creating effective tickets",
            path: "creating-effective-tickets",
          },
        ],
      },
      {
        sectionTitle: "Meetings",
        pages: [
          {
            pageTitle: "1:1s with your Manager",
            path: "1:1s-with-manager",
          },
        ],
      },
    ],
  },
  {
    category: "React",
    sections: [
      {
        sectionTitle: "Overview",
        pages: [{ pageTitle: "What is React", path: "react" }],
      },
      {
        sectionTitle: "Libraries",
        pages: [{ pageTitle: "Popular", path: "popular-react-libraries" }],
      },
      {
        sectionTitle: "In-depth",
        pages: [
          {
            pageTitle: "Functional vs Class components",
            path: "functional-vs-class-components",
          },
          {
            pageTitle: "Hooks",
            path: "hooks",
          },
          {
            pageTitle: "State Management",
            path: "state-management",
          },
        ],
      },
    ],
  },
];

export default function ResourcesPage() {
  const [selectedGuide, setSelectedGuide] = useState<string | null>(
    guides[0].category,
  );
  const [selectedPage, setSelectedPage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedGuide) {
      const guide = guides.find((guide) => guide.category === selectedGuide);
      if (
        guide &&
        guide.sections.length > 0 &&
        guide.sections[0].pages.length > 0
      ) {
        setSelectedPage(guide.sections[0].pages[0].path);
      }
    }
  }, [selectedGuide]);

  const handleGuideChange = (guide: string) => {
    setSelectedGuide(guide);
    setSelectedPage(null);
  };

  const handlePageChange = (page: string) => {
    setSelectedPage(page);
  };

  const currentGuide = guides.find((guide) => guide.category === selectedGuide);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden md:flex-row">
      {/* Mobile View */}
      <div className="p-4 md:hidden">
        <Select value={selectedGuide || ""} onValueChange={handleGuideChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a Guide" />
          </SelectTrigger>
          <SelectContent>
            {guides.map((guide) => (
              <SelectItem key={guide.category} value={guide.category}>
                {guide.category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedPage || ""} onValueChange={handlePageChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a Page" />
          </SelectTrigger>
          <SelectContent>
            {currentGuide?.sections.map((section) => (
              <SelectGroup key={section.sectionTitle}>
                <SelectLabel>{section.sectionTitle}</SelectLabel>
                {section.pages.map((page) => (
                  <SelectItem
                    className="text-xs"
                    key={page.path}
                    value={page.path}
                  >
                    {page.pageTitle}
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Sidebar for Desktop View */}
      <div className="hidden flex-col border-r p-4 md:flex md:w-1/4">
        <h1 className="mb-4 text-xl font-bold">Guides</h1>
        <Select value={selectedGuide || ""} onValueChange={handleGuideChange}>
          <SelectTrigger className="text-md w-full">
            <SelectValue placeholder="Select a Guide" />
          </SelectTrigger>
          <SelectContent>
            {guides.map((guide) => (
              <SelectItem key={guide.category} value={guide.category}>
                {guide.category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedGuide && (
          <div className="mt-2">
            {currentGuide?.sections.map((section) => (
              <div key={section.sectionTitle} className="pl-4">
                <div className="text-md mt-2 font-semibold">
                  {section.sectionTitle}
                </div>
                <ul className="pl-4">
                  {section.pages.map((page) => (
                    <li
                      key={page.path}
                      className={cn(
                        "m-2 cursor-pointer p-2 text-sm hover:bg-secondary",
                        selectedPage === page.path &&
                          "border-l-2 border-l-primary text-primary",
                      )}
                      onClick={() => handlePageChange(page.path)}
                    >
                      {page.pageTitle}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex w-full flex-col p-4 md:w-3/4">
        <div className="flex-1 overflow-auto rounded-b-lg bg-black">
          {selectedPage ? (
            <DynamicMDX guide={selectedPage} />
          ) : (
            <div className="bg-black p-4">
              Select a page to view its content
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
