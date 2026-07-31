import Link from "next/link";
import { getArticlesByCategory } from "@/lib/articles";
import { formatShortDate } from "@/lib/dates";

export default function OpinionCommentary() {
  const articles = getArticlesByCategory("opinion");
  if (articles.length === 0) return null;

  const lead = articles[0];
  const supporting = articles.slice(1, 4);

  return (
    <section aria-labelledby="opinion-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="label-caps text-xs text-brick mb-1">Harbor View</p>
          <h2 id="opinion-heading" className="font-serif text-3xl text-ink">
            Opinion &amp; Commentary
          </h2>
        </div>

        <div className="reading-column mb-10 pb-10 border-b border-line">
          <h3 className="font-serif text-3xl leading-tight text-center mb-4">
            <Link href={`/article/${lead.slug}`} className="hover:text-harbor">
              {lead.title}
            </Link>
          </h3>
          <p className="text-center text-ink-soft mb-4">{lead.excerpt}</p>
          <p className="text-center font-mono text-xs text-muted">
            By {lead.author}
            {lead.authorRole ? `, ${lead.authorRole}` : ""} &middot;{" "}
            {formatShortDate(lead.date)} &middot; {lead.readingTime}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {supporting.map((article) => (
            <div key={article.slug}>
              <h4 className="font-serif text-xl leading-snug mb-2">
                <Link href={`/article/${article.slug}`} className="hover:text-harbor">
                  {article.title}
                </Link>
              </h4>
              <p className="text-sm text-ink-soft mb-2">{article.excerpt}</p>
              <p className="font-mono text-xs text-muted">
                By {article.author}
                {article.authorRole ? `, ${article.authorRole}` : ""}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
