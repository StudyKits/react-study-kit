import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { z } from "zod";

import { TopicName } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const validateData = <T>(data: unknown, schema: z.Schema<T>) => {
  const result = schema.safeParse(data);
  return result.success ? (data as T) : undefined;
};

export const topicRoutingMap: { [key: string]: TopicName } = {
  react: "React",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  typescript: "TypeScript",
};
