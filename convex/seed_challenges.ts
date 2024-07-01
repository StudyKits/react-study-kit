import challenges from "@/seed-data/challenges";
import { MutationCtx, internalMutation } from "./_generated/server";
import { createChallenge } from "./challenges";

export default internalMutation({
  handler: async (ctx: MutationCtx) => {
    for (const challenge of challenges) {
      await createChallenge(ctx, challenge);
    }
  },
});
