"use client";

import { useEffect, useState } from "react";

import { MDXProvider } from "@mdx-js/react";
import dynamic from "next/dynamic";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

import { guides } from "./guides";

export default function GuidePage({
  params,
}: {
  params: { category: string; guide: string };
}) {
  const [selectedGuide, setSelectedGuide] = useState<string | null>(null);
  const [selectedPage, setSelectedPage] = useState<string | undefined>(
    undefined,
  );

  // Dynamically import the selected MDX component
  const MDXComponent = dynamic(
    () =>
      import(
        `../../../../../content/resources/${selectedGuide}/${selectedPage}.mdx`
      ),
    { ssr: false },
  );

  // Set defaults on component mount or when params change
  useEffect(() => {
    const defaultGuide = params.category ? params.category : guides[0]?.path;

    const defaultPage = params.guide
      ? params.guide
      : guides.find((guide) => guide.path === defaultGuide)?.sections[0]
          ?.pages[0]?.path;

    setSelectedGuide(defaultGuide);
    setSelectedPage(defaultPage);
  }, [params.category, params.guide]);

  useEffect(() => {
    // Update URL without refresh
    const newPath = `/resources/${selectedGuide || ""}/${selectedPage || ""}`;
    window.history.replaceState(null, "null", newPath);
  }, [selectedGuide, selectedPage]);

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
      setSelectedPage(newGuide.sections[0].pages[0].path);
    } else {
      // If no pages are available, set selectedPage to null
      setSelectedPage(undefined);
    }
  };

  const handlePageChange = (page: string) => {
    setSelectedPage(page);
  };

  const currentGuide = guides.find((guide) => guide.path === selectedGuide);

  return (
    <div className="flex h-full w-full flex-col md:flex-row">
      {/* Mobile View */}
      <div className="flex flex-col gap-1 p-4 md:hidden">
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
        <div className="flex-1 overflow-auto rounded-b-lg ">
          {selectedPage ? (
            <MDXProvider>
              <div className="markdown-body bg-background p-4">
                <MDXComponent />
              </div>
            </MDXProvider>
          ) : (
            <div className="p-4">Select a page to view its content</div>
          )}
        </div>
      </div>
    </div>
  );
}
