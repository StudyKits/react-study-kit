import { useAction } from "convex/react";
import { useRouter } from "next/navigation";

import { api } from "@/convex/_generated/api";

import { Button } from "./ui/button";

interface SubscribeButtonProps {
  text?: string;
  className?: string;
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-sm" | null;
}

export default function SubscribeButton({
  text = "Subscribe now",
  className,
  size,
}: SubscribeButtonProps) {
  const pay = useAction(api.stripe.pay);
  const router = useRouter();

  async function handleUpgradeClick() {
    const url = await pay();
    router.push(url);
  }
  return (
    <Button className={className} onClick={handleUpgradeClick} size={size}>
      {text}
    </Button>
  );
}
