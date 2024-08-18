"use client";

import { Columns2, Columns3, Grid3x3, LayoutGrid } from "lucide-react";
import { useMediaQuery } from "usehooks-ts";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import { useLayout } from "./LayoutContext";

interface LayoutsButtonGroupProps {
  className?: string;
}

export default function LayoutsButtonGroup({
  className,
}: LayoutsButtonGroupProps) {
  const { layout, setLayout } = useLayout();

  // Check if the screen size is mobile (tailwind sm is 640px)
  const isMobile = useMediaQuery("(max-width: 639px)");

  if (isMobile && layout !== "mobile") {
    setLayout("mobile");
  }

  return (
    <div
      className={cn("hidden items-center gap-1 text-white sm:flex", className)}
    >
      <ToggleGroup
        type="single"
        value={layout}
        onValueChange={(value) => {
          if (value) setLayout(value);
        }}
        className="h-5"
      >
        <ToggleGroupItem value="2-columns">
          <Columns2 className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="3-columns">
          <Columns3 className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="2x2-grid">
          <LayoutGrid className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="2x1x2-grid">
          <Grid3x3 className="h-4 w-4" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
