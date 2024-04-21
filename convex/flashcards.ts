import { ConvexError, v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { getConvexUser } from "./util";

export const createFlashcard = mutation({
  args: {
    answer: v.string(),
    deckId: v.id("decks"),
    level: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced"),
    ),
    question: v.string(),
    topic: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.answer.length < 2 || args.answer.length > 100) {
      throw new ConvexError("Invalid flashcard answer.");
    }

    if (args.question.length < 2 || args.question.length > 100) {
      throw new ConvexError("Invalid flashcard question.");
    }

    const user = await getConvexUser(ctx);
    const existingFlashcards = await ctx.db
      .query("flashcards")
      .withIndex("by_userId")
      .filter((q) =>
        q.and(
          q.eq(q.field("userId"), user._id),
          q.eq(q.field("deckId"), args.deckId),
        ),
      )
      .collect();

    if (existingFlashcards.length >= 200) {
      throw new ConvexError("Maximum limit of flashcards reached.");
    }

    return ctx.db.insert("flashcards", {
      answer: args.answer,
      deckId: args.deckId,
      level: args.level,
      question: args.question,
      topic: args.topic,
      userId: user._id,
    });
  },
});

export const deleteFlashcard = mutation({
  args: { id: v.id("flashcards") },
  handler: async (ctx, args) => {
    const flashcard = await ctx.db.get(args.id);
    const user = await getConvexUser(ctx);

    if (!flashcard) {
      throw new ConvexError("Flashcard not found.");
    }

    if (flashcard.userId !== user._id) {
      throw new ConvexError("Unauthorized.");
    }

    return ctx.db.delete(args.id);
  },
});

export const duplicateFlashcard = mutation({
  args: { id: v.id("flashcards"), deckId: v.id("decks") },
  handler: async (ctx, args) => {
    const originalFlashcard = await ctx.db.get(args.id);

    if (!originalFlashcard) {
      throw new ConvexError("Flashcard not found.");
    }

    const user = await getConvexUser(ctx);
    const existingFlashcards = await ctx.db
      .query("flashcards")
      .withIndex("by_userId")
      .filter((q) =>
        q.and(
          q.eq(q.field("userId"), user._id),
          q.eq(q.field("deckId"), args.deckId),
        ),
      )
      .collect();

    if (existingFlashcards.length >= 200) {
      throw new ConvexError("Maximum limit of flashcards reached.");
    }

    return ctx.db.insert("flashcards", {
      answer: originalFlashcard.answer,
      deckId: originalFlashcard.deckId,
      level: originalFlashcard.level,
      question: originalFlashcard.question,
      topic: originalFlashcard.topic,
      userId: user._id,
    });
  },
});

export const editFlashcard = mutation({
  args: {
    id: v.id("flashcards"),
    answer: v.string(),
    deckId: v.id("decks"),
    level: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced"),
    ),
    question: v.string(),
    topic: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.answer.length < 2 || args.answer.length > 100) {
      throw new ConvexError("Invalid flashcard answer.");
    }

    if (args.question.length < 2 || args.question.length > 100) {
      throw new ConvexError("Invalid flashcard question.");
    }

    const flashcard = await ctx.db.get(args.id);
    const user = await getConvexUser(ctx);

    if (!flashcard) {
      throw new ConvexError("Flashcard not found.");
    }

    if (flashcard.userId !== user._id) {
      throw new ConvexError("Unauthorized.");
    }

    return ctx.db.patch(args.id, {
      answer: args.answer,
      deckId: args.deckId,
      level: args.level,
      question: args.question,
      topic: args.topic,
    });
  },
});

export const getFlashcardsByDeck = query({
  args: { deckId: v.id("decks") },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    return ctx.db
      .query("flashcards")
      .withIndex("by_userId")
      .filter((q) =>
        q.and(
          q.eq(q.field("userId"), user._id),
          q.eq(q.field("deckId"), args.deckId),
        ),
      )
      .collect();
  },
});

export const moveFlashcardToDeck = mutation({
  args: { id: v.id("flashcards"), deckId: v.id("decks") },
  handler: async (ctx, args) => {
    return ctx.db.patch(args.id, {
      deckId: args.deckId,
    });
  },
});
