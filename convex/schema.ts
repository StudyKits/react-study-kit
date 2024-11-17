import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  notes: defineTable({
    userId: v.id("users"),
    challengeName: v.string(),
    text: v.string(),
  }).index("by_userId", ["userId"]),
  challenges: defineTable({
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
  }),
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
    challengeHandle: v.optional(v.string()),
    message: v.string(),
    pathname: v.string(),
    resourceHandle: v.optional(v.string()),
    topicHandle: v.optional(v.string()),
    userAgent: v.string(),
    userId: v.optional(v.string()),
    windowDimensions: v.object({ height: v.number(), width: v.number() }),
    status: v.optional(v.string()),
    date: v.string(),
    githubIssue: v.optional(v.string()),
    note: v.optional(v.string()),
    userEmail: v.optional(v.string()),
  }),
  flashcards: defineTable({
    answer: v.string(),
    deckId: v.id("decks"),
    hint: v.optional(v.string()),
    question: v.string(),
    topic: v.string(),
    userId: v.id("users"),
  })
    .index("by_userId", ["userId"])
    .index("by_deckId", ["deckId"]),
  users: defineTable({
    completedChallenges: v.optional(v.any()), // TODO: update this with record validator once added
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    subscriptionEnd: v.optional(v.number()),
    subscriptionId: v.optional(v.string()),
    // this the Clerk ID, stored in the subject JWT field
    externalId: v.string(),
  })
    .index("by_subscriptionId", ["subscriptionId"])
    .index("by_externalId", ["externalId"]),
  submissions: defineTable({
    title: v.string(),
    files: v.any(),
    template: v.string(),
    topic: v.string(),
    challengeName: v.string(),
    userId: v.id("users"),
  }).index("by_userId", ["userId"]),
  activities: defineTable({
    contentId: v.optional(v.string()),
    details: v.optional(v.string()),
    type: v.union(
      v.literal("daily-visit"),
      v.literal("deck-create"),
      v.literal("deck-delete"),
      v.literal("submission-create"),
    ),
    userId: v.id("users"),
  }).index("by_userId", ["userId"]),
  polls: defineTable({
    question: v.string(),
    options: v.array(v.string()),
    startAt: v.number(),
    endAt: v.number(),
    createdAt: v.number(),
  })
    .index("by_startAt", ["startAt"])
    .index("by_endAt", ["endAt"]),
  votes: defineTable({
    pollId: v.id("polls"),
    optionIndex: v.number(),
    userId: v.string(),
  })
    .index("by_poll", ["pollId"])
    .index("by_poll_and_user", ["pollId", "userId"]),
  suggestedPolls: defineTable({
    question: v.string(),
    options: v.array(v.string()),
    suggestedBy: v.string(),
    status: v.string(), // "pending", "approved", "rejected"
  }),
  studylist: defineTable({
    studylistName: v.string(),
    userId: v.string(),
    studylistChallenges: v.optional(v.any()),
  }),
});
