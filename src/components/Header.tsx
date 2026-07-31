"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, ChevronDown } from "lucide-react";
import MobileMenu from "@/components/MobileMenu";
import SearchModal from "@/components/SearchModal";
import { LOCATIONS } from "@/lib/locations";
import { SITE_TAGLINE } from "@/lib/metadata";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Rhode Island", href: "/category/rhode-island" },
  { label: "Politics", href: "/category/politics" },
  { label: "Business", href: "/category/business" },
  { label: "Communities", href: "/category/communities" },
  { label: "Food & Culture", href: "/category/food-culture" },
  { label: "Travel", href: "/category/travel" },
  { label: "Beauty & Wellness", href: "/category/beauty-wellness" },
  { label: "Sports", href: "/category/sports" },
  { label: "Opinion", href: "/category/opinion" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [placesOpen, setPlacesOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-serif text-2xl sm:text-3xl tracking-tight text-navy hidden sm:inline">
              RHODE ISLAND HARBOR
            </span>
            <span className="font-serif text-xl tracking-tight text-navy sm:hidden">
              RHODE ISLAND
              <br />
              HARBOR
            </span>
            <span className="block h-px w-full bg-brick mt-1" aria-hidden="true" />
          </Link>

          <div className="hidden lg:block text-right">
            <p className="font-sans text-xs text-ink-soft italic">{SITE_TAGLINE}</p>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-ink hover:text-brick"
            >
              <Search size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="p-2 text-ink hover:text-brick"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-5 border-t border-line py-2.5 text-sm"
        >
          {NAV_ITEMS.filter((i) => i.label !== "Home").map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`label-caps text-xs pb-1 border-b-2 transition-colors ${
                  active
                    ? "border-brick text-ink"
                    : "border-transparent text-ink-soft hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div
            className="relative"
            onMouseEnter={() => setPlacesOpen(true)}
            onMouseLeave={() => setPlacesOpen(false)}
          >
            <button
              type="button"
              className="label-caps text-xs pb-1 border-b-2 border-transparent text-ink-soft hover:text-ink flex items-center gap-1"
              aria-expanded={placesOpen}
              aria-haspopup="true"
              onClick={() => setPlacesOpen((v) => !v)}
            >
              Places
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {placesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-0 w-56 bg-paper border border-line shadow-none py-2 grid grid-cols-1"
              >
                {LOCATIONS.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/local/${loc.slug}`}
                    role="menuitem"
                    className="px-4 py-1.5 text-sm text-ink hover:text-brick hover:bg-salt"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="Open search"
            onClick={() => setSearchOpen(true)}
            className="ml-auto p-1.5 text-ink-soft hover:text-brick"
          >
            <Search size={18} aria-hidden="true" />
          </button>
        </nav>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
