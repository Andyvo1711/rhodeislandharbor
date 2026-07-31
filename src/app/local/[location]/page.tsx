import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticlesByLocation, getArticlesByRegion } from "@/lib/articles";
import { LOCATIONS, REGIONS, getLocationBySlug, getRegionBySlug } from "@/lib/locations";
import { paginate, parsePageParam, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/metadata";
import ArticleList from "@/components/ArticleList";
import ArticleCard from "@/components/ArticleCard";
import Pagination from "@/components/Pagination";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

interface LocalPageProps {
  params: Promise<{ location: string }>;
  searchParams: Promise<{ page?: string }>;
}

export function generateStaticParams() {
  const locationSlugs = LOCATIONS.map((l) => ({ location: l.slug }));
  const regionSlugs = REGIONS.map((r) => ({ location: r.slug }));
  return [...locationSlugs, ...regionSlugs];
}

function resolvePlace(slug: string) {
  const location = getLocationBySlug(slug);
  if (location) return { name: location.name, kind: "location" as const };
  const region = getRegionBySlug(slug);
  if (region) return { name: region.name, kind: "region" as const };
  return null;
}

export async function generateMetadata({ params }: LocalPageProps): Promise<Metadata> {
  const { location } = await params;
  const place = resolvePlace(location);
  if (!place) {
    return buildPageMetadata({
      title: "Place Not Found",
      description: "This place could not be found.",
      path: `/local/${location}`,
    });
  }
  return buildPageMetadata({
    title: place.name,
    description: `Local reporting from ${place.name}, Rhode Island.`,
    path: `/local/${location}`,
  });
}

export default async function LocalPage({ params, searchParams }: LocalPageProps) {
  const { location } = await params;
  const { page: pageParam } = await searchParams;
  const place = resolvePlace(location);

  if (!place) notFound();

  const articles =
    place.kind === "location" ? getArticlesByLocation(location) : getArticlesByRegion(location);
  const page = parsePageParam(pageParam);
  const result = paginate(articles, page, DEFAULT_PAGE_SIZE);
  const [featured, ...rest] = result.items;

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <HarborBreadcrumb items={[{ label: "PLACES", href: "/archive" }, { label: place.name.toUpperCase() }]} />

        <div className="mb-8">
          <h1 className="font-serif text-4xl text-ink mb-2">{place.name}</h1>
          <p className="text-ink-soft">
            {place.kind === "region"
              ? `Local reporting from across the ${place.name} region.`
              : `Local reporting from ${place.name}, Rhode Island.`}
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="border border-line bg-salt px-6 py-16 text-center">
            <p className="text-ink-soft">
              No reports have been published for {place.name} yet. Check back soon.
            </p>
          </div>
        ) : (
          <>
            {featured && (
              <div className="mb-10 pb-10 border-b border-line">
                <ArticleCard article={featured} />
              </div>
            )}
            <ArticleList articles={rest} />
            <Pagination
              basePath={`/local/${location}`}
              currentPage={result.currentPage}
              totalPages={result.totalPages}
            />
          </>
        )}
      </div>
    </div>
  );
}
