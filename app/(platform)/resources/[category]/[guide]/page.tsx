"use client";

import { use, useEffect, useState } from "react";

import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";

import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Page } from "@/lib/types";
import { cn } from "@/lib/utils";

import { guides } from "./guides";

type Params = Promise<{ category: string; guide: string }>;

export default function GuidePage(props: { params: Params }) {
  const params = use(props.params);
  const [selectedGuide, setSelectedGuide] = useState<string | null>(null);
  const [selectedPage, setSelectedPage] = useState<Page | undefined>(undefined);
  const [selectedPagePath, setSelectedPagePath] = useState<string | undefined>(
    undefined,
  );

  // Dynamically import the selected MDX component
  const MDXComponent = dynamic(
    () =>
      import(
        `../../../../../content/resources/${selectedGuide}/${selectedPagePath}.mdx`
      ),
    { ssr: false },
  );

  // Set defaults on component mount or when params change
  useEffect(() => {
    const defaultGuide = params.category ? params.category : guides[0]?.path;

    const defaultPage = guides.find((guide) => guide.path === defaultGuide)
      ?.sections[0]?.pages[0];

    setSelectedGuide(defaultGuide);
    setSelectedPage(defaultPage);
    setSelectedPagePath(defaultPage?.path);
  }, [params.category, params.guide]);

  useEffect(() => {
    // Update URL without refresh
    const newPath = `/resources/${selectedGuide || ""}/${selectedPagePath || ""}`;
    window.history.replaceState(null, "null", newPath);
  }, [selectedGuide, selectedPagePath]);

  const handleGuideChange = (guide: string) => {
    setSelectedGuide(guide);

    // Find the selected guide object
    const newGuide = guides.find((g) => g.path === guide);

    if (
      newGuide &&
      newGuide.sections.length > 0 &&
      newGuide.sections[0].pages.length > 0
    ) {
      // Set the first page of the selected guide
      setSelectedPage(newGuide.sections[0].pages[0]);
      setSelectedPagePath(newGuide.sections[0].pages[0].path);
    } else {
      // If no pages are available, set selectedPagePath to null
      setSelectedPagePath(undefined);
    }
  };

  const handlePageChange = (page: string) => {
    setSelectedPagePath(page);
  };

  const currentGuide = guides.find((guide) => guide.path === selectedGuide);

  return (
    <div className="flex h-[calc(100vh-56px)] flex-col gap-2 p-4 sm:size-full sm:flex-row">
      {/* Mobile View */}
      <div className="flex flex-col gap-2 sm:hidden">
        <Select value={selectedGuide || ""} onValueChange={handleGuideChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a Guide" />
          </SelectTrigger>
          <SelectContent>
            {guides.map((guide) => (
              <SelectItem key={guide.category} value={guide.path}>
                {guide.category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedPagePath || ""} onValueChange={handlePageChange}>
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
      <Card className="hidden flex-col rounded-lg md:flex md:w-1/4">
        <div className="flex h-[42px] items-center space-x-2 border-b-2 px-4 py-2 text-sm">
          Guides
        </div>
        <div className="flex flex-col p-2">
          <Select value={selectedGuide || ""} onValueChange={handleGuideChange}>
            <SelectTrigger className="text-md w-full">
              <SelectValue placeholder="Select a Guide" />
            </SelectTrigger>
            <SelectContent>
              {guides.map((guide) => (
                <SelectItem key={guide.category} value={guide.path}>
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
                          selectedPagePath === page.path &&
                            "border-l-2 border-l-primary text-primary",
                        )}
                        onClick={() => {
                          setSelectedPage(page);
                          handlePageChange(page.path);
                        }}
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
      </Card>

      {/* Content Area */}
      <Card className="flex size-full flex-col overflow-auto">
        <div className="flex h-[42px] items-center space-x-2 border-b-2 px-4 py-2 text-sm">
          {selectedPage?.pageTitle}
        </div>
        <div className="flex-1 overflow-auto rounded-b-lg">
          {selectedPagePath ? (
            <MDXProvider>
              <div className="markdown-body size-full bg-inherit p-4">
                <MDXComponent />
              </div>
            </MDXProvider>
          ) : (
            <div className="p-4">Select a page to view its content</div>
          )}
        </div>
      </Card>
    </div>
  );
}
