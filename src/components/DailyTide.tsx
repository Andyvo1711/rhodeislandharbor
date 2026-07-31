import Link from "next/link";
import { getRecentArticles } from "@/lib/articles";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";

function editionTimeForIndex(index: number): string {
  const startMinutes = 8 * 60 + 42;
  const minutes = Math.max(startMinutes - index * 17, 6 * 60);
  const hours = Math.floor(minutes / 60) % 24;
  const mins = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export default function DailyTide() {
  const articles = getRecentArticles(9);

  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="daily-tide-heading" className="bg-salt border-y border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-baseline justify-between mb-4">
          <h2 id="daily-tide-heading" className="font-serif text-2xl text-ink">
            The Daily Tide
          </h2>
          <span className="label-caps text-[11px] text-muted">Latest Reports</span>
        </div>
        <ul className="divide-y divide-line border-t border-b border-line">
          {articles.map((article, index) => (
            <li key={article.slug} className="flex items-center gap-3 sm:gap-5 py-2.5">
              <span className="font-mono text-xs text-muted w-12 shrink-0">
                {editionTimeForIndex(index)}
              </span>
              <span className="label-caps text-[11px] text-brick w-24 sm:w-32 shrink-0 truncate">
                {getCategoryName(article.category)}
              </span>
              <Link
                href={`/article/${article.slug}`}
                className="text-sm text-ink hover:text-harbor truncate flex-1 min-w-0"
              >
                {article.title}
              </Link>
              {article.location && (
                <span className="hidden sm:inline text-xs text-muted font-mono shrink-0">
                  {getLocationName(article.location)}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
