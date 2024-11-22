import { UserJSON } from "@clerk/backend";
import { v, type Validator } from "convex/values";

import {
  internalMutation,
  mutation,
  query,
  type QueryCtx,
} from "./_generated/server";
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
    userId: v.string(),
    priceId: v.string(),
    subscriptionEnd: v.number(),
    subscriptionId: v.string(),
    stripeCustomerId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getFullUser(ctx, args.userId);

    if (!user) {
      throw new Error("no user found with that user id");
    }

    await ctx.db.patch(user._id, {
      subscriptionId: args.subscriptionId,
      subscriptionEnd: args.subscriptionEnd,
      stripeCustomerId: args.stripeCustomerId,
      priceId: args.priceId,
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
      throw new Error(
        `no user found with subscription id ${args.subscriptionId} ending on ${args.subscriptionEnd} - convex users updateSubscriptionBySubId`,
      );
    }

    await ctx.db.patch(user._id, {
      subscriptionEnd: args.subscriptionEnd,
    });
  },
});

// Per Clerk Docs: https://docs.convex.dev/auth/database-auth

export const current = query({
  args: {},
  handler: async (ctx) => {
    return await getCurrentUser(ctx);
  },
});

export const upsertFromClerk = internalMutation({
  args: { data: v.any() as Validator<UserJSON> }, // no runtime validation, trust Clerk
  async handler(ctx, { data }) {
    const userAttributes = {
      firstName: `${data.first_name}`,
      lastName: `${data.last_name}`,
      email: `${data.email_addresses[0].email_address}`,
      externalId: data.id,
    };

    const user = await userByExternalId(ctx, data.id);
    if (user === null) {
      await ctx.db.insert("users", userAttributes);
    } else {
      await ctx.db.patch(user._id, userAttributes);
    }
  },
});

export const deleteFromClerk = internalMutation({
  args: { clerkUserId: v.string() },
  async handler(ctx, { clerkUserId }) {
    const user = await userByExternalId(ctx, clerkUserId);

    if (user !== null) {
      await ctx.db.delete(user._id);
    } else {
      console.warn(
        `Can't delete user, there is none for Clerk user ID: ${clerkUserId}`,
      );
    }
  },
});

export async function getCurrentUserOrThrow(ctx: QueryCtx) {
  const userRecord = await getCurrentUser(ctx);
  if (!userRecord) throw new Error("Can't get current user");
  return userRecord;
}

export async function getCurrentUser(ctx: QueryCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (identity === null) {
    return null;
  }
  return await userByExternalId(ctx, identity.subject);
}

async function userByExternalId(ctx: QueryCtx, externalId: string) {
  return await ctx.db
    .query("users")
    .withIndex("by_externalId", (q) => q.eq("externalId", externalId))
    .unique();
}
