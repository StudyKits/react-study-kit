import { ConvexError, v } from "convex/values";

import type { MutationCtx, QueryCtx } from "./_generated/server";
import { internalMutation, mutation, query } from "./_generated/server";
import { getConvexUser, getFullUser, getUserId } from "./util";

export const getUser = query({
  args: {},
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    if (!userId) {
      return undefined;
    }

    return getFullUser(ctx, userId);
  },
});

export const isUserSubscribed = async (ctx: QueryCtx | MutationCtx) => {
  const userId = await getUserId(ctx);

  if (!userId) {
    return false;
  }

  const userToCheck = await getFullUser(ctx, userId);

  return (userToCheck?.subscriptionEnd ?? 0) > Date.now();
};

export const createUser = internalMutation({
  args: {
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("users", {
      firstName: args.firstName,
      lastName: args.lastName,
      email: args.email,
      userId: args.userId,
    });
  },
});

export const addCompletedChallenge = mutation({
  args: {
    challengeHandle: v.string(),
    challengeTopic: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    await ctx.db.patch(user._id, {
      completedChallenges: {
        ...((user.completedChallenges ?? {}) as Record<string, boolean>),
        [`${args.challengeTopic}/${args.challengeHandle}`]: true,
      },
    });
  },
});

export const removeCompletedChallenge = mutation({
  args: {
    challengeHandle: v.string(),
    challengeTopic: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    delete user.completedChallenges[
      `${args.challengeTopic}/${args.challengeHandle}`
    ];
    await ctx.db.patch(user._id, {
      completedChallenges: user.completedChallenges,
    });
  },
});

export const updateSubscription = internalMutation({
  args: {
    subscriptionId: v.string(),
    userId: v.string(),
    subscriptionEnd: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    await ctx.db.patch(user._id, {
      subscriptionId: args.subscriptionId,
      subscriptionEnd: args.subscriptionEnd,
    });
  },
});

export const updateSubscriptionBySubId = internalMutation({
  args: { subscriptionId: v.string(), subscriptionEnd: v.number() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_subscriptionId", (q) =>
        q.eq("subscriptionId", args.subscriptionId),
      )
      .first();

    if (!user) {
      throw new Error("no user found with that user id");
    }

    await ctx.db.patch(user._id, {
      subscriptionEnd: args.subscriptionEnd,
    });
  },
});
