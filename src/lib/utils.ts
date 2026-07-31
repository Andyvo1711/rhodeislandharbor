export function safeString(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}

export function safeArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

export function safeBoolean(value: unknown): boolean {
  return value === true;
}

export interface WhatItMeans {
  whatHappened: string;
  whoIsAffected: string;
  whatHappensNext: string;
}

export function parseWhatItMeans(content: unknown): WhatItMeans | null {
  if (typeof content !== "string") return null;
  const whatHappened = content.match(/\*\*What happened:\*\*\s*(.+)/);
  const whoIsAffected = content.match(/\*\*Who is affected:\*\*\s*(.+)/);
  const whatHappensNext = content.match(/\*\*What happens next:\*\*\s*(.+)/);
  if (!whatHappened || !whoIsAffected || !whatHappensNext) return null;
  return {
    whatHappened: whatHappened[1].trim(),
    whoIsAffected: whoIsAffected[1].trim(),
    whatHappensNext: whatHappensNext[1].trim(),
  };
}

export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
