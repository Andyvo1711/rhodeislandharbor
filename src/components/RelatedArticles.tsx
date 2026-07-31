import type { Article } from "@/types/article";
import { getRelatedArticles } from "@/lib/related";
import ArticleCard from "@/components/ArticleCard";

interface RelatedArticlesProps {
  article: Article;
}

export default function RelatedArticles({ article }: RelatedArticlesProps) {
  const related = getRelatedArticles(article, 3);

  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="border-t border-line pt-8 mt-10">
      <h2 id="related-heading" className="label-caps text-xs text-brick mb-6">
        Related Reports
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {related.map((item) => (
          <ArticleCard key={item.slug} article={item} />
        ))}
      </div>
    </section>
  );
}
