import { ConvexError, v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { getConvexUser } from "./util";

export const createFlashcard = mutation({
  args: {
    answer: v.string(),
    deckId: v.id("decks"),
    hint: v.optional(v.string()),
    question: v.string(),
    topic: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.answer.length < 2 || args.answer.length > 1000) {
      throw new ConvexError("Invalid flashcard answer.");
    }

    if (args.hint && args.hint.length > 1000) {
      throw new ConvexError("Invalid flashcard hint.");
    }

    if (args.question.length < 2 || args.question.length > 500) {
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
      ...args,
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

export const deleteFlashcardsByDeckId = mutation({
  args: { deckId: v.id("decks") },
  handler: async (ctx, args) => {
    const deckFlashcards = await getFlashcardsByDeck(ctx, {
      deckId: args.deckId,
    });

    return Promise.all(
      deckFlashcards.map((flashcard) => ctx.db.delete(flashcard._id)),
    );
  },
});

export const duplicateFlashcard = mutation({
  args: { id: v.id("flashcards"), deckId: v.id("decks") },
  handler: async (ctx, args) => {
    const originalFlashcardData = await ctx.db.get(args.id);

    if (!originalFlashcardData) {
      throw new ConvexError("Flashcard not found.");
    }

    const { _id, _creationTime, ...originalFlashcard } = originalFlashcardData;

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
      ...originalFlashcard,
      userId: user._id,
    });
  },
});

export const duplicateFlashcards = mutation({
  args: {
    cards: v.array(
      v.object({
        answer: v.string(),
        hint: v.optional(v.string()),
        question: v.string(),
        topic: v.string(),
        userId: v.id("users"),
      }),
    ),
    targetDeckId: v.id("decks"),
  },
  handler: async (ctx, args) => {
    return Promise.all(
      args.cards.map((flashcard) =>
        ctx.db.insert("flashcards", {
          ...flashcard,
          deckId: args.targetDeckId,
        }),
      ),
    );
  },
});

export const duplicateFlashcardsByDeckId = mutation({
  args: { sourceDeckId: v.id("decks"), targetDeckId: v.id("decks") },
  handler: async (ctx, args) => {
    const deckFlashcards = await getFlashcardsByDeck(ctx, {
      deckId: args.sourceDeckId,
    });

    return Promise.all(
      deckFlashcards.map(({ _id, _creationTime, ...flashcard }) =>
        ctx.db.insert("flashcards", {
          ...flashcard,
          deckId: args.targetDeckId,
        }),
      ),
    );
  },
});

export const editFlashcard = mutation({
  args: {
    id: v.id("flashcards"),
    answer: v.optional(v.string()),
    deckId: v.optional(v.id("decks")),
    hint: v.optional(v.string()),
    question: v.optional(v.string()),
    topic: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...args }) => {
    if (args.answer && (args.answer.length < 2 || args.answer.length > 1000)) {
      throw new ConvexError("Invalid flashcard answer.");
    }

    if (args.hint && args.hint.length > 1000) {
      throw new ConvexError("Invalid flashcard hint.");
    }

    if (
      args.question &&
      (args.question.length < 2 || args.question.length > 500)
    ) {
      throw new ConvexError("Invalid flashcard question.");
    }

    const flashcard = await ctx.db.get(id);
    const user = await getConvexUser(ctx);

    if (!flashcard) {
      throw new ConvexError("Flashcard not found.");
    }

    if (flashcard.userId !== user._id) {
      throw new ConvexError("Unauthorized.");
    }

    return ctx.db.patch(id, {
      ...args,
    });
  },
});

export const getFlashcard = query({
  args: { id: v.id("flashcards") },
  handler: async (ctx, args) => {
    const flashcard = await ctx.db.get(args.id);
    const user = await getConvexUser(ctx);

    if (!flashcard) {
      throw new ConvexError("Flashcard not found.");
    }

    if (flashcard.userId !== user._id) {
      throw new ConvexError("Unauthorized");
    }

    return flashcard;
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
