import type { Metadata } from "next";
import type { Article } from "@/types/article";
import { formatIsoDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://www.rhodeislandharbor.cloud";

export const SITE_NAME = "Rhode Island Harbor";
export const SITE_TAGLINE = "News, Culture and Life from the Ocean State.";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
}

export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const canonical = `${SITE_URL}${options.path}`;
  const image = safeImage(options.image);
  const isoDate = options.publishedTime ? formatIsoDate(options.publishedTime) : null;

  return {
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: options.title,
      description: options.description,
      url: canonical,
      siteName: SITE_NAME,
      type: options.type ?? "website",
      images: [{ url: image.startsWith("http") ? image : `${SITE_URL}${image}` }],
      ...(isoDate ? { publishedTime: isoDate } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: [image.startsWith("http") ? image : `${SITE_URL}${image}`],
    },
  };
}

export function buildArticleJsonLd(article: Article) {
  const isoDate = formatIsoDate(article.date);
  if (!isoDate) return null;

  const image = safeImage(article.image);
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  const url = `${SITE_URL}/article/${article.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [imageUrl],
    datePublished: isoDate,
    dateModified: isoDate,
    author: [{ "@type": "Organization", name: article.author }],
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/placeholder-landscape.svg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_TAGLINE,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/images/placeholder-landscape.svg` },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
