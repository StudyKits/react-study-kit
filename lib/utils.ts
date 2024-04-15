import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { z } from "zod";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const validateData = <T>(data: unknown, schema: z.Schema<T>) => {
  const result = schema.safeParse(data);
  return result.success ? (data as T) : undefined;
};
