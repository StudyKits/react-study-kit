import { useAction } from "convex/react";
import { useRouter } from "next/navigation";

import { api } from "@/convex/_generated/api";

import { Button } from "./ui/button";

interface SubscribeButtonProps {
  text?: string;
  className?: string;
}

export default function SubscribeButton({
  text = "Subscribe now",
  className,
}: SubscribeButtonProps) {
  const pay = useAction(api.stripe.pay);
  const router = useRouter();

  async function handleUpgradeClick() {
    const url = await pay();
    router.push(url);
  }
  return (
    <Button className={className} onClick={handleUpgradeClick}>
      {text}
    </Button>
  );
}
