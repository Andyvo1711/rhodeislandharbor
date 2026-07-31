import Link from "next/link";
import Image from "next/image";
import { getFeaturedArticles, getRecentArticles } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";

export default function LeadStory() {
  const featured = getFeaturedArticles(1);
  const recent = getRecentArticles(6);
  const lead = featured[0] ?? recent[0];

  if (!lead) return null;

  const supporting = recent.filter((a) => a.slug !== lead.slug).slice(0, 3);
  const image = safeImage(lead.image);

  return (
    <section aria-labelledby="lead-story-heading" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <h2 id="lead-story-heading" className="sr-only">
          Lead Story
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          <Link href={`/article/${lead.slug}`} className="lg:col-span-3 block">
            <div className="relative w-full aspect-[16/10] sm:aspect-[3/2] overflow-hidden bg-sea-glass">
              <Image
                src={image}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          </Link>

          <div className="lg:col-span-2 flex flex-col justify-center">
            <p className="label-caps text-xs text-brick mb-2">
              {getCategoryName(lead.category)}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl leading-tight text-ink mb-3">
              <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
                {lead.title}
              </Link>
            </h1>
            <p className="text-ink-soft leading-relaxed mb-4">{lead.excerpt}</p>
            <div className="font-mono text-xs text-muted mb-4">
              By {lead.author} &middot; {formatShortDate(lead.date)} &middot; {lead.readingTime}
            </div>
            <Link
              href={`/article/${lead.slug}`}
              className="label-caps text-xs text-brick border-b border-brick w-fit"
            >
              Read Full Report
            </Link>
          </div>
        </div>

        {supporting.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-10 pt-8 border-t border-line">
            {supporting.map((article) => (
              <div key={article.slug}>
                <p className="label-caps text-[11px] text-brick mb-1.5">
                  {getCategoryName(article.category)}
                </p>
                <h3 className="font-serif text-lg leading-snug">
                  <Link href={`/article/${article.slug}`} className="hover:text-harbor">
                    {article.title}
                  </Link>
                </h3>
                <p className="text-xs text-muted font-mono mt-1.5">
                  {formatShortDate(article.date)} &middot; {article.readingTime}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
