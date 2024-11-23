import { useEffect, useState } from "react";

import { useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";

export function useIsSubscribed() {
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const user = useQuery(api.users.getUser);

  useEffect(() => {
    if (user === undefined) return;

    setIsSubscribed((user?.subscriptionEnd ?? 0) > Date.now());
    setIsLoading(false);
  }, [user]);

  return { isSubscribed, isLoading };
}
