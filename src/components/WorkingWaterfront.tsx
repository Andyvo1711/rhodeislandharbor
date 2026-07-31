import Link from "next/link";
import Image from "next/image";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

export default function WorkingWaterfront() {
  const articles = [
    ...getArticlesByCategory("business"),
    ...getArticlesByCategory("technology"),
  ].sort((a, b) => (a.date < b.date ? 1 : -1));

  if (articles.length === 0) return null;

  const economyBrief = articles.find((a) => a.title.startsWith("Economy Brief"));
  const smallBusinessProfile = articles.find((a) =>
    a.title.startsWith("Small-Business Profile")
  );
  const remaining = articles.filter(
    (a) => a.slug !== economyBrief?.slug && a.slug !== smallBusinessProfile?.slug
  );
  const featured = remaining[0];
  const supporting = remaining.slice(1, 4);

  if (!featured) return null;

  return (
    <section aria-labelledby="working-waterfront-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="working-waterfront-heading" className="font-serif text-3xl text-ink">
            Working Waterfront
          </h2>
          <p className="text-ink-soft mt-1">
            The businesses, workers and industries moving Rhode Island forward.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <Link href={`/article/${featured.slug}`} className="block mb-4">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-sea-glass">
                <Image
                  src={safeImage(featured.image)}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            </Link>
            <p className="label-caps text-xs text-brick mb-1.5">
              Business
              {featured.location ? ` • ${getLocationName(featured.location)}` : ""}
            </p>
            <h3 className="font-serif text-2xl leading-snug mb-2">
              <Link href={`/article/${featured.slug}`} className="hover:text-harbor">
                {featured.title}
              </Link>
            </h3>
            <p className="text-ink-soft mb-2">{featured.excerpt}</p>
            <p className="font-mono text-xs text-muted">
              {formatShortDate(featured.date)} &middot; {featured.readingTime}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-6 border-t border-line">
              {supporting.map((article) => (
                <div key={article.slug}>
                  <p className="label-caps text-[11px] text-brick mb-1">
                    {article.location ? getLocationName(article.location) : "Business"}
                  </p>
                  <h4 className="font-serif text-base leading-snug">
                    <Link href={`/article/${article.slug}`} className="hover:text-harbor">
                      {article.title}
                    </Link>
                  </h4>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {economyBrief && (
              <div className="bg-harbor text-white p-6">
                <p className="label-caps text-xs text-sea-glass mb-2">Economy Brief</p>
                <h4 className="font-serif text-lg leading-snug mb-2">
                  <Link href={`/article/${economyBrief.slug}`} className="hover:text-sea-glass">
                    {economyBrief.title}
                  </Link>
                </h4>
                <p className="text-sm text-sea-glass leading-relaxed">{economyBrief.excerpt}</p>
              </div>
            )}
            {smallBusinessProfile && (
              <div className="border border-line p-6">
                <p className="label-caps text-xs text-brick mb-2">Small Business Profile</p>
                <h4 className="font-serif text-lg leading-snug mb-2">
                  <Link href={`/article/${smallBusinessProfile.slug}`} className="hover:text-harbor">
                    {smallBusinessProfile.title}
                  </Link>
                </h4>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {smallBusinessProfile.excerpt}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
