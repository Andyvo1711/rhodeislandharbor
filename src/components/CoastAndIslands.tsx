import Link from "next/link";
import Image from "next/image";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

export default function CoastAndIslands() {
  const travelArticles = getArticlesByCategory("travel");
  const environmentArticles = getArticlesByCategory("environment");

  if (travelArticles.length === 0 && environmentArticles.length === 0) return null;

  const lead = travelArticles[0];
  const destinationReports = travelArticles.slice(1, 4);
  const environmentalDispatch = environmentArticles[0];

  if (!lead) return null;

  return (
    <section aria-labelledby="coast-islands-heading" className="bg-sea-glass/30 border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="coast-islands-heading" className="font-serif text-3xl text-ink">
            Coast &amp; Islands
          </h2>
          <p className="text-ink-soft mt-1">
            Communities, public access and life along the Ocean State shoreline.
          </p>
        </div>

        <Link href={`/article/${lead.slug}`} className="block mb-6">
          <div className="relative w-full aspect-[21/9] overflow-hidden bg-sea-glass">
            <Image
              src={safeImage(lead.image)}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Link>
        <div className="waterline mb-6">
          <p className="label-caps text-xs text-brick mb-1.5">
            Travel
            {lead.location ? ` • ${getLocationName(lead.location)}` : ""}
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-2">
            <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
              {lead.title}
            </Link>
          </h3>
          <p className="text-ink-soft leading-relaxed max-w-2xl">{lead.excerpt}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6">
          {destinationReports.map((article) => (
            <div key={article.slug}>
              <p className="label-caps text-[11px] text-brick mb-1">
                {article.location ? getLocationName(article.location) : "Travel"}
              </p>
              <h4 className="font-serif text-lg leading-snug mb-1">
                <Link href={`/article/${article.slug}`} className="hover:text-harbor">
                  {article.title}
                </Link>
              </h4>
              <p className="text-xs font-mono text-muted">{formatShortDate(article.date)}</p>
            </div>
          ))}
          {environmentalDispatch && (
            <div className="bg-paper border border-line p-5">
              <p className="label-caps text-[11px] text-brick mb-1">Environmental Dispatch</p>
              <h4 className="font-serif text-lg leading-snug mb-1">
                <Link href={`/article/${environmentalDispatch.slug}`} className="hover:text-harbor">
                  {environmentalDispatch.title}
                </Link>
              </h4>
              <p className="text-xs text-ink-soft">{environmentalDispatch.excerpt}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
