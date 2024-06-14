import { useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";

export function useIsSubscribed() {
  const user = useQuery(api.users.current);
  return user && (user.subscriptionEnd ?? 0) > Date.now();
}
