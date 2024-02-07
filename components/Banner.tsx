"use client";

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
    </BannerUI>
  );
}
