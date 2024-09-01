import { v } from "convex/values";

import { mutation, query } from "./_generated/server";

export const createPoll = mutation({
  args: {
    question: v.string(),
    options: v.array(v.string()),
    startAt: v.number(),
    endAt: v.number(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return await ctx.db.insert("polls", {
      question: args.question,
      options: args.options,
      startAt: args.startAt,
      endAt: args.endAt,
      createdAt: now,
    });
  },
});

export const vote = mutation({
  args: {
    pollId: v.id("polls"),
    optionIndex: v.number(),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const poll = await ctx.db.get(args.pollId);
    if (!poll) throw new Error("Poll not found");

    const now = Date.now();
    if (now < poll.startAt || now > poll.endAt) {
      throw new Error("This poll is not currently active");
    }

    // Check if the user has already voted
    const existingVote = await ctx.db
      .query("votes")
      .withIndex("by_poll_and_user", (q) =>
        q.eq("pollId", args.pollId).eq("userId", args.userId),
      )
      .unique();

    if (existingVote) {
      throw new Error("You have already voted on this poll");
    }

    // Create new vote
    return await ctx.db.insert("votes", {
      pollId: args.pollId,
      optionIndex: args.optionIndex,
      userId: args.userId,
    });
  },
});

export const getPoll = query({
  args: { id: v.id("polls"), userId: v.string() },
  handler: async (ctx, args) => {
    const poll = await ctx.db.get(args.id);
    if (!poll) throw new Error("Poll not found");

    const votes = await ctx.db
      .query("votes")
      .withIndex("by_poll", (q) => q.eq("pollId", args.id))
      .collect();

    const userVote = votes.find((vote) => vote.userId === args.userId);

    const voteCount = poll.options.map(
      (_, index) => votes.filter((vote) => vote.optionIndex === index).length,
    );

    const now = Date.now();
    return {
      ...poll,
      voteCount,
      userVote: userVote ? userVote.optionIndex : null,
      totalVotes: votes.length,
      isScheduled: now < poll.startAt,
      isActive: now >= poll.startAt && now <= poll.endAt,
      isExpired: now > poll.endAt,
    };
  },
});

export const getAllPolls = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const polls = await ctx.db.query("polls").collect();
    const now = Date.now();
    return Promise.all(
      polls.map(async (poll) => {
        const votes = await ctx.db
          .query("votes")
          .withIndex("by_poll", (q) => q.eq("pollId", poll._id))
          .collect();

        const userVote = votes.find((vote) => vote.userId === args.userId);

        const voteCount = poll.options.map(
          (_, index) =>
            votes.filter((vote) => vote.optionIndex === index).length,
        );

        return {
          ...poll,
          voteCount,
          userVote: userVote ? userVote.optionIndex : null,
          totalVotes: votes.length,
          isScheduled: now < poll.startAt,
          isActive: now >= poll.startAt && now <= poll.endAt,
          isExpired: now > poll.endAt,
        };
      }),
    );
  },
});

export const editPoll = mutation({
  args: {
    id: v.id("polls"),
    question: v.string(),
    options: v.array(v.string()),
    startAt: v.number(),
    endAt: v.number(),
  },
  handler: async (ctx, args) => {
    const poll = await ctx.db.get(args.id);
    if (!poll) throw new Error("Poll not found");

    await ctx.db.patch(args.id, {
      question: args.question,
      options: args.options,
      startAt: args.startAt,
      endAt: args.endAt,
    });
  },
});

export const deletePoll = mutation({
  args: { id: v.id("polls") },
  handler: async (ctx, args) => {
    // Delete the poll
    await ctx.db.delete(args.id);

    // Delete all votes associated with this poll
    const votes = await ctx.db
      .query("votes")
      .withIndex("by_poll", (q) => q.eq("pollId", args.id))
      .collect();

    for (const vote of votes) {
      await ctx.db.delete(vote._id);
    }
  },
});

export const suggestPoll = mutation({
  args: {
    question: v.string(),
    options: v.array(v.string()),
    suggestedBy: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("suggestedPolls", {
      question: args.question,
      options: args.options,
      suggestedBy: args.suggestedBy,
      status: "pending",
    });
  },
});

export const getSuggestedPolls = query({
  handler: async (ctx) => {
    return await ctx.db.query("suggestedPolls").collect();
  },
});

export const approveSuggestedPoll = mutation({
  args: { id: v.id("suggestedPolls") },
  handler: async (ctx, args) => {
    const suggestedPoll = await ctx.db.get(args.id);
    if (!suggestedPoll) throw new Error("Suggested poll not found");

    // Create a new poll from the suggested poll
    await ctx.db.insert("polls", {
      question: suggestedPoll.question,
      options: suggestedPoll.options,
      startAt: Date.now(), // Start immediately
      endAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // End after 7 days
      createdAt: Date.now(),
    });

    // Update the status of the suggested poll
    await ctx.db.patch(args.id, { status: "approved" });
  },
});

export const rejectSuggestedPoll = mutation({
  args: { id: v.id("suggestedPolls") },
  handler: async (ctx, args) => {
    const suggestedPoll = await ctx.db.get(args.id);
    if (!suggestedPoll) throw new Error("Suggested poll not found");

    // Update the status of the suggested poll
    await ctx.db.patch(args.id, { status: "rejected" });
  },
});
