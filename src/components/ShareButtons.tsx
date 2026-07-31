"use client";

import { useState } from "react";
import { Facebook, Twitter, Mail, Link as LinkIcon } from "lucide-react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <span className="label-caps text-xs text-ink-soft">Share</span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
        className="text-ink-soft hover:text-brick"
      >
        <Facebook size={18} aria-hidden="true" />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Twitter"
        className="text-ink-soft hover:text-brick"
      >
        <Twitter size={18} aria-hidden="true" />
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        aria-label="Share by email"
        className="text-ink-soft hover:text-brick"
      >
        <Mail size={18} aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy link"
        className="text-ink-soft hover:text-brick"
      >
        <LinkIcon size={18} aria-hidden="true" />
      </button>
      {copied && <span className="text-xs text-brick font-mono">Copied</span>}
    </div>
  );
}
