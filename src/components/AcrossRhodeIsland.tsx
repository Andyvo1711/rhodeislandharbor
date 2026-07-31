import Link from "next/link";
import Image from "next/image";
import { getAllArticles } from "@/lib/articles";
import { REGIONAL_INDEX } from "@/lib/locations";
import { formatShortDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";

export default function AcrossRhodeIsland() {
  const localArticles = getAllArticles().filter(
    (a) => a.location && a.location !== "statewide"
  );

  if (localArticles.length === 0) return null;

  const lead = localArticles[0];
  const supporting = localArticles.filter((a) => a.slug !== lead.slug).slice(0, 6);

  return (
    <section aria-labelledby="across-ri-heading" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="across-ri-heading" className="font-serif text-3xl text-ink">
            Across Rhode Island
          </h2>
          <p className="text-ink-soft mt-1">Reporting from every community in the Ocean State.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <Link href={`/article/${lead.slug}`} className="block mb-4">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-sea-glass">
                <Image
                  src={safeImage(lead.image)}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            </Link>
            <p className="label-caps text-xs text-brick mb-1.5">
              {getCategoryName(lead.category)}
              {lead.location ? ` • ${getLocationName(lead.location)}` : ""}
            </p>
            <h3 className="font-serif text-2xl leading-snug mb-2">
              <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
                {lead.title}
              </Link>
            </h3>
            <p className="text-ink-soft mb-2">{lead.excerpt}</p>
            <p className="font-mono text-xs text-muted">
              {formatShortDate(lead.date)} &middot; {lead.readingTime}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mt-8 pt-6 border-t border-line">
              {supporting.map((article) => (
                <div key={article.slug}>
                  <p className="label-caps text-[11px] text-brick mb-1">
                    {article.location ? getLocationName(article.location) : getCategoryName(article.category)}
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

          <aside aria-label="Regional index" className="border-t lg:border-t-0 lg:border-l border-line pt-8 lg:pt-0 lg:pl-10">
            <p className="label-caps text-xs text-muted mb-4">Regional Index</p>
            <div className="space-y-6">
              {REGIONAL_INDEX.map(({ region, locations }) => (
                <div key={region.slug}>
                  <p className="label-caps text-[11px] text-brick mb-2">{region.name}</p>
                  <ul className="space-y-1">
                    {locations.map((loc) => (
                      <li key={loc.slug}>
                        <Link
                          href={`/local/${loc.slug}`}
                          className="text-sm text-ink-soft hover:text-brick"
                        >
                          {loc.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
