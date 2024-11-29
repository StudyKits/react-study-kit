import { v } from "convex/values";

import { cleanObject } from "@/lib/utils";

import { Id } from "./_generated/dataModel";
import { internalAction } from "./_generated/server";
import { feedbackSchema } from "./feedback";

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

const getDeviceInfo = (userAgent: string) => {
  let deviceType = "Desktop";
  let deviceModel = undefined;

  if (/Mobi|Android/i.test(userAgent)) {
    deviceType = "Mobile";
  } else if (/Tablet|iPad/i.test(userAgent)) {
    deviceType = "Tablet";
  }

  if (/iPhone/i.test(userAgent)) {
    deviceModel = "iPhone";
  } else if (/iPad/i.test(userAgent)) {
    deviceModel = "iPad";
  } else if (/Samsung|Galaxy/i.test(userAgent)) {
    deviceModel = "Samsung Galaxy";
  }

  return { deviceType, deviceModel };
};

const generateGithubIssueLink = ({
  email,
  message,
}: {
  email?: string;
  message: string;
}) => {
  let feedbackMessage = message.trim();
  let feedbackSnippet = feedbackMessage.substring(0, 40).trim();

  if (feedbackMessage.length > feedbackSnippet.length) {
    feedbackSnippet += "...";
  }

  if (email) {
    feedbackMessage = `${encodeURIComponent(`Email: ${email}`)}\n\n${feedbackMessage}`;
  }

  const issueTitle = `Feedback - ${feedbackSnippet}`;
  let linkPrefix = `[link](https://github.com/StudyKits/react-study-kit/issues/new?title=${encodeURIComponent(issueTitle)}&labels=feedback&projects=StudyKits/1&body=`;
  let linkSuffix = `)`;
  let maxBodyLength = 1024 - (linkPrefix.length + linkSuffix.length);
  let encodedFeedback = encodeURIComponent(feedbackMessage);

  // Truncating message to ensure that the url stays within 1024 characters
  if (encodedFeedback.length > maxBodyLength) {
    let safeCutOff = maxBodyLength - 3;

    if (encodedFeedback.lastIndexOf("%", safeCutOff) > safeCutOff - 3) {
      safeCutOff = encodedFeedback.lastIndexOf("%", safeCutOff);
    }

    encodedFeedback = encodedFeedback.substring(0, safeCutOff) + "...";
  }

  const githubIssueLink = linkPrefix + encodedFeedback + linkSuffix;
  return githubIssueLink;
};

const createFeedbackEmbed = (args: {
  userEmail?: string;
  userFirstName?: string;
  userLastName?: string;
  userProfileImage?: string;
  userProfileUrl?: string;
  userId?: Id<"users">;
  userAgent?: string;
  windowDimensions?: { width: number; height: number };
  pathname?: string;
  challengeHandle?: string;
  message?: string;
}) => {
  const { deviceType, deviceModel } = args.userAgent
    ? getDeviceInfo(args.userAgent)
    : { deviceType: undefined, deviceModel: undefined };

  const userName =
    args.userFirstName && args.userLastName
      ? `${args.userFirstName} ${args.userLastName}`
      : args.userEmail
        ? args.userEmail
        : "Anonymous User";

  return {
    title: `New Feedback on ${args.challengeHandle ?? "Unknown Challenge"}`,
    description: args.message
      ? `>>> ${args.message}\n\n`
      : "_No message provided_\n\n",
    color: 0x16a34a,
    timestamp: new Date().toISOString(),
    fields: [
      {
        name: "🎯 Challenge",
        value: formatFieldMessage(args.challengeHandle ?? "None"),
        inline: true,
      },
      {
        name: "📍 Path",
        value: formatFieldMessage(args.pathname, "code"),
        inline: true,
      },
      {
        name: "👤 User Details",
        value: [
          `**Name**: ${userName}`,
          `**Email**: ${formatFieldMessage(args.userEmail ?? "Not provided")}`,
          `**ID**: ${formatFieldMessage(args.userId)}`,
          `**Device**: ${formatFieldMessage(
            args.userAgent
              ? `${deviceType}${deviceModel ? ` (${deviceModel})` : ""}`
              : deviceType,
          )}`,
          `**Window**: ${formatFieldMessage(
            JSON.stringify(args.windowDimensions),
            "code",
          )}`,
        ].join("\n"),
      },
      {
        name: "🌐 User Agent",
        value: formatFieldMessage(args.userAgent),
      },
      {
        name: "📝 Create Issue",
        value: generateGithubIssueLink({
          email: args.userEmail,
          message: args.message ?? "",
        }),
      },
    ],
  };
};

export const sendFeedbackToChannel = internalAction({
  args: {
    ...feedbackSchema,
    userEmail: v.optional(v.string()),
    userFirstName: v.optional(v.string()),
    userLastName: v.optional(v.string()),
    userProfileImage: v.optional(v.string()),
    userProfileUrl: v.optional(v.string()),
    userId: v.optional(v.id("users")),
    userAgent: v.optional(v.string()),
    windowDimensions: v.optional(
      v.object({
        width: v.number(),
        height: v.number(),
      }),
    ),
    pathname: v.optional(v.string()),
    challengeHandle: v.optional(v.string()),
    message: v.optional(v.string()),
  },
  handler: async (_ctx, args) => {
    const discordFeedbackWebhook = process.env.DISCORD_FEEDBACK_WEBHOOK;
    if (!discordFeedbackWebhook) return;

    try {
      const response = await fetch(discordFeedbackWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [cleanObject(createFeedbackEmbed(args))],
        }),
      });

      if (!response.ok) throw response;
    } catch (error) {
      console.error("Failed to send feedback to Discord:", error);
    }
  },
});
