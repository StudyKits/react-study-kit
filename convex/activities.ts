import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { getConvexUser } from "./util";

export const createActivity = mutation({
  args: {
    contentId: v.optional(v.string()),
    details: v.optional(v.string()),
    type: v.union(
      v.literal("daily-visit"),
      v.literal("deck-create"),
      v.literal("deck-delete"),
      v.literal("submission-create"),
    ),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    return ctx.db.insert("activities", {
      contentId: args.contentId,
      details: args.details,
      type: args.type,
      userId: user._id,
    });
  },
});

export const getActivities = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    return ctx.db
      .query("activities")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .filter((q) =>
        q.or(
          q.eq(q.field("type"), "daily-visit"),
          q.eq(q.field("type"), "deck-create"),
          q.eq(q.field("type"), "deck-delete"),
          q.eq(q.field("type"), "submission-create"),
        ),
      )
      .order("desc")
      .paginate(args.paginationOpts);
  },
});

export const getActivitiesByMonth = query({
  args: {
    month: v.number(),
    year: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);

    const startDate = new Date(args.year, args.month - 1, 1);
    const endDate = new Date(args.year, args.month, 1);

    return ctx.db
      .query("activities")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .filter((q) =>
        q.and(
          q.or(
            q.eq(q.field("type"), "daily-visit"),
            q.eq(q.field("type"), "deck-create"),
            q.eq(q.field("type"), "deck-delete"),
            q.eq(q.field("type"), "submission-create"),
          ),
          q.gte(q.field("_creationTime"), startDate.getTime()),
          q.lt(q.field("_creationTime"), endDate.getTime()),
        ),
      )
      .order("desc")
      .collect();
  },
});

export const getLastDailyVisit = query({
  handler: async (ctx) => {
    const user = await getConvexUser(ctx);
    return ctx.db
      .query("activities")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .order("desc")
      .filter((q) => q.eq(q.field("type"), "daily-visit"))
      .first();
  },
});

export const logDailyVisit = mutation({
  handler: async (ctx) => {
    const user = await getConvexUser(ctx);

    const lastDailyVisit = await getLastDailyVisit(ctx, {});

    if (!lastDailyVisit) {
      return;
    }

    return ctx.db.insert("activities", {
      details: `Visited on ${new Date().toISOString()}.`,
      type: "daily-visit",
      userId: user._id,
    });
  },
});

export const getActivityCountsByMonth = query({
  args: {
    startTimestamp: v.number(),
    endTimestamp: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);

    const activities = await ctx.db
      .query("activities")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .filter((q) =>
        q.and(
          q.gte(q.field("_creationTime"), args.startTimestamp),
          q.lt(q.field("_creationTime"), args.endTimestamp),
        ),
      )
      .collect();

    const monthlyCounts = new Map();

    activities.forEach((activity) => {
      const date = new Date(activity._creationTime);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      monthlyCounts.set(monthKey, (monthlyCounts.get(monthKey) || 0) + 1);
    });

    const result = Array.from(monthlyCounts.entries()).map(
      ([month, count]) => ({
        month,
        activities: count,
      }),
    );

    return result.sort((a, b) => a.month.localeCompare(b.month));
  },
});
