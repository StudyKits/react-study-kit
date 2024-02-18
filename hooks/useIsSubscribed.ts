import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

export function useIsSubscribed() {
  const user = useQuery(api.users.getMyUser);
  return user && (user.endsOn ?? 0) > Date.now();
}
