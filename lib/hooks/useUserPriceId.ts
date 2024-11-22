import { useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";

export function useUserPriceId() {
  const user = useQuery(api.users.getUser);

  return user && user.priceId;
}
