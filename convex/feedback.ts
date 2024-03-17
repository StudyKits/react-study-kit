import { v } from "convex/values";

import { mutation } from "./_generated/server";

export const sendFeedback = mutation({
  args: {
    message: v.string(),
    pathname: v.string(),
    user: v.optional(v.string()), // TODO: use `v.id("users")` once `users` table is populated
    userAgent: v.string(),
    windowDimensions: v.object({ height: v.number(), width: v.number() }),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert("feedback", { ...args });
  },
});
