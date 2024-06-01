import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { getConvexUser } from "./util";

// Create a new note
export const createNote = mutation({
  args: { text: v.string(), challengeName: v.string() },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    const newNoteId = await ctx.db.insert("notes", {
      userId: user._id,
      text: args.text,
      challengeName: args.challengeName,
    });
    return newNoteId;
  },
});

// Get all notes for a user
export const get = query({
  args: {},
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    const notes = await ctx.db
      .query("notes")
      .withIndex("by_userId")
      .filter((q) => q.eq(q.field("userId"), user._id))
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
