"use client";

import { Lock } from "lucide-react";

interface PremiumOverlayProps {
  label?: string;
  buttonText?: string;
  className?: string;
}

export function PremiumOverlay({
  label = "Premium content",
  buttonText = "Upgrade to Premium",
  className = "",
}: PremiumOverlayProps) {
  return (
    <div
      className={`group absolute inset-0 z-10 overflow-hidden rounded-lg ${className}`}
      role="region"
      aria-label={`${label} overlay`}
    >
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-background/20 backdrop-blur-[1px] transition-all duration-200 group-hover:bg-background/30" />

      {/* Premium badge */}
      <div className="absolute right-2 top-2 flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-primary">
        <Lock className="h-3 w-3" />
        <span className="text-xs font-medium">Premium</span>
      </div>

      {/* Centered button that only shows on hover */}
      <div className="relative flex h-full flex-col items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <button
          onClick={() => (window.location.href = "/pricing")}
          className="inline-flex transform items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
