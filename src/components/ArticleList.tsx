import type { ArticleSummary } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface ArticleListProps {
  articles: ArticleSummary[];
  emptyMessage?: string;
  columns?: 2 | 3;
  showRegion?: boolean;
}

export default function ArticleList({
  articles,
  emptyMessage = "No reports are available in this section yet.",
  columns = 3,
  showRegion = false,
}: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <div className="border border-line bg-salt px-6 py-12 text-center">
        <p className="text-ink-soft">{emptyMessage}</p>
      </div>
    );
  }

  const gridClass =
    columns === 2
      ? "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10";

  return (
    <div className={gridClass}>
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} showRegion={showRegion} />
      ))}
    </div>
  );
}
