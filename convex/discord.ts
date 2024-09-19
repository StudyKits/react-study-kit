import { v } from "convex/values";

import { cleanObject } from "@/lib/utils";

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

export const sendFeedbackToChannel = internalAction({
  args: {
    ...feedbackSchema,
    userEmail: v.optional(v.string()),
    userProfileImage: v.optional(v.string()),
    userProfileUrl: v.optional(v.string()),
    userId: v.optional(v.id("users")),
  },
  handler: async (_ctx, args) => {
    const { deviceType, deviceModel } = args.userAgent
      ? getDeviceInfo(args.userAgent)
      : { deviceType: undefined, deviceModel: undefined };
    const feedbackEmbed = {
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
          name: "Device Type",
          value: formatFieldMessage(
            args.userAgent
              ? `${deviceType}${deviceModel ? ` (${deviceModel})` : ""}`
              : deviceType,
          ),
        },
        {
          name: "Window Dimensions",
          value: formatFieldMessage(
            JSON.stringify(args.windowDimensions),
            "code",
          ),
        },
        {
          name: "Create Issue",
          value: generateGithubIssueLink({
            email: args.userEmail,
            message: args.message,
          }),
        },
      ],
    };

    const discordFeedbackWebhook = process.env.DISCORD_FEEDBACK_WEBHOOK;

    if (discordFeedbackWebhook) {
      try {
        const response = await fetch(discordFeedbackWebhook, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            embeds: [cleanObject(feedbackEmbed)],
          }),
        });

        if (!response.ok) {
          throw response;
        }
      } catch (error) {
        console.error(error);
      }
    }
  },
});
