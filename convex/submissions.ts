import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { createActivity } from "./activities";
import { getConvexUser } from "./util";

// Create a new submission
export const createSubmission = mutation({
  args: {
    title: v.string(),
    files: v.any(),
    template: v.string(),
    topic: v.string(),
    challengeName: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    const { title, files, template, topic, challengeName } = args;
    const newSubmissionId = await ctx.db.insert("submissions", {
      title: title,
      files: files,
      template: template,
      topic: topic,
      challengeName: challengeName,
      userId: user._id,
    });
    await createActivity(ctx, {
      contentId: newSubmissionId,
      details: `Submitted ${title} for ${challengeName}.`,
      type: "submission-create",
    });
    return newSubmissionId;
  },
});

// Read all submissions
export const get = query({
  args: {},
  handler: async (ctx) => {
    const user = await getConvexUser(ctx);
    const submissions = await ctx.db
      .query("submissions")
      .filter((q) => q.eq(q.field("userId"), user._id))
      .collect();

    return submissions;
  },
});

// Delete submission
export const deleteSubmission = mutation({
  args: { id: v.id("submissions") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
