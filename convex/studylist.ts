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
    challengeId: v.string(),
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
        `${args.challengeId}`,
      ],
    });
  },
});

export const removeFromStudylist = mutation({
  args: {
    studylistId: v.id("studylist"),
    challengeId: v.string(),
  },
  handler: async (ctx, args) => {
    const studylist = await ctx.db.get(args.studylistId);

    if (!studylist) {
      console.error("No studylist found.");
      return;
    }

    // 현재 studylistChallenges 배열에서 challengeId를 제거합니다.
    const updatedChallenges = (studylist.studylistChallenges ?? []).filter(
      (id: string) => id !== args.challengeId,
    );

    // 변경된 studylistChallenges 배열로 업데이트합니다.
    await ctx.db.patch(args.studylistId, {
      studylistChallenges: updatedChallenges,
    });
  },
});
