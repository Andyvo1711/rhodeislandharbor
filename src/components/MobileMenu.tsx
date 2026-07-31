"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { REGIONAL_INDEX } from "@/lib/locations";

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

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [placesExpanded, setPlacesExpanded] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-navy/40" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="absolute right-0 top-0 h-full w-full max-w-xs bg-paper border-l border-line overflow-y-auto"
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-line">
          <span className="font-serif text-lg text-navy">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="p-2 text-ink hover:text-brick"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile primary" className="px-4 py-3">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block py-3 text-sm text-ink label-caps"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-2">
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 text-sm text-ink label-caps border-b border-line"
              aria-expanded={placesExpanded}
              onClick={() => setPlacesExpanded((v) => !v)}
            >
              Places
              <span aria-hidden="true">{placesExpanded ? "−" : "+"}</span>
            </button>
            {placesExpanded && (
              <div className="pl-3 pb-2">
                {REGIONAL_INDEX.map(({ region, locations }) => (
                  <div key={region.slug} className="py-2">
                    <p className="label-caps text-xs text-brick mb-1">{region.name}</p>
                    <ul>
                      {locations.map((loc) => (
                        <li key={loc.slug}>
                          <Link
                            href={`/local/${loc.slug}`}
                            onClick={onClose}
                            className="block py-1.5 text-sm text-ink-soft hover:text-ink"
                          >
                            {loc.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}
