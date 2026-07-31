import Link from "next/link";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { parseWhatItMeans } from "@/lib/utils";
import { getLocationName } from "@/lib/locations";

export default function StateHouse() {
  const articles = getArticlesByCategory("politics");
  if (articles.length === 0) return null;

  const lead = articles[0];
  const supporting = articles.slice(1, 4);
  const whatItMeans = parseWhatItMeans(lead.content);

  return (
    <section aria-labelledby="state-house-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="state-house-heading" className="font-serif text-3xl text-ink">
            State House
          </h2>
          <p className="text-ink-soft mt-1">Government, policy and public life.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <p className="label-caps text-xs text-brick mb-2">
              Politics
              {lead.location ? ` • ${getLocationName(lead.location)}` : ""}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-3">
              <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
                {lead.title}
              </Link>
            </h3>
            <p className="text-ink-soft leading-relaxed mb-3">{lead.excerpt}</p>
            <p className="font-mono text-xs text-muted mb-6">
              By {lead.author} &middot; {formatShortDate(lead.date)} &middot; {lead.readingTime}
            </p>

            <div className="space-y-5 pt-6 border-t border-line">
              {supporting.map((article) => (
                <div key={article.slug}>
                  <p className="label-caps text-[11px] text-brick mb-1">
                    {article.location ? getLocationName(article.location) : "Politics"}
                  </p>
                  <h4 className="font-serif text-lg leading-snug">
                    <Link href={`/article/${article.slug}`} className="hover:text-harbor">
                      {article.title}
                    </Link>
                  </h4>
                  <p className="text-sm text-ink-soft mt-1">{article.excerpt}</p>
                </div>
              ))}
            </div>
          </div>

          {whatItMeans && (
            <aside className="bg-salt border border-line p-6 h-fit">
              <p className="label-caps text-xs text-brick mb-4">What It Means</p>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="label-caps text-[11px] text-ink-soft mb-1">What Happened</dt>
                  <dd className="text-ink">{whatItMeans.whatHappened}</dd>
                </div>
                <div>
                  <dt className="label-caps text-[11px] text-ink-soft mb-1">Who Is Affected</dt>
                  <dd className="text-ink">{whatItMeans.whoIsAffected}</dd>
                </div>
                <div>
                  <dt className="label-caps text-[11px] text-ink-soft mb-1">What Happens Next</dt>
                  <dd className="text-ink">{whatItMeans.whatHappensNext}</dd>
                </div>
              </dl>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
