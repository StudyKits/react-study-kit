import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  decks: defineTable({
    handle: v.string(),
    shared: v.boolean(),
    title: v.string(),
    type: v.union(
      v.literal("standard"),
      v.literal("custom"),
      v.literal("community"),
    ),
    userId: v.id("users"),
  })
    .index("by_userId", ["userId"])
    .searchIndex("title_search", { searchField: "title" }),
  feedback: defineTable({
    message: v.string(),
    pathname: v.string(),
    userId: v.optional(v.id("users")),
    userAgent: v.string(),
    windowDimensions: v.object({ height: v.number(), width: v.number() }),
  }),
  flashcards: defineTable({
    answer: v.string(),
    deckId: v.id("decks"),
    level: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced"),
    ),
    question: v.string(),
    topic: v.string(),
    userId: v.id("users"),
  })
    .index("by_userId", ["userId"])
    .index("by_deckId", ["deckId"])
    .searchIndex("title_search", { searchField: "question" }),
  tasks: defineTable({
    isCompleted: v.boolean(),
    text: v.string(),
  }),
  users: defineTable({
    firstName: v.string(),
    lastName: v.string(),
    userId: v.string(),
    email: v.string(),
    subscriptionId: v.optional(v.string()),
    subscriptionEnd: v.optional(v.number()),
  })
    .index("by_userId", ["userId"])
    .index("by_subscriptionId", ["subscriptionId"]),
});
