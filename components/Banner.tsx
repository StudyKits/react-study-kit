"use client";

import { useEffect, useState } from "react";

import { XMarkIcon } from "@heroicons/react/20/solid";
import { useLocalStorage } from "usehooks-ts";

import { BannerTitle, Banner as BannerUI, BannerVariant } from "./ui/banner";
import { Button } from "./ui/button";

interface BannerProps {
  className?: string;
  message: Array<string>;
  onDismiss?: () => void;
  type: BannerVariant;
}

export default function Banner({ className, message, type }: BannerProps) {
  const [dismissed, setDismissed] = useLocalStorage(
    `dismissed-banner-${type}-${message}`,
    false,
    { initializeWithValue: false },
  );

  const [bannerNumber, setBannerNumber] = useState(0);

  useEffect(() => {
    if (!dismissed) {
      const bannerTimer = setTimeout(() => {
        setBannerNumber((prev) => (prev === message.length - 1 ? 0 : prev + 1));
      }, 30000);

      return () => clearTimeout(bannerTimer);
    }
  }, [bannerNumber, dismissed, message.length]);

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
          {message.map((banner: string, index: number) => (
            <div key={index}>{index === bannerNumber && banner}</div>
          ))}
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
