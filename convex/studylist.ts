import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { getConvexUser } from "./util";

export const createStudylist = mutation({
  args: { studylistName: v.string() },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    const newstudylistId = await ctx.db.insert("studylist", {
      userId: user._id,
      studylistName: args.studylistName,
    });
    return newstudylistId;
  },
});

export const getStudylists = query(async (ctx) => {
  const studylists = await ctx.db.query("studylist").collect();
  return studylists;
});

export const getUsersStudylists = query(async (ctx) => {
  const user = await getConvexUser(ctx);
  const studylists = await ctx.db
    .query("studylist")
    .filter((q) => q.eq(q.field("userId"), user._id))
    .collect();

  return studylists.length === 0 ? [] : studylists;
});

export const deleteStudylist = mutation({
  args: { id: v.id("studylist") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const editStudylist = mutation({
  args: { id: v.id("studylist"), studylistName: v.string() },
  handler: async (ctx, args) => {
    const { id, studylistName } = args;

    await ctx.db.patch(id, { studylistName: studylistName });
  },
});

export const addToStudylist = mutation({
  args: {
    studylistId: v.id("studylist"),
    challengeHandle: v.string(),
  },
  handler: async (ctx, args) => {
    const studylist = await ctx.db.get(args.studylistId);

    if (!studylist) {
      console.error("No studylist found.");
      return;
    }

    await ctx.db.patch(args.studylistId, {
      studylistChallenges: [
        ...(studylist.studylistChallenges ?? []),
        `${args.challengeHandle}`,
      ],
    });
  },
});

export const removeFromStudylist = mutation({
  args: {
    studylistId: v.id("studylist"),
    challengeHandle: v.string(),
  },
  handler: async (ctx, args) => {
    const studylist = await ctx.db.get(args.studylistId);

    if (!studylist) {
      console.error("No studylist found.");
      return;
    }

    const updatedChallenges = (studylist.studylistChallenges ?? []).filter(
      (id: string) => id !== args.challengeHandle,
    );

    await ctx.db.patch(args.studylistId, {
      studylistChallenges: updatedChallenges,
    });
  },
});
