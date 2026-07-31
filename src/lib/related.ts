import type { Article } from "@/types/article";
import { getAllArticles } from "@/lib/articles";
import { compareDatesDescending } from "@/lib/dates";

export function getRelatedArticles(current: Article, limit = 3): Article[] {
  const candidates = getAllArticles().filter((a) => a.slug !== current.slug);

  const scored = candidates.map((article) => {
    let score = 0;
    if (article.category === current.category) score += 4;
    if (current.location && article.location === current.location) score += 3;
    if (current.region && article.region === current.region) score += 2;
    const sharedTags = (article.tags ?? []).filter((t) =>
      (current.tags ?? []).includes(t)
    );
    score += sharedTags.length * 2;
    return { article, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return compareDatesDescending(a.article.date, b.article.date);
    })
    .slice(0, limit)
    .map((s) => s.article);
}
