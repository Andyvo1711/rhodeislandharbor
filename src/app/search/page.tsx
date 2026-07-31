import type { Metadata } from "next";
import { searchArticles } from "@/lib/search";
import { paginate, parsePageParam, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/metadata";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";
import { Search as SearchIcon } from "lucide-react";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  return buildPageMetadata({
    title: query ? `Search: ${query}` : "Search",
    description: "Search Rhode Island Harbor's complete archive of statewide reporting.",
    path: query ? `/search?q=${encodeURIComponent(query)}` : "/search",
  });
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page: pageParam } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const results = query ? searchArticles(query) : [];
  const page = parsePageParam(pageParam);
  const result = paginate(results, page, DEFAULT_PAGE_SIZE);

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
        <HarborBreadcrumb items={[{ label: "SEARCH" }]} />

        <h1 className="font-serif text-4xl text-ink mb-6">Search</h1>

        <form
          role="search"
          method="get"
          action="/search"
          className="flex items-center gap-3 border-b-2 border-navy pb-3 mb-8"
        >
          <SearchIcon size={20} className="text-ink-soft" aria-hidden="true" />
          <label htmlFor="search-query" className="sr-only">
            Search articles
          </label>
          <input
            id="search-query"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search articles, places, topics..."
            className="w-full bg-transparent font-serif text-xl text-ink placeholder:text-ink-soft focus:outline-none"
          />
          <button type="submit" className="label-caps text-xs bg-brick text-white px-4 py-2 shrink-0">
            Search
          </button>
        </form>

        {query ? (
          <>
            <p className="text-ink-soft mb-8">
              {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{query}
              &rdquo;
            </p>
            {results.length === 0 ? (
              <div className="border border-line bg-salt px-6 py-16 text-center">
                <p className="text-ink-soft">
                  No reports matched your search. Try a different keyword, place, or topic.
                </p>
              </div>
            ) : (
              <>
                <ArticleList articles={result.items} columns={2} showRegion />
                <Pagination
                  basePath="/search"
                  currentPage={result.currentPage}
                  totalPages={result.totalPages}
                  searchParams={{ q: query }}
                />
              </>
            )}
          </>
        ) : (
          <p className="text-ink-soft">
            Enter a keyword, place name, or topic to search the complete Rhode Island Harbor
            archive.
          </p>
        )}
      </div>
    </div>
  );
}
