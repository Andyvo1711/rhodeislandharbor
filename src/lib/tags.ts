export function normalizeTag(value: unknown): string | null {
  if (typeof value !== "string" || value.trim() === "") return null;
  return value.trim().toLowerCase().replace(/\s+/g, "-");
}

export function normalizeTags(values: unknown): string[] {
  if (!Array.isArray(values)) return [];
  const result: string[] = [];
  for (const v of values) {
    const normalized = normalizeTag(v);
    if (normalized && !result.includes(normalized)) result.push(normalized);
  }
  return result;
}

export function tagSlugToLabel(slug: string): string {
  return slug
    .split("-")
    .map((part) => (part.length > 0 ? part[0].toUpperCase() + part.slice(1) : part))
    .join(" ");
}
