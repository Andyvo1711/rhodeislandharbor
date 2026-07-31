import Link from "next/link";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
  searchParams?: Record<string, string | undefined>;
}

function buildHref(
  basePath: string,
  page: number,
  searchParams?: Record<string, string | undefined>
): string {
  const params = new URLSearchParams();
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value && key !== "page") params.set(key, value);
    }
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export default function Pagination({
  basePath,
  currentPage,
  totalPages,
  searchParams,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  const windowSize = 2;
  for (
    let p = Math.max(1, currentPage - windowSize);
    p <= Math.min(totalPages, currentPage + windowSize);
    p++
  ) {
    pages.push(p);
  }

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between border-t border-line pt-6 mt-10">
      <Link
        href={buildHref(basePath, currentPage - 1, searchParams)}
        aria-disabled={currentPage <= 1}
        className={`label-caps text-xs px-3 py-2 border border-line ${
          currentPage <= 1
            ? "pointer-events-none text-muted opacity-50"
            : "text-ink hover:border-brick hover:text-brick"
        }`}
      >
        Previous
      </Link>

      <ul className="hidden sm:flex items-center gap-1">
        {pages[0] > 1 && (
          <>
            <li>
              <Link href={buildHref(basePath, 1, searchParams)} className="px-3 py-2 text-sm text-ink-soft hover:text-brick">
                1
              </Link>
            </li>
            {pages[0] > 2 && <li className="px-1 text-muted">&hellip;</li>}
          </>
        )}
        {pages.map((p) => (
          <li key={p}>
            <Link
              href={buildHref(basePath, p, searchParams)}
              aria-current={p === currentPage ? "page" : undefined}
              className={`px-3 py-2 text-sm font-mono ${
                p === currentPage
                  ? "text-brick border-b-2 border-brick"
                  : "text-ink-soft hover:text-brick"
              }`}
            >
              {p}
            </Link>
          </li>
        ))}
        {pages[pages.length - 1] < totalPages && (
          <>
            {pages[pages.length - 1] < totalPages - 1 && (
              <li className="px-1 text-muted">&hellip;</li>
            )}
            <li>
              <Link
                href={buildHref(basePath, totalPages, searchParams)}
                className="px-3 py-2 text-sm text-ink-soft hover:text-brick"
              >
                {totalPages}
              </Link>
            </li>
          </>
        )}
      </ul>

      <p className="sm:hidden font-mono text-xs text-ink-soft">
        Page {currentPage} of {totalPages}
      </p>

      <Link
        href={buildHref(basePath, currentPage + 1, searchParams)}
        aria-disabled={currentPage >= totalPages}
        className={`label-caps text-xs px-3 py-2 border border-line ${
          currentPage >= totalPages
            ? "pointer-events-none text-muted opacity-50"
            : "text-ink hover:border-brick hover:text-brick"
        }`}
      >
        Next
      </Link>
    </nav>
  );
}
