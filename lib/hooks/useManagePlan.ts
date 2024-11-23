import { useAction } from "convex/react";
import { useRouter } from "next/navigation";

import { api } from "@/convex/_generated/api";

export function useManagePlan() {
  const createBillingPortalSession = useAction(api.stripe.createPortalLink);
  const router = useRouter();

  const handleManagePlan = async () => {
    const url = await createBillingPortalSession();
    router.push(url);
  };

  return handleManagePlan;
}
