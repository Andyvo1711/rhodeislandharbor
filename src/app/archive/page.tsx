import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import { paginate, parsePageParam, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/metadata";
import { CATEGORIES } from "@/lib/categories";
import { LOCATIONS, REGIONS } from "@/lib/locations";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

interface ArchivePageProps {
  searchParams: Promise<{ page?: string }>;
}

export const metadata: Metadata = buildPageMetadata({
  title: "Harbor Archive",
  description: "Every report from every corner of the Ocean State, in one complete archive.",
  path: "/archive",
});

export default async function ArchivePage({ searchParams }: ArchivePageProps) {
  const { page: pageParam } = await searchParams;
  const articles = getAllArticles();
  const page = parsePageParam(pageParam);
  const result = paginate(articles, page, DEFAULT_PAGE_SIZE);

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <HarborBreadcrumb items={[{ label: "HARBOR ARCHIVE" }]} />

        <div className="mb-8">
          <h1 className="font-serif text-4xl text-ink mb-2">Harbor Archive</h1>
          <p className="text-ink-soft">
            Every report from every corner of the Ocean State &mdash; {articles.length} total
            reports and counting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-3">
            <ArticleList articles={result.items} showRegion />
            <Pagination basePath="/archive" currentPage={result.currentPage} totalPages={result.totalPages} />
          </div>

          <aside className="space-y-8">
            <div>
              <p className="label-caps text-xs text-brick mb-3">Browse by Section</p>
              <ul className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/category/${cat.slug}`} className="text-sm text-ink-soft hover:text-brick">
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-caps text-xs text-brick mb-3">Browse by Region</p>
              <ul className="space-y-2">
                {REGIONS.map((region) => (
                  <li key={region.slug}>
                    <Link href={`/local/${region.slug}`} className="text-sm text-ink-soft hover:text-brick">
                      {region.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-caps text-xs text-brick mb-3">Browse by Place</p>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                {LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link href={`/local/${loc.slug}`} className="text-sm text-ink-soft hover:text-brick">
                      {loc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
