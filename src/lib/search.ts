import type { Article } from "@/types/article";
import { getAllArticles } from "@/lib/articles";

function normalizeQuery(query: unknown): string {
  if (typeof query !== "string") return "";
  return query.trim().toLowerCase().slice(0, 200);
}

export function searchArticles(query: unknown): Article[] {
  const normalized = normalizeQuery(query);
  if (!normalized) return [];

  const terms = normalized.split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return getAllArticles().filter((article) => {
    const haystack = [
      article.title,
      article.excerpt,
      article.category,
      article.location ?? "",
      article.region ?? "",
      (article.tags ?? []).join(" "),
      article.content,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}
