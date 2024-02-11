"use client";

import { XMarkIcon } from "@heroicons/react/20/solid";
import { Banner as BannerUI, BannerTitle, BannerVariant } from "./ui/banner";

interface BannerProps {
  message: string;
  onDismiss?: () => void;
  type: BannerVariant;
}

export default function Banner({ message, type }: BannerProps) {
  return (
    <BannerUI variant={type}>
      <BannerTitle variant={type}>{message}</BannerTitle>
      <div className="absolute inset-y-0 right-2 flex h-full items-center sm:pt-0">
        <XMarkIcon height={20} width={20} />
      </div>
    </BannerUI>
  );
}
