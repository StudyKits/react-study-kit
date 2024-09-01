import { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CustomPanelProps {
  className?: string;
  title?: string;
  children?: ReactNode;
}

export default function CustomPanel({
  className,
  title,
  children,
}: CustomPanelProps) {
  return (
    <div
      className={cn(
        "flex size-full flex-col rounded-lg border bg-card text-card-foreground shadow-sm",
        className,
      )}
    >
      {/* Header */}
      <div className="flex h-[42px] items-center space-x-2 border-b-2 px-4 py-2 text-sm">
        {title}
      </div>

      {/* Content with overflow handling */}
      <div className="flex-1 overflow-y-auto p-4">{children}</div>
    </div>
  );
}
