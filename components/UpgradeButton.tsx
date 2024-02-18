import { useAction } from "convex/react";
import { useRouter } from "next/navigation";

import { api } from "@/convex/_generated/api";

import { Button } from "./ui/button";

export function UpgradeButton() {
  const pay = useAction(api.stripe.pay);
  const router = useRouter();

  async function handleUpgradeClick() {
    const url = await pay();
    router.push(url);
  }

  return (
    <Button variant={"secondary"} onClick={handleUpgradeClick}>
      Upgrade
    </Button>
  );
}
