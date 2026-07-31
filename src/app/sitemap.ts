import type { MetadataRoute } from "next";
import { getAllArticles, getAllTags } from "@/lib/articles";
import { CATEGORIES } from "@/lib/categories";
import { LOCATIONS, REGIONS } from "@/lib/locations";
import { formatIsoDate } from "@/lib/dates";
import { SITE_URL } from "@/lib/metadata";

const STATIC_PATHS = [
  "",
  "/archive",
  "/search",
  "/about",
  "/contact",
  "/editorial-standards",
  "/corrections",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/category/${cat.slug}`,
    lastModified: now,
  }));

  const locationEntries: MetadataRoute.Sitemap = LOCATIONS.map((loc) => ({
    url: `${SITE_URL}/local/${loc.slug}`,
    lastModified: now,
  }));

  const regionEntries: MetadataRoute.Sitemap = REGIONS.map((region) => ({
    url: `${SITE_URL}/local/${region.slug}`,
    lastModified: now,
  }));

  const tagEntries: MetadataRoute.Sitemap = getAllTags().map((tag) => ({
    url: `${SITE_URL}/tag/${tag}`,
    lastModified: now,
  }));

  const articleEntries: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${SITE_URL}/article/${article.slug}`,
    lastModified: formatIsoDate(article.date) ?? now,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...locationEntries,
    ...regionEntries,
    ...tagEntries,
    ...articleEntries,
  ];
}
