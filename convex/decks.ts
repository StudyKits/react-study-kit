import { ConvexError, v } from "convex/values";

import { Doc } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";
import {
  deleteFlashcardsByDeckId,
  duplicateFlashcards,
  duplicateFlashcardsByDeckId,
} from "./flashcards";
import { getConvexUser } from "./util";

export const createDeck = mutation({
  args: { title: v.string() },
  handler: async (ctx, args) => {
    if (args.title.length < 2 || args.title.length > 100) {
      throw new ConvexError("Invalid deck title.");
    }

    const user = await getConvexUser(ctx);
    const deckHandle = args.title.trim().toLowerCase().replace(/\s/g, "-");
    const existingDecks = await ctx.db
      .query("decks")
      .withIndex("by_userId")
      .filter((q) => q.eq(q.field("userId"), user._id))
      .collect();

    if (existingDecks.length >= 50) {
      throw new ConvexError("Maximum limit of decks reached.");
    }

    const duplicateDeck = existingDecks.find(
      (deck) => deck.handle === deckHandle,
    );

    if (duplicateDeck) {
      throw new ConvexError("Deck already exists.");
    }

    const deckId = await ctx.db.insert("decks", {
      handle: deckHandle,
      shared: false,
      title: args.title.trim(),
      type: "custom",
      userId: user._id,
    });

    return deckId;
  },
});

export const deleteDeck = mutation({
  args: { id: v.id("decks") },
  handler: async (ctx, args) => {
    const deck = await ctx.db.get(args.id);
    const user = await getConvexUser(ctx);

    if (!deck) {
      throw new ConvexError("Deck not found.");
    }

    if (deck.userId !== user._id) {
      throw new ConvexError("Unauthorized.");
    }

    await deleteFlashcardsByDeckId(ctx, { deckId: args.id }); // Cascade delete flashcards

    return ctx.db.delete(args.id);
  },
});

const generateUniqueTitle = async (
  originalTitle: string,
  decks: Doc<"decks">[],
) => {
  const baseTitleRegex = /^(.*?)( - Copy(\s\(\d+\))?)?$/;
  const matchBase = originalTitle.match(baseTitleRegex);
  const baseTitle = matchBase ? matchBase[1] : originalTitle;
  const titlePattern = `${baseTitle} - Copy`;
  const titleRegex = new RegExp(
    `^${baseTitle.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")} - Copy( \\((\\d+)\\))?$`,
  );

  let maxCopyNumber = 0;
  let foundBaseCopy = false;

  for (const deck of decks) {
    const title = deck.title;

    if (title === titlePattern) {
      foundBaseCopy = true;
      continue;
    }

    const numberMatch = title.match(titleRegex);

    if (numberMatch && numberMatch[2]) {
      const number = parseInt(numberMatch[2], 10);

      if (number > maxCopyNumber) {
        maxCopyNumber = number;
      }
    }
  }

  if (maxCopyNumber > 0) {
    return `${titlePattern} (${maxCopyNumber + 1})`;
  }

  if (foundBaseCopy) {
    return `${titlePattern} (2)`;
  }

  return titlePattern;
};

export const duplicateDeck = mutation({
  args: { id: v.id("decks") },
  handler: async (ctx, args) => {
    const originalDeck = await ctx.db.get(args.id);

    if (!originalDeck) {
      throw new ConvexError("Deck not found.");
    }

    const user = await getConvexUser(ctx);
    const existingDecks = await ctx.db
      .query("decks")
      .withIndex("by_userId")
      .filter((q) => q.eq(q.field("userId"), user._id))
      .collect();

    if (existingDecks.length >= 50) {
      throw new ConvexError("Maximum limit of decks reached.");
    }

    const uniqueTitle = await generateUniqueTitle(
      originalDeck.title,
      existingDecks,
    );

    const duplicatedDeckId = await ctx.db.insert("decks", {
      handle: uniqueTitle.toLowerCase().replace(/\s/g, "-"),
      shared: originalDeck.shared,
      title: uniqueTitle,
      type: originalDeck.type,
      userId: user._id,
    });

    await duplicateFlashcardsByDeckId(ctx, {
      sourceDeckId: args.id,
      targetDeckId: duplicatedDeckId,
    });

    return duplicatedDeckId;
  },
});

export const duplicateStandardDeck = mutation({
  args: {
    cards: v.array(
      v.object({
        answer: v.string(),
        hint: v.optional(v.string()),
        question: v.string(),
        topic: v.string(),
      }),
    ),
    title: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);

    const existingDecks = await ctx.db
      .query("decks")
      .withIndex("by_userId")
      .filter((q) => q.eq(q.field("userId"), user._id))
      .collect();

    if (existingDecks.length >= 50) {
      throw new ConvexError("Maximum limit of 50 decks reached.");
    }

    const originalDeck = existingDecks.find(
      (deck) => deck.title === args.title,
    );

    const uniqueTitle = originalDeck
      ? await generateUniqueTitle(originalDeck.title, existingDecks)
      : args.title;

    const duplicatedDeckId = await ctx.db.insert("decks", {
      handle: uniqueTitle.toLowerCase().replace(/\s/g, "-"),
      shared: false,
      title: uniqueTitle,
      type: "custom",
      userId: user._id,
    });

    await duplicateFlashcards(ctx, {
      cards: args.cards.map((card) => ({ ...card, userId: user._id })),
      targetDeckId: duplicatedDeckId,
    });

    return duplicatedDeckId;
  },
});

export const getDeck = query({
  args: { id: v.id("decks") },
  handler: async (ctx, args) => {
    const deck = await ctx.db.get(args.id);
    const user = await getConvexUser(ctx);

    if (!deck) {
      throw new ConvexError("Deck not found.");
    }

    if (deck.userId !== user._id) {
      throw new ConvexError("Unauthorized");
    }

    return deck;
  },
});

export const getDecks = query({
  args: {},
  handler: async (ctx) => {
    try {
      const user = await getConvexUser(ctx);
      return ctx.db
        .query("decks")
        .withIndex("by_userId")
        .filter((q) => q.eq(q.field("userId"), user._id))
        .collect();
    } catch {
      return [];
    }
  },
});

export const renameDeck = mutation({
  args: { id: v.id("decks"), title: v.string() },
  handler: async (ctx, args) => {
    if (args.title.length < 2 || args.title.length > 100) {
      throw new ConvexError("Invalid deck title.");
    }

    const deck = await ctx.db.get(args.id);
    const user = await getConvexUser(ctx);
    const newDeckHandle = args.title.trim().toLowerCase().replace(/\s/g, "-");

    if (!deck) {
      throw new ConvexError("Deck not found.");
    }

    if (deck.userId !== user._id) {
      throw new ConvexError("Unauthorized.");
    }

    const duplicateDeck = await ctx.db
      .query("decks")
      .withIndex("by_userId")
      .filter((q) =>
        q.and(
          q.eq(q.field("userId"), user._id),
          q.eq(q.field("handle"), newDeckHandle),
        ),
      )
      .unique();

    if (duplicateDeck) {
      throw new ConvexError("Deck already exists.");
    }

    return ctx.db.patch(args.id, {
      handle: newDeckHandle,
      title: args.title.trim(),
    });
  },
});
