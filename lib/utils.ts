import confetti from "canvas-confetti";
import { clsx, type ClassValue } from "clsx";
import { Metadata } from "next";
import { parse } from "rss-to-json";
import { twMerge } from "tailwind-merge";
import { z } from "zod";

import { challengesList } from "@/content/challenges/challengesList";
import { topics } from "@/content/topics/topics";
import { siteConfig } from "@/lib/config";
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
        challengesCount: challengesList.filter((challenge) =>
          challenge.tags.includes(topic.handle),
        ).length,
      },
    }),
    {} as Record<string, TopicMetadata>,
  );

  return metadata;
};

// magic ui
export function absoluteUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL || siteConfig.url}${path}`;
}

export function constructMetadata({
  title = siteConfig.name,
  description = siteConfig.description,
  image = absoluteUrl("/og"),
  ...props
}: {
  title?: string;
  description?: string;
  image?: string;
  [key: string]: Metadata[keyof Metadata];
}): Metadata {
  return {
    title: {
      template: "%s | " + siteConfig.name,
      default: siteConfig.name,
    },
    description: description || siteConfig.description,
    keywords: siteConfig.keywords,
    openGraph: {
      title,
      description,
      url: siteConfig.url,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
      locale: "en_US",
    },
    icons: "/favicon.ico",
    metadataBase: new URL(siteConfig.url),
    authors: [
      {
        name: siteConfig.name,
        url: siteConfig.url,
      },
    ],
    ...props,
  };
}

export function formatDate(date: string) {
  let currentDate = new Date().getTime();
  if (!date.includes("T")) {
    date = `${date}T00:00:00`;
  }
  let targetDate = new Date(date).getTime();
  let timeDifference = Math.abs(currentDate - targetDate);
  let daysAgo = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

  let fullDate = new Date(date).toLocaleString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (daysAgo < 1) {
    return "Today";
  } else if (daysAgo < 7) {
    return `${fullDate} (${daysAgo}d ago)`;
  } else if (daysAgo < 30) {
    const weeksAgo = Math.floor(daysAgo / 7);
    return `${fullDate} (${weeksAgo}w ago)`;
  } else if (daysAgo < 365) {
    const monthsAgo = Math.floor(daysAgo / 30);
    return `${fullDate} (${monthsAgo}mo ago)`;
  } else {
    const yearsAgo = Math.floor(daysAgo / 365);
    return `${fullDate} (${yearsAgo}y ago)`;
  }
}

export const sideCannons = () => {
  const end = Date.now() + 3 * 1000; // 3 seconds
  const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];

  const frame = () => {
    if (Date.now() > end) return;

    confetti({
      particleCount: 2,
      angle: 60,
      spread: 55,
      startVelocity: 60,
      origin: { x: 0, y: 0.5 },
      colors: colors,
    });
    confetti({
      particleCount: 2,
      angle: 120,
      spread: 55,
      startVelocity: 60,
      origin: { x: 1, y: 0.5 },
      colors: colors,
    });

    requestAnimationFrame(frame);
  };

  frame();
};
