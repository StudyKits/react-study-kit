import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  feedback: defineTable({
    message: v.string(),
    pathname: v.string(),
    userId: v.optional(v.id("users")),
    userAgent: v.string(),
    windowDimensions: v.object({ height: v.number(), width: v.number() }),
  }),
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
