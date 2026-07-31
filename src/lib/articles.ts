import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Article, ArticleFrontmatter } from "@/types/article";
import { compareDatesDescending } from "@/lib/dates";
import { calculateReadingTime } from "@/lib/reading-time";
import { normalizeCategorySlug } from "@/lib/categories";
import { normalizeLocationSlug, normalizeRegionSlug } from "@/lib/locations";
import { normalizeTags } from "@/lib/tags";
import { safeString, safeBoolean } from "@/lib/utils";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

let cachedArticles: Article[] | null = null;

function readMarkdownFilenames(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs.readdirSync(ARTICLES_DIR).filter((file) => file.endsWith(".md"));
}

function parseArticleFile(filename: string): Article | null {
  try {
    const fullPath = path.join(ARTICLES_DIR, filename);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    const title = safeString(data.title);
    const slug = safeString(data.slug, path.basename(filename, ".md"));
    if (!title || !slug) return null;

    const frontmatter: ArticleFrontmatter = {
      title,
      slug,
      excerpt: safeString(data.excerpt, "No summary available for this report."),
      date: safeString(data.date, ""),
      author: safeString(data.author, "Rhode Island Harbor Staff"),
      authorRole: safeString(data.authorRole, "") || undefined,
      category: normalizeCategorySlug(data.category),
      location: normalizeLocationSlug(data.location),
      region: normalizeRegionSlug(data.region),
      image: safeString(data.image, "") || undefined,
      featured: safeBoolean(data.featured),
      breaking: safeBoolean(data.breaking),
      tags: normalizeTags(data.tags),
    };

    return {
      ...frontmatter,
      content,
      readingTime: calculateReadingTime(content),
    };
  } catch {
    return null;
  }
}

export function getAllArticles(): Article[] {
  if (cachedArticles) return cachedArticles;
  const filenames = readMarkdownFilenames();
  const articles = filenames
    .map(parseArticleFile)
    .filter((a): a is Article => a !== null)
    .sort((a, b) => compareDatesDescending(a.date, b.date));
  cachedArticles = articles;
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getArticlesByLocation(location: string): Article[] {
  return getAllArticles().filter((a) => a.location === location);
}

export function getArticlesByRegion(region: string): Article[] {
  return getAllArticles().filter((a) => a.region === region);
}

export function getArticlesByTag(tag: string): Article[] {
  return getAllArticles().filter((a) => a.tags?.includes(tag));
}

export function getFeaturedArticles(limit?: number): Article[] {
  const featured = getAllArticles().filter((a) => a.featured);
  return limit ? featured.slice(0, limit) : featured;
}

export function getBreakingArticles(limit?: number): Article[] {
  const breaking = getAllArticles().filter((a) => a.breaking);
  return limit ? breaking.slice(0, limit) : breaking;
}

export function getRecentArticles(limit: number): Article[] {
  return getAllArticles().slice(0, limit);
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  for (const article of getAllArticles()) {
    for (const tag of article.tags ?? []) tagSet.add(tag);
  }
  return Array.from(tagSet).sort();
}

export function getArticleCountByCategory(category: string): number {
  return getArticlesByCategory(category).length;
}
