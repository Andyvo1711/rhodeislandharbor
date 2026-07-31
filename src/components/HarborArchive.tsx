import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { LOCATIONS, REGIONS } from "@/lib/locations";

export default function HarborArchive() {
  return (
    <section aria-labelledby="harbor-archive-heading" className="bg-salt border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 id="harbor-archive-heading" className="font-serif text-3xl text-ink">
            Harbor Archive
          </h2>
          <p className="text-ink-soft mt-1">Every report from every corner of the Ocean State.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div>
            <p className="label-caps text-xs text-brick mb-3">Sections</p>
            <ul className="space-y-2">
              <li>
                <Link href="/archive" className="text-sm text-ink hover:text-brick font-medium">
                  All Stories
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`} className="text-sm text-ink-soft hover:text-brick">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-caps text-xs text-brick mb-3">Regions</p>
            <ul className="space-y-2">
              {REGIONS.map((region) => (
                <li key={region.slug}>
                  <Link href={`/local/${region.slug}`} className="text-sm text-ink-soft hover:text-brick">
                    {region.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="label-caps text-xs text-brick mb-3">Places</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 sm:block sm:space-y-2">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/local/${loc.slug}`} className="text-sm text-ink-soft hover:text-brick">
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-caps text-xs text-brick mb-3">More</p>
            <ul className="space-y-2">
              <li>
                <Link href="/search" className="text-sm text-ink-soft hover:text-brick">
                  Search the Archive
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-ink-soft hover:text-brick">
                  About
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="text-sm text-ink-soft hover:text-brick">
                  Editorial Standards
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
