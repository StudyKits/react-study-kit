import { v } from "convex/values";

import { mutation } from "./_generated/server";
import { getConvexUser } from "./util";

export const sendFeedback = mutation({
  args: {
    message: v.string(),
    pathname: v.string(),
    userId: v.optional(v.string()),
    userAgent: v.string(),
    windowDimensions: v.object({ height: v.number(), width: v.number() }),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    return ctx.db.insert("feedback", { ...args, userId: user._id });
  },
});
