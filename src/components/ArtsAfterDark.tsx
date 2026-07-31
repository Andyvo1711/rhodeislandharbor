import Link from "next/link";
import Image from "next/image";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";
import { safeImage, FALLBACK_PORTRAIT } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

export default function ArtsAfterDark() {
  const articles = getArticlesByCategory("culture");
  if (articles.length === 0) return null;

  const feature = articles[0];
  const horizontalStories = articles.slice(1, 3);
  const eventNotes = articles.slice(3, 5);

  return (
    <section aria-labelledby="arts-after-dark-heading" className="bg-navy text-salt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="arts-after-dark-heading" className="font-serif text-3xl text-white">
            Arts After Dark
          </h2>
          <p className="text-sea-glass mt-1">
            Theater, music, galleries and creative life after sunset.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div>
            <Link href={`/article/${feature.slug}`} className="block mb-4">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-harbor">
                <Image
                  src={safeImage(feature.image, FALLBACK_PORTRAIT)}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </Link>
            <p className="label-caps text-xs text-coral mb-1.5">
              Arts & Culture
              {feature.location ? ` • ${getLocationName(feature.location)}` : ""}
            </p>
            <h3 className="font-serif text-xl text-white leading-snug mb-2">
              <Link href={`/article/${feature.slug}`} className="hover:text-sea-glass">
                {feature.title}
              </Link>
            </h3>
            <p className="text-sm text-sea-glass">{feature.excerpt}</p>
          </div>

          <div className="lg:col-span-2 space-y-8">
            {horizontalStories.map((article) => (
              <div key={article.slug} className="flex flex-col sm:flex-row gap-4">
                <Link href={`/article/${article.slug}`} className="sm:w-1/3 shrink-0 block">
                  <div className="relative w-full aspect-[3/2] overflow-hidden bg-harbor">
                    <Image
                      src={safeImage(article.image)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Link>
                <div>
                  <p className="label-caps text-[11px] text-coral mb-1">
                    {article.location ? getLocationName(article.location) : "Arts & Culture"}
                  </p>
                  <h4 className="font-serif text-lg text-white leading-snug mb-1">
                    <Link href={`/article/${article.slug}`} className="hover:text-sea-glass">
                      {article.title}
                    </Link>
                  </h4>
                  <p className="text-sm text-sea-glass">{article.excerpt}</p>
                  <p className="font-mono text-xs text-sea-glass/70 mt-1">
                    {formatShortDate(article.date)} &middot; {article.readingTime}
                  </p>
                </div>
              </div>
            ))}

            {eventNotes.length > 0 && (
              <div className="border-t border-harbor pt-5">
                <p className="label-caps text-[11px] text-sea-glass mb-3">Event Notes</p>
                <ul className="font-mono text-xs text-sea-glass space-y-2">
                  {eventNotes.map((article) => (
                    <li key={article.slug}>
                      <Link href={`/article/${article.slug}`} className="hover:text-white">
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
