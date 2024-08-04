import { ConvexError, v } from "convex/values";

import { topics } from "@/content/topics/topics";
import { TopicMetadata } from "@/lib/types";

import { mutation, query } from "./_generated/server";

export const createChallenge = mutation({
  args: {
    description: v.string(),
    difficulty: v.union(
      v.literal("easy"),
      v.literal("medium"),
      v.literal("hard"),
    ),
    handle: v.string(),
    title: v.string(),
    topic: v.union(
      v.literal("css"),
      v.literal("html"),
      v.literal("javascript"),
      v.literal("react"),
      v.literal("typescript"),
    ),
    tags: v.array(v.string()),
    lastUpdated: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.description.length < 2 || args.description.length > 1000) {
      throw new ConvexError("Invalid challenge description.");
    }

    if (args.handle.length < 2 || args.handle.length > 100) {
      throw new ConvexError("Invalid challenge handle.");
    }

    if (args.title.length < 2 || args.title.length > 100) {
      throw new ConvexError("Invalid challenge title.");
    }

    if (args.topic.length < 2 || args.topic.length > 100) {
      throw new ConvexError("Invalid challenge title.");
    }

    const challenge = await getChallengeByHandleAndTopic(ctx, {
      handle: args.handle,
      topic: args.topic,
    }).catch(() => undefined);

    if (challenge) {
      throw new ConvexError("Challenge already exists.`");
    }

    return ctx.db.insert("challenges", { ...args });
  },
});

export const deleteChallenge = mutation({
  args: { id: v.id("challenges") },
  handler: async (ctx, args) => {
    const challenge = await ctx.db.get(args.id);

    if (!challenge) {
      throw new ConvexError("Challenge not found.");
    }

    return ctx.db.delete(args.id);
  },
});

export const editChallenge = mutation({
  args: {
    id: v.id("challenges"),
    description: v.optional(v.string()),
    difficulty: v.optional(
      v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    ),
    handle: v.optional(v.string()),
    title: v.optional(v.string()),
    topic: v.union(
      v.literal("css"),
      v.literal("html"),
      v.literal("javascript"),
      v.literal("react"),
      v.literal("typescript"),
    ),
  },
  handler: async (ctx, { id, ...args }) => {
    if (
      args.description &&
      (args.description.length < 2 || args.description.length > 1000)
    ) {
      throw new ConvexError("Invalid challenge description.");
    }

    if (args.handle && (args.handle.length < 2 || args.handle.length > 100)) {
      throw new ConvexError("Invalid challenge handle.");
    }

    if (args.title && (args.title.length < 2 || args.title.length > 100)) {
      throw new ConvexError("Invalid challenge title.");
    }

    if (args.topic && (args.topic.length < 2 || args.topic.length > 100)) {
      throw new ConvexError("Invalid challenge title.");
    }

    return ctx.db.patch(id, { ...args });
  },
});

export const getChallenge = query({
  args: { id: v.id("challenges") },
  handler: async (ctx, args) => {
    const challenge = await ctx.db.get(args.id);

    if (!challenge) {
      throw new ConvexError("Challenge not found.");
    }

    return challenge;
  },
});

export const getChallengeByHandleAndTopic = query({
  args: { handle: v.string(), topic: v.string() },
  handler: async (ctx, args) => {
    const challenge = await ctx.db
      .query("challenges")
      .filter((q) =>
        q.and(
          q.eq(q.field("handle"), args.handle),
          q.eq(q.field("topic"), args.topic),
        ),
      )
      .first();

    if (!challenge) {
      throw new ConvexError("Challenge not found.");
    }

    return challenge;
  },
});

export const getChallenges = query({
  handler: async (ctx) => {
    return ctx.db.query("challenges").collect();
  },
});

export const getChallengesByTopic = query({
  args: { topic: v.string() },
  handler: async (ctx, args) => {
    return ctx.db
      .query("challenges")
      .filter((q) => q.eq(q.field("topic"), args.topic))
      .collect();
  },
});

export const getTopicsMetadata = query({
  handler: async (ctx) => {
    const challenges = await ctx.db.query("challenges").collect();
    const metadata = topics.reduce(
      (acc, topic) => ({
        ...acc,
        [topic.handle]: {
          challengesCount: challenges.filter(
            (challenge) => challenge.topic === topic.handle,
          ).length,
        },
      }),
      {} as Record<string, TopicMetadata>,
    );
    return metadata;
  },
});
