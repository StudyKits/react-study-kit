import { challengesSeedData } from "@/seed-data/challenges";

import { type MutationCtx, internalMutation } from "./_generated/server";
import { createChallenge } from "./challenges";

export default internalMutation({
  handler: async (ctx: MutationCtx) => {
    for (const challenge of challengesSeedData) {
      await createChallenge(
        ctx,
        challenge as {
          description: string;
          difficulty: "easy" | "medium" | "hard";
          handle: string;
          title: string;
          topic: "css" | "html" | "javascript" | "react" | "typescript";
          tags: [];
          lastUpdated: string;
        },
      );
    }
  },
});
