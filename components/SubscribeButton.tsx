import { useAction } from "convex/react";
import { useRouter } from "next/navigation";

import { api } from "@/convex/_generated/api";

import PulsatingButton from "./ui/pulsating-button";

interface SubscribeButtonProps {
  text?: string;
  className?: string;
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-sm" | null;
}

export default function SubscribeButton({
  text = "Upgrade",
  className,
  size,
}: SubscribeButtonProps) {
  const pay = useAction(api.stripe.pay);
  const router = useRouter();

  async function handleUpgradeClick() {
    const url = await pay({ priceId: process.env.PRICE_ID_MONTHLY! });
    router.push(url);
  }
  return (
    // <Button className={className} onClick={handleUpgradeClick} size={size}>
    //   {text}
    // </Button>
    <PulsatingButton
      className={className}
      onClick={handleUpgradeClick}
      pulseColor="rgb(53, 186, 93)"
    >
      {text}
    </PulsatingButton>
  );
}
