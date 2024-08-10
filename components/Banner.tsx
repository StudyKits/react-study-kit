"use client";

import { XMarkIcon } from "@heroicons/react/20/solid";
import { useLocalStorage } from "usehooks-ts";

import { BannerTitle, Banner as BannerUI, BannerVariant } from "./ui/banner";
import { Button } from "./ui/button";

interface BannerProps {
  className?: string;
  message: string;
  onDismiss?: () => void;
  type: BannerVariant;
}

export default function Banner({ className, message, type }: BannerProps) {
  const [dismissed, setDismissed] = useLocalStorage(
    `dismissed-banner-${type}-${message}`,
    false,
    { initializeWithValue: false },
  );
  console.log(`dismissed-banner-${type}-${message}`);

  const handleDismiss = () => {
    setDismissed(true);
  };

  if (dismissed) {
    return null;
  }

  return (
    <div className={className}>
      <BannerUI variant={type}>
        <BannerTitle className="mx-4" variant={type}>
          {message}
        </BannerTitle>
        <div className="absolute inset-y-0 right-2 flex h-full items-center sm:pt-0">
          <Button size="icon-sm" variant="ghost" onClick={handleDismiss}>
            <XMarkIcon height={20} width={20} className="text-white" />
          </Button>
        </div>
      </BannerUI>
    </div>
  );
}
