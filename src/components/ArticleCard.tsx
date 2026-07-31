import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { formatShortDate } from "@/lib/dates";
import { safeImage, FALLBACK_LANDSCAPE, FALLBACK_PORTRAIT } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import { getLocationName, getRegionName } from "@/lib/locations";

interface ArticleCardProps {
  article: ArticleSummary;
  variant?: "row" | "portrait" | "landscape";
  showImage?: boolean;
  showRegion?: boolean;
}

export default function ArticleCard({
  article,
  variant = "landscape",
  showImage = true,
  showRegion = false,
}: ArticleCardProps) {
  const image = safeImage(
    article.image,
    variant === "portrait" ? FALLBACK_PORTRAIT : FALLBACK_LANDSCAPE
  );
  const categoryName = getCategoryName(article.category);
  const locationName = article.location ? getLocationName(article.location) : null;
  const regionName = showRegion && article.region ? getRegionName(article.region) : null;

  if (variant === "row") {
    return (
      <article className="flex gap-4 py-4 border-b border-line last:border-b-0">
        {showImage && (
          <Link href={`/article/${article.slug}`} className="shrink-0">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 overflow-hidden bg-sea-glass">
              <Image src={image} alt="" fill sizes="112px" className="object-cover" />
            </div>
          </Link>
        )}
        <div className="min-w-0">
          <p className="label-caps text-[11px] text-brick mb-1">
            {categoryName}
            {locationName ? ` • ${locationName}` : ""}
            {regionName ? ` • ${regionName}` : ""}
          </p>
          <h3 className="font-serif text-lg leading-snug text-ink">
            <Link href={`/article/${article.slug}`} className="hover:text-harbor">
              {article.title}
            </Link>
          </h3>
          <p className="text-xs text-muted mt-1 font-mono">
            {formatShortDate(article.date)} &middot; {article.readingTime}
          </p>
        </div>
      </article>
    );
  }

  const aspect = variant === "portrait" ? "aspect-[4/5]" : "aspect-[3/2]";

  return (
    <article className="flex flex-col">
      {showImage && (
        <Link href={`/article/${article.slug}`} className="block mb-3">
          <div className={`relative w-full ${aspect} overflow-hidden bg-sea-glass`}>
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>
        </Link>
      )}
      <p className="label-caps text-[11px] text-brick mb-1.5">
        {categoryName}
        {locationName ? ` • ${locationName}` : ""}
      </p>
      <h3 className="font-serif text-xl leading-snug text-ink mb-1.5">
        <Link href={`/article/${article.slug}`} className="hover:text-harbor">
          {article.title}
        </Link>
      </h3>
      <p className="text-sm text-ink-soft leading-relaxed mb-2 line-clamp-3">
        {article.excerpt}
      </p>
      <p className="text-xs text-muted font-mono">
        {formatShortDate(article.date)} &middot; {article.readingTime}
      </p>
    </article>
  );
}
