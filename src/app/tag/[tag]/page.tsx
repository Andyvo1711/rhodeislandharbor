import type { Metadata } from "next";
import { getAllArticles, getArticlesByTag, getAllTags } from "@/lib/articles";
import { paginate, parsePageParam, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/metadata";
import { tagSlugToLabel } from "@/lib/tags";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

interface TagPageProps {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string }>;
}

export function generateStaticParams() {
  const tags = new Set<string>();
  for (const article of getAllArticles()) {
    for (const tag of article.tags ?? []) tags.add(tag);
  }
  return Array.from(tags).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const label = tagSlugToLabel(tag);
  return buildPageMetadata({
    title: `Tagged: ${label}`,
    description: `Rhode Island Harbor articles tagged ${label}.`,
    path: `/tag/${tag}`,
  });
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const { tag } = await params;
  const { page: pageParam } = await searchParams;
  const label = tagSlugToLabel(tag);
  const knownTags = getAllTags();
  const articles = getArticlesByTag(tag);
  const page = parsePageParam(pageParam);
  const result = paginate(articles, page, DEFAULT_PAGE_SIZE);

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <HarborBreadcrumb items={[{ label: "TAGS" }, { label: label.toUpperCase() }]} />

        <div className="mb-8">
          <p className="label-caps text-xs text-brick mb-2">Tag</p>
          <h1 className="font-serif text-4xl text-ink mb-2">{label}</h1>
          <p className="text-ink-soft">
            {articles.length} {articles.length === 1 ? "report" : "reports"} tagged &ldquo;{label}
            &rdquo;.
          </p>
        </div>

        {!knownTags.includes(tag) || articles.length === 0 ? (
          <div className="border border-line bg-salt px-6 py-16 text-center">
            <p className="text-ink-soft">No reports are currently tagged &ldquo;{label}&rdquo;.</p>
          </div>
        ) : (
          <>
            <ArticleList articles={result.items} />
            <Pagination basePath={`/tag/${tag}`} currentPage={result.currentPage} totalPages={result.totalPages} />
          </>
        )}
      </div>
    </div>
  );
}
