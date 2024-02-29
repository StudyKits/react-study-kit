"use client";

import { XMarkIcon } from "@heroicons/react/20/solid";
import { useIsClient, useLocalStorage } from "@uidotdev/usehooks";

import { Banner as BannerUI, BannerTitle, BannerVariant } from "./ui/banner";
import { Button } from "./ui/button";

interface BannerProps {
  message: string;
  onDismiss?: () => void;
  type: BannerVariant;
}

const BannerClient = ({ message, type }: BannerProps) => {
  const [dismissed, setDismissed] = useLocalStorage(
    `dismissed-banner-${type}-${message}`,
    false,
  );

  const handleDismiss = () => {
    setDismissed(true);
  };

  if (dismissed) {
    return null;
  }

  return (
    <BannerUI variant={type}>
      <BannerTitle variant={type}>{message}</BannerTitle>
      <div className="absolute inset-y-0 right-2 flex h-full items-center sm:pt-0">
        <Button size="icon-sm" variant="ghost" onClick={handleDismiss}>
          <XMarkIcon height={20} width={20} />
        </Button>
      </div>
    </BannerUI>
  );
};

export default function Banner(props: BannerProps) {
  const isClient = useIsClient();

  if (!isClient) {
    return null;
  }

  return <BannerClient {...props} />;
}
