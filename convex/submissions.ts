import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { createActivity } from "./activities";
import { getConvexUser } from "./util";

// Create a new submission
export const createSubmission = mutation({
  args: {
    title: v.string(),
    code: v.string(),
    topic: v.string(),
    questionName: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await getConvexUser(ctx);
    const { title, code, topic, questionName } = args;
    const newSubmissionId = await ctx.db.insert("submissions", {
      title: title,
      code: code,
      topic: topic,
      questionName: questionName,
      userId: user._id,
    });
    await createActivity(ctx, {
      contentId: newSubmissionId,
      details: `Submitted ${title} for ${questionName}.`,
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
