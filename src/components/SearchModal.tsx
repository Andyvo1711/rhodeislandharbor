"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X, Search } from "lucide-react";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      inputRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/50" onClick={onClose} aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 bg-paper border-b border-line">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-4">
            <p className="label-caps text-xs text-brick">Search Rhode Island Harbor</p>
            <button
              type="button"
              aria-label="Close search"
              onClick={onClose}
              className="p-2 text-ink hover:text-brick"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <form onSubmit={handleSubmit} role="search" className="flex items-center gap-3 border-b-2 border-navy pb-3">
            <Search size={20} className="text-ink-soft" aria-hidden="true" />
            <label htmlFor="site-search-input" className="sr-only">
              Search articles
            </label>
            <input
              id="site-search-input"
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, places, topics..."
              className="w-full bg-transparent font-serif text-xl text-ink placeholder:text-ink-soft focus:outline-none"
            />
            <button
              type="submit"
              className="label-caps text-xs bg-brick text-white px-4 py-2 shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
