import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { SITE_TAGLINE } from "@/lib/metadata";
import { LOCATIONS } from "@/lib/locations";

const CATEGORY_LINKS = [
  { label: "Rhode Island", href: "/category/rhode-island" },
  { label: "Politics", href: "/category/politics" },
  { label: "Business", href: "/category/business" },
  { label: "Communities", href: "/category/communities" },
  { label: "Food & Culture", href: "/category/food-culture" },
  { label: "Travel", href: "/category/travel" },
  { label: "Beauty & Wellness", href: "/category/beauty-wellness" },
  { label: "Sports", href: "/category/sports" },
  { label: "Arts & Culture", href: "/category/culture" },
  { label: "Opinion", href: "/category/opinion" },
];

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Editorial Standards", href: "/editorial-standards" },
  { label: "Corrections", href: "/corrections" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
  { label: "Full Archive", href: "/archive" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-salt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1">
            <span className="font-serif text-xl text-white">RHODE ISLAND HARBOR</span>
            <span className="block h-px w-full bg-brick mt-1 mb-3" aria-hidden="true" />
            <p className="text-sm text-sea-glass">{SITE_TAGLINE}</p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" aria-label="Rhode Island Harbor on Facebook" className="text-sea-glass hover:text-white">
                <Facebook size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Rhode Island Harbor on Instagram" className="text-sea-glass hover:text-white">
                <Instagram size={18} aria-hidden="true" />
              </a>
              <a href="#" aria-label="Rhode Island Harbor on Twitter" className="text-sea-glass hover:text-white">
                <Twitter size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="label-caps text-xs text-sea-glass mb-3">Sections</p>
            <ul className="space-y-2">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-salt hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-caps text-xs text-sea-glass mb-3">Places</p>
            <ul className="space-y-2">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/local/${loc.slug}`} className="text-sm text-salt hover:text-white">
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-caps text-xs text-sea-glass mb-3">Newsroom</p>
            <ul className="space-y-2">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-salt hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-harbor text-xs text-sea-glass flex flex-col sm:flex-row justify-between gap-2">
          <p>&copy; {year} Rhode Island Harbor. All rights reserved.</p>
          <p>A statewide Ocean State publication.</p>
        </div>
      </div>
    </footer>
  );
}
