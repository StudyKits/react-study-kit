"use client";

import { useContext } from "react";

import { Columns2, Columns3, LayoutGrid } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import {
  LayoutPreset,
  WorkspaceContext,
  createPresetLayout,
} from "./AdvancedPlayground";
import { useLayout } from "./LayoutContext";

interface LayoutsButtonGroupProps {
  className?: string;
}

// Helper function to compare layouts
function isMatchingPresetLayout(
  currentLayout: any,
  preset: LayoutPreset,
): boolean {
  const presetLayout = createPresetLayout(preset);

  return JSON.stringify(currentLayout) === JSON.stringify(presetLayout);
}

export default function LayoutsButtonGroup({
  className,
}: LayoutsButtonGroupProps) {
  const { layout, setLayout } = useLayout();
  const workspaceContext = useContext(WorkspaceContext);

  if (!workspaceContext) {
    console.error("WorkspaceContext is null");
    return null;
  }

  // Find which preset (if any) matches the current layout
  const currentPreset = ["2-column", "3-column", "2x2-grid"].find((preset) =>
    isMatchingPresetLayout(
      workspaceContext.state.layout,
      preset as LayoutPreset,
    ),
  );

  return (
    <div className={cn("hidden items-center gap-1 sm:flex", className)}>
      <ToggleGroup
        size="sm"
        type="single"
        value={currentPreset || ""}
        onValueChange={(value) => {
          if (value) {
            console.log("Setting new layout:", value);
            setLayout(value as LayoutPreset);
            // Also update the workspace context directly
            workspaceContext.dispatch({
              type: "SET_LAYOUT",
              payload: { layout: createPresetLayout(value as LayoutPreset) },
            });
          }
        }}
      >
        <ToggleGroupItem value="2-column">
          <Columns2 className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="3-column">
          <Columns3 className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="2x2-grid">
          <LayoutGrid className="h-4 w-4" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
