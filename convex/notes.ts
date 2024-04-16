import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { getUserId } from "./util";

// Create a new note
export const createNote = mutation({
  args: { text: v.string(), questionId: v.string() },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    if (userId === undefined) {
      return null;
    }
    const newNoteId = await ctx.db.insert("notes", {
      userId: userId,
      text: args.text,
      questionId: args.questionId,
    });
    return newNoteId;
  },
});

// Get all notes for a user
export const get = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getUserId(ctx);
    if (userId === undefined) {
      return null;
    }
    const notes = await ctx.db
      .query("notes")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .collect();

    return notes;
  },
});

// Update note
export const updateNote = mutation({
  args: { id: v.id("notes"), text: v.string() },
  handler: async (ctx, args) => {
    const { id, text } = args;
    await ctx.db.patch(id, { text: text });
  },
});
