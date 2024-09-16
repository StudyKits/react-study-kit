import { v } from "convex/values";

import { internal } from "./_generated/api";
import { mutation, query } from "./_generated/server";
import { getConvexUser, getUser } from "./util";

export const feedbackSchema = {
  challengeHandle: v.optional(v.string()),
  message: v.string(),
  pathname: v.string(),
  resourceHandle: v.optional(v.string()),
  topicHandle: v.optional(v.string()),
  userAgent: v.string(),
  userId: v.optional(v.string()),
  windowDimensions: v.object({ height: v.number(), width: v.number() }),
  status: v.optional(v.string()),
  date: v.string(),
  githubIssue: v.optional(v.string()),
  note: v.optional(v.string()),
  userEmail: v.optional(v.string()),
};

export const sendFeedback = mutation({
  args: { ...feedbackSchema },
  handler: async (ctx, args) => {
    try {
      let user;

      try {
        user = await (async () => getConvexUser(ctx))();
      } catch (error) {
        user = undefined;
      }

      const feedbackData = {
        ...args,
        date: new Date().toISOString(),
      };

      const feedbackId = user
        ? await ctx.db.insert("feedback", {
            ...args,
            userId: user._id,
          })
        : await ctx.db.insert("feedback", {
            ...args,
            userId: undefined,
          });

      if (feedbackId) {
        const clerkUser = await getUser(ctx);
        await ctx.scheduler.runAfter(
          0,
          internal.discord.sendFeedbackToChannel,
          {
            ...args,
            userEmail: clerkUser?.email,
            userProfileImage: clerkUser?.pictureUrl,
            userProfileUrl: clerkUser?.profileUrl,
            userId: user?._id,
          },
        );
      }

      return feedbackId;
    } catch (error) {
      console.error(error);
    }
  },
});

export const getFeedback = query({
  handler: async (ctx) => {
    return ctx.db.query("feedback").collect();
  },
});

export const updateStatus = mutation({
  args: { id: v.id("feedback"), status: v.string() },
  handler: async (ctx, args) => {
    const { id, status } = args;

    await ctx.db.patch(id, { status: status });
  },
});
