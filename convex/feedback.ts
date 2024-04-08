import { v } from "convex/values";

import { mutation } from "./_generated/server";

export const sendFeedback = mutation({
  args: {
    message: v.string(),
    pathname: v.string(),
    userId: v.optional(v.string()),
    userAgent: v.string(),
    windowDimensions: v.object({ height: v.number(), width: v.number() }),
  },
  handler: async (ctx, args) => {
    const { userId: userIdArgs } = args;
    const user = userIdArgs
      ? await ctx.db
          .query("users")
          .withIndex("by_userId", (q) => q.eq("userId", userIdArgs))
          .first()
      : undefined;
    return ctx.db.insert("feedback", { ...args, userId: user?._id });
  },
});
