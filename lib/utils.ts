import { clsx, type ClassValue } from "clsx";
import { parse } from "rss-to-json";
import { twMerge } from "tailwind-merge";
import { z } from "zod";

import { challengesList } from "@/content/challenges/challengesList";
import { topics } from "@/content/topics/topics";
import { TopicMetadata } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const debounce = (
  func: (...props: any) => any,
  delay: number,
  options?: { leading: boolean },
) => {
  let timerId: NodeJS.Timeout;

  return (...args: any) => {
    if (!timerId && options?.leading) {
      func(...args);
    }

    clearTimeout(timerId);
    timerId = setTimeout(() => func(...args), delay);
  };
};

export const validateData = <T>(data: unknown, schema: z.Schema<T>) => {
  const result = schema.safeParse(data);
  return result.success ? (data as T) : undefined;
};

export const topicRoutingMap: { [key: string]: string } = {
  react: "react",
  html: "html",
  css: "css",
  javascript: "javascript",
  typescript: "typescript",
};

export const topicFormattedNameMap: { [key: string]: string } = {
  react: "React",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  typescript: "TypeScript",
};

export const copyCodeToClipboard = (code: string) => {
  navigator.clipboard.writeText(code);
};

export const formattedSubmissionDateTime = (date: Date) =>
  date.toLocaleString("en-US", {
    weekday: "long", // "Monday" to "Sunday"
    year: "numeric", // "2023"
    month: "long", // "January" to "December"
    day: "numeric", // 1 to 31
    hour: "numeric", // 12-hour format, could use '2-digit'
    minute: "2-digit", // 00 to 59, always 2 digits
    hour12: true, // Use 12-hour time format with AM/PM
  });

export const getTitleByHandle = (handle: string) => {
  const challenge = challengesList.find(
    (challenge) => challenge.handle === handle,
  );
  return challenge ? challenge.title : "Handle not found";
};

export const cleanObject = <T extends object>(obj: T) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined),
  ) as Partial<{ [K in keyof T]-?: Exclude<T[K], undefined> }>;
};

export const isEmptyObject = (obj: any): boolean => {
  return obj && Object.keys(obj).length === 0 && obj.constructor === Object;
};

export function getAdminIds(): string[] {
  const adminIdsString = process.env.ADMIN_IDS;
  if (!adminIdsString) {
    console.warn("ADMIN_IDS environment variable is not set");
    return [];
  }
  return adminIdsString.split(",");
}

export async function fetchRSS(url: string) {
  try {
    const feed = await parse(url);
    return feed.items.map((item: any) => ({
      title: item.title,
      description: item.description,
      publishedAt: item.published,
      url: item.link,
      source: { name: feed.title },
      tags: item.category || [],
    }));
  } catch (error) {
    console.error("Error fetching RSS feed:", error);
    return [];
  }
}

export const getTopicsMetadata = () => {
  const metadata = topics.reduce(
    (acc, topic) => ({
      ...acc,
      [topic.handle]: {
        challengesCount: challengesList.filter(
          (challenge) => challenge.topic === topic.handle,
        ).length,
      },
    }),
    {} as Record<string, TopicMetadata>,
  );

  return metadata;
};
