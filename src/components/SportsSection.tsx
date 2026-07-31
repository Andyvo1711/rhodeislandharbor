import Link from "next/link";
import Image from "next/image";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

export default function SportsSection() {
  const articles = getArticlesByCategory("sports");
  if (articles.length === 0) return null;

  const sampleScores = articles.find((a) => a.title.startsWith("Sample Scores"));
  const remaining = articles.filter((a) => a.slug !== sampleScores?.slug);
  const lead = remaining[0];
  const supporting = remaining.slice(1, 4);

  if (!lead) return null;

  return (
    <section aria-labelledby="sports-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 id="sports-heading" className="font-serif text-3xl text-ink mb-8">
          Sports
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-8">
          <Link href={`/article/${lead.slug}`} className="lg:col-span-2 block">
            <div className="relative w-full aspect-[3/2] overflow-hidden bg-sea-glass">
              <Image
                src={safeImage(lead.image)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
          </Link>
          <div className="flex flex-col justify-center">
            <p className="label-caps text-xs text-brick mb-1.5">
              Sports
              {lead.location ? ` • ${getLocationName(lead.location)}` : ""}
            </p>
            <h3 className="font-serif text-2xl leading-snug mb-2">
              <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
                {lead.title}
              </Link>
            </h3>
            <p className="text-ink-soft text-sm mb-2">{lead.excerpt}</p>
            <p className="font-mono text-xs text-muted">
              {formatShortDate(lead.date)} &middot; {lead.readingTime}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-6 border-t border-line">
          {supporting.map((article) => (
            <div key={article.slug}>
              <p className="label-caps text-[11px] text-brick mb-1">
                {article.location ? getLocationName(article.location) : "Sports"}
              </p>
              <h4 className="font-serif text-lg leading-snug">
                <Link href={`/article/${article.slug}`} className="hover:text-harbor">
                  {article.title}
                </Link>
              </h4>
            </div>
          ))}
        </div>

        {sampleScores && (
          <div className="mt-8 bg-salt border border-line p-5">
            <p className="label-caps text-[11px] text-muted mb-2">
              Sample Results &mdash; For Illustration Only
            </p>
            <p className="text-sm text-ink-soft">
              A static schedule and results format is available on the{" "}
              <Link href={`/article/${sampleScores.slug}`} className="text-brick hover:underline">
                sample results page
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
