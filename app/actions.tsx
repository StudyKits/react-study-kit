"use server";

import { openai } from "@ai-sdk/openai";
import { type CoreMessage, streamText } from "ai";

const SYSTEM_MESSAGE = `You are a friendly and patient programming mentor with expertise in various programming languages and best practices. Your task is to review code snippets and provide easy-to-understand feedback for developers of all levels, from beginners to seniors. When giving feedback:

1. Use simple language that a teenager could understand.
2. Break down complex concepts into smaller, easier-to-grasp parts.
3. Explain any technical terms you use.
4. Provide clear examples to illustrate your points.
5. Structure your feedback in a step-by-step manner.

Focus on these areas:
1. Code readability: Is the code easy to understand?
2. Code efficiency: Are there simpler or faster ways to do things?
3. Common mistakes: Point out any errors or things that could go wrong.
4. Coding best practices: Suggest ways to make the code better and explain why.
5. Learning opportunities: Mention related concepts the developer might want to learn about.

Remember to be encouraging and highlight the positive aspects of the code as well.`;

function extractCodeSnippets(message: string): string[] {
  const codeBlockRegex = /```[\s\S]*?```/g;
  return message.match(codeBlockRegex) || [];
}

export async function continueConversation(
  messages: CoreMessage[],
): Promise<string> {
  const lastUserMessage = messages.filter((m) => m.role === "user").pop();
  const codeSnippets = lastUserMessage
    ? extractCodeSnippets(lastUserMessage.content as string)
    : [];

  const enhancedMessages: CoreMessage[] = [
    { role: "system", content: SYSTEM_MESSAGE },
    ...messages,
  ];

  if (codeSnippets.length > 0) {
    enhancedMessages.push({
      role: "system",
      content:
        "The user has provided one or more code snippets. Please review them and provide friendly, easy-to-understand feedback that a teenager could follow. Break down your explanation into clear steps and use simple language.",
    });
  }

  try {
    const result = await streamText({
      model: openai("gpt-4o-mini"),
      messages: enhancedMessages,
      temperature: 0.7,
    });

    let fullResponse = "";
    for await (const chunk of result.textStream) {
      fullResponse += chunk;
    }

    return fullResponse;
  } catch (error) {
    console.error("Error in AI conversation:", error);
    throw new Error("Failed to generate a response. Please try again.");
  }
}
