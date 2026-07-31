const FALLBACK = "Date unavailable";

export function isValidDateString(value: unknown): value is string {
  if (typeof value !== "string" || value.trim() === "") return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
}

export function safeParseDate(value: unknown): Date | null {
  if (typeof value !== "string" || value.trim() === "") return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

export function formatDisplayDate(value: unknown): string {
  const parsed = safeParseDate(value);
  if (!parsed) return FALLBACK;
  return parsed.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatShortDate(value: unknown): string {
  const parsed = safeParseDate(value);
  if (!parsed) return FALLBACK;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatIsoDate(value: unknown): string | null {
  const parsed = safeParseDate(value);
  if (!parsed) return null;
  return parsed.toISOString();
}

export function compareDatesDescending(a: unknown, b: unknown): number {
  const dateA = safeParseDate(a);
  const dateB = safeParseDate(b);
  if (dateA && dateB) return dateB.getTime() - dateA.getTime();
  if (dateA && !dateB) return -1;
  if (!dateA && dateB) return 1;
  return 0;
}

export function getEditionDateLine(): string {
  const now = new Date();
  return now
    .toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    .toUpperCase();
}
