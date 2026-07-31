import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticlesByCategory } from "@/lib/articles";
import { getCategoryBySlug, CATEGORIES } from "@/lib/categories";
import { paginate, parsePageParam, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/metadata";
import ArticleCard from "@/components/ArticleCard";
import Pagination from "@/components/Pagination";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

const DARK_CATEGORIES = new Set(["culture"]);
const PORTRAIT_CATEGORIES = new Set(["beauty-wellness"]);
const MINIMAL_IMAGE_CATEGORIES = new Set(["politics", "opinion"]);

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const def = getCategoryBySlug(category);
  if (!def) {
    return buildPageMetadata({
      title: "Section Not Found",
      description: "This section could not be found.",
      path: `/category/${category}`,
    });
  }
  return buildPageMetadata({
    title: def.name,
    description: def.subtitle,
    path: `/category/${def.slug}`,
  });
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category } = await params;
  const { page: pageParam } = await searchParams;
  const def = getCategoryBySlug(category);

  if (!def) notFound();

  const articles = getArticlesByCategory(def.slug);
  const page = parsePageParam(pageParam);
  const result = paginate(articles, page, DEFAULT_PAGE_SIZE);

  const isDark = DARK_CATEGORIES.has(def.slug);
  const isPortrait = PORTRAIT_CATEGORIES.has(def.slug);
  const isMinimalImage = MINIMAL_IMAGE_CATEGORIES.has(def.slug);
  const [featured, ...rest] = result.items;

  return (
    <div className={isDark ? "bg-navy text-salt" : "bg-paper"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <HarborBreadcrumb items={[{ label: def.name.toUpperCase() }]} />

        <div className="mb-8">
          <h1 className={`font-serif text-4xl mb-2 ${isDark ? "text-white" : "text-ink"}`}>
            {def.name}
          </h1>
          <p className={isDark ? "text-sea-glass" : "text-ink-soft"}>{def.subtitle}</p>
        </div>

        {articles.length === 0 ? (
          <div className="border border-line bg-salt px-6 py-16 text-center">
            <p className="text-ink-soft">
              No reports have been published in this section yet. Check back soon.
            </p>
          </div>
        ) : (
          <>
            {featured && (
              <div className="mb-10 pb-10 border-b border-line/40">
                <ArticleCard
                  article={featured}
                  variant={isPortrait ? "portrait" : "landscape"}
                  showImage={!isMinimalImage}
                />
              </div>
            )}
            <div
              className={
                isMinimalImage
                  ? "divide-y divide-line border-t border-line"
                  : `grid grid-cols-1 sm:grid-cols-2 ${
                      isPortrait ? "lg:grid-cols-4" : "lg:grid-cols-3"
                    } gap-x-8 gap-y-10`
              }
            >
              {isMinimalImage
                ? rest.map((article) => (
                    <div key={article.slug} className="py-4">
                      <ArticleCard article={article} showImage={false} />
                    </div>
                  ))
                : rest.map((article) => (
                    <ArticleCard
                      key={article.slug}
                      article={article}
                      variant={isPortrait ? "portrait" : "landscape"}
                    />
                  ))}
            </div>

            <Pagination
              basePath={`/category/${def.slug}`}
              currentPage={result.currentPage}
              totalPages={result.totalPages}
            />
          </>
        )}
      </div>
    </div>
  );
}
