import Link from "next/link";
import Image from "next/image";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

export default function ProvidenceTable() {
  const foodArticles = getArticlesByCategory("food-culture");
  const cultureArticles = getArticlesByCategory("culture");

  if (foodArticles.length === 0 && cultureArticles.length === 0) return null;

  const producerProfile = foodArticles.find((a) => a.title.startsWith("Local Producer Profile"));
  const diningStory = foodArticles.find(
    (a) => a.slug !== producerProfile?.slug && (a.tags ?? []).some((t) =>
      ["restaurants", "seafood", "coffee"].includes(t)
    )
  );
  const lead = foodArticles.find(
    (a) => a.slug !== producerProfile?.slug && a.slug !== diningStory?.slug
  );
  const artsReports = cultureArticles.slice(0, 3);

  if (!lead) return null;

  return (
    <section aria-labelledby="providence-table-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="providence-table-heading" className="font-serif text-3xl text-ink">
            Providence Table
          </h2>
          <p className="text-ink-soft mt-1">Food, people and culture in a small but creative state.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
          <Link href={`/article/${lead.slug}`} className="block">
            <div className="relative w-full aspect-[4/5] sm:aspect-[4/3] overflow-hidden bg-sea-glass">
              <Image
                src={safeImage(lead.image)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Link>
          <div className="flex flex-col justify-center">
            <p className="label-caps text-xs text-brick mb-2">
              Food & Culture
              {lead.location ? ` • ${getLocationName(lead.location)}` : ""}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-3">
              <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
                {lead.title}
              </Link>
            </h3>
            <p className="text-ink-soft leading-relaxed mb-3">{lead.excerpt}</p>
            <p className="font-mono text-xs text-muted">
              {formatShortDate(lead.date)} &middot; {lead.readingTime}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pt-8 border-t border-line">
          {diningStory && (
            <div className="lg:col-span-1">
              <p className="label-caps text-[11px] text-brick mb-1">Dining</p>
              <h4 className="font-serif text-lg leading-snug mb-1">
                <Link href={`/article/${diningStory.slug}`} className="hover:text-harbor">
                  {diningStory.title}
                </Link>
              </h4>
              <p className="text-sm text-ink-soft">{diningStory.excerpt}</p>
            </div>
          )}
          {producerProfile && (
            <div className="lg:col-span-1">
              <p className="label-caps text-[11px] text-brick mb-1">Local Producer</p>
              <h4 className="font-serif text-lg leading-snug mb-1">
                <Link href={`/article/${producerProfile.slug}`} className="hover:text-harbor">
                  {producerProfile.title}
                </Link>
              </h4>
              <p className="text-sm text-ink-soft">{producerProfile.excerpt}</p>
            </div>
          )}
          {artsReports.map((article) => (
            <div key={article.slug} className="lg:col-span-1">
              <p className="label-caps text-[11px] text-brick mb-1">Arts & Culture</p>
              <h4 className="font-serif text-lg leading-snug mb-1">
                <Link href={`/article/${article.slug}`} className="hover:text-harbor">
                  {article.title}
                </Link>
              </h4>
              <p className="text-sm text-ink-soft">{article.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
