import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines Tailwind CSS class names cleanly using clsx and tailwind-merge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generates a unique alphanumeric ID (e.g., node_3f8a9d1)
 */
export function generateId(prefix: string = "node"): string {
  const randomPart = Math.random().toString(36).substring(2, 9);
  return `${prefix}_${randomPart}`;
}

/**
 * Deep clones an object using structuredClone or JSON serialization fallback
 */
export function deepClone<T>(obj: T): T {
  if (typeof structuredClone !== "undefined") {
    return structuredClone(obj);
  }
  return JSON.parse(JSON.stringify(obj));
}
