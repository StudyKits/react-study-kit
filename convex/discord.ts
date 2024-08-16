import { internalAction } from "./_generated/server";
import { feedbackSchema } from "./feedback";
import { cleanObject } from "@/lib/utils";
import { v } from "convex/values";

type FieldMessageType = "normal" | "code" | "codeBlock";

const formatFieldMessage = (
  message: string | undefined,
  type: FieldMessageType = "normal",
) => {
  switch (type) {
    case "code":
      return `\`${message ?? "_"}\``;
    case "codeBlock":
      return `\`\`\`${message ?? "_"}\`\`\``;
    default:
    case "normal":
      return message ?? "_";
  }
};

export const sendFeedbackToChannel = internalAction({
  args: {
    ...feedbackSchema,
    userEmail: v.optional(v.string()),
    userProfileImage: v.optional(v.string()),
    userProfileUrl: v.optional(v.string()),
    userId: v.optional(v.id("users")),
  },
  handler: async (_ctx, args) => {
    const embeddedMessage = {
      title: "Feedback",
      description: args.message ? `>>> ${args.message}` : "_",
      author: args.userEmail
        ? cleanObject({
            name: args.userEmail,
            icon_url: args.userProfileImage,
            url: args.userProfileUrl,
          })
        : undefined,
      color: 1483594, // Hex color converted to decimal
      timestamp: new Date(),
      fields: [
        {
          name: "Path",
          value: formatFieldMessage(args.pathname, "code"),
        },
        {
          name: "Topic",
          value: formatFieldMessage(args.topicHandle),
          inline: true,
        },
        {
          name: "Challenge",
          value: formatFieldMessage(args.challengeHandle),
          inline: true,
        },
        {
          name: "Resource",
          value: formatFieldMessage(args.resourceHandle),
          inline: true,
        },
        {
          name: "User ID",
          value: formatFieldMessage(args.userId),
        },
        {
          name: "User Agent",
          value: formatFieldMessage(args.userAgent),
        },
        {
          name: "Window Dimensions",
          value: formatFieldMessage(
            JSON.stringify(args.windowDimensions),
            "code",
          ),
        },
      ],
    };

    const discordFeedbackWebhook = process.env.DISCORD_FEEDBACK_WEBHOOK;

    if (discordFeedbackWebhook) {
      await fetch(discordFeedbackWebhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ embeds: [cleanObject(embeddedMessage)] }),
      });
    }
  },
});
