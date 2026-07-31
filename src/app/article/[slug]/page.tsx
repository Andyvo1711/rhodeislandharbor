import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import { formatDisplayDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import { getLocationName, getRegionName } from "@/lib/locations";
import { getSectionLabel } from "@/lib/sections";
import {
  buildPageMetadata,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  SITE_URL,
} from "@/lib/metadata";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";
import ShareButtons from "@/components/ShareButtons";
import RelatedArticles from "@/components/RelatedArticles";
import Newsletter from "@/components/Newsletter";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Report Not Found",
      description: "This report could not be found.",
      path: `/article/${slug}`,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/article/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.date,
    keywords: article.tags,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const allArticles = getAllArticles();
  const currentIndex = allArticles.findIndex((a) => a.slug === article.slug);
  const previousArticle = allArticles[currentIndex + 1];
  const nextArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : undefined;

  const sectionLabel = getSectionLabel(article.category);
  const jsonLd = buildArticleJsonLd(article);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Rhode Island", path: "/category/rhode-island" },
    { name: sectionLabel, path: `/category/${article.category}` },
    { name: article.title, path: `/article/${article.slug}` },
  ]);

  return (
    <article className="bg-paper">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-8">
        <HarborBreadcrumb
          items={
            sectionLabel === "Rhode Island"
              ? [{ label: "Rhode Island", href: "/category/rhode-island" }]
              : [
                  { label: "Rhode Island", href: "/category/rhode-island" },
                  { label: sectionLabel.toUpperCase() },
                ]
          }
        />

        <p className="label-caps text-xs text-brick mb-3">
          {getCategoryName(article.category)}
          {article.location ? ` • ${getLocationName(article.location)}` : ""}
          {article.region ? ` • ${getRegionName(article.region)}` : ""}
        </p>

        <h1 className="font-serif text-3xl sm:text-4xl leading-tight text-ink mb-4">
          {article.title}
        </h1>

        <p className="text-lg text-ink-soft leading-relaxed mb-5">{article.excerpt}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4 mb-8">
          <p className="font-mono text-xs text-muted">
            By {article.author}
            {article.authorRole ? `, ${article.authorRole}` : ""} &middot;{" "}
            {formatDisplayDate(article.date)} &middot; {article.readingTime}
          </p>
          <ShareButtons url={`${SITE_URL}/article/${article.slug}`} title={article.title} />
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 mb-8">
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-sea-glass">
          <Image
            src={safeImage(article.image)}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="prose prose-lg max-w-none reading-column">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
        </div>

        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-line">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tag/${tag}`}
                className="label-caps text-[11px] text-ink-soft border border-line px-3 py-1 hover:border-brick hover:text-brick"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-line">
          {previousArticle && (
            <Link
              href={`/article/${previousArticle.slug}`}
              className="border border-line p-4 hover:border-brick"
            >
              <p className="label-caps text-[11px] text-muted mb-1">Previous Article</p>
              <p className="font-serif text-base text-ink">{previousArticle.title}</p>
            </Link>
          )}
          {nextArticle && (
            <Link
              href={`/article/${nextArticle.slug}`}
              className="border border-line p-4 hover:border-brick text-right sm:text-left"
            >
              <p className="label-caps text-[11px] text-muted mb-1">Next Article</p>
              <p className="font-serif text-base text-ink">{nextArticle.title}</p>
            </Link>
          )}
        </div>

        <RelatedArticles article={article} />
      </div>

      <div className="mt-12">
        <Newsletter />
      </div>
    </article>
  );
}
