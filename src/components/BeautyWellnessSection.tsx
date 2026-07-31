import Link from "next/link";
import Image from "next/image";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { safeImage, FALLBACK_PORTRAIT } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

export default function BeautyWellnessSection() {
  const articles = getArticlesByCategory("beauty-wellness");
  if (articles.length === 0) return null;

  const lead = articles[0];
  const supporting = articles.slice(1, 5);

  return (
    <section aria-labelledby="beauty-wellness-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="beauty-wellness-heading" className="font-serif text-3xl text-ink">
            Beauty &amp; Wellness
          </h2>
          <p className="text-ink-soft mt-1">Care, service and consumer standards across Rhode Island.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div>
            <Link href={`/article/${lead.slug}`} className="block mb-4">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-sea-glass">
                <Image
                  src={safeImage(lead.image, FALLBACK_PORTRAIT)}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </Link>
            <p className="label-caps text-xs text-brick mb-1.5">
              Beauty & Wellness
              {lead.location ? ` • ${getLocationName(lead.location)}` : ""}
            </p>
            <h3 className="font-serif text-xl leading-snug mb-2">
              <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
                {lead.title}
              </Link>
            </h3>
            <p className="text-sm text-ink-soft mb-2">{lead.excerpt}</p>
            <p className="font-mono text-xs text-muted">
              {formatShortDate(lead.date)} &middot; {lead.readingTime}
            </p>
          </div>

          <div className="lg:col-span-2 divide-y divide-line border-t border-b border-line lg:border-t-0 lg:border-b-0">
            {supporting.map((article) => (
              <div key={article.slug} className="py-4 first:pt-0">
                <p className="label-caps text-[11px] text-brick mb-1">
                  {article.location ? getLocationName(article.location) : "Beauty & Wellness"}
                </p>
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
      </div>
    </section>
  );
}
