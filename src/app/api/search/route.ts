import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { searchArticles } from "@/lib/search";
import { paginate, parsePageParam, DEFAULT_PAGE_SIZE } from "@/lib/pagination";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const page = parsePageParam(searchParams.get("page") ?? undefined);

  const results = searchArticles(query);
  const paginated = paginate(results, page, DEFAULT_PAGE_SIZE);

  return NextResponse.json({
    query,
    currentPage: paginated.currentPage,
    totalPages: paginated.totalPages,
    totalItems: paginated.totalItems,
    results: paginated.items.map((article) => ({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      category: article.category,
      location: article.location ?? null,
      region: article.region ?? null,
      date: article.date,
      readingTime: article.readingTime,
      image: article.image ?? null,
    })),
  });
}
