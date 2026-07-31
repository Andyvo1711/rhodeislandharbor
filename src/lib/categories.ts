import type { CategoryDefinition } from "@/types/article";

export const CATEGORIES: CategoryDefinition[] = [
  { slug: "rhode-island", name: "Rhode Island", subtitle: "Statewide news and reporting from across the Ocean State." },
  { slug: "politics", name: "Politics", subtitle: "Government, policy and public life." },
  { slug: "business", name: "Business", subtitle: "The businesses, workers and industries moving Rhode Island forward." },
  { slug: "technology", name: "Technology", subtitle: "Innovation, design and the digital economy in Rhode Island." },
  { slug: "communities", name: "Communities", subtitle: "Reporting from every community in the Ocean State." },
  { slug: "food-culture", name: "Food & Culture", subtitle: "Food, people and culture in a small but creative state." },
  { slug: "culture", name: "Arts & Culture", subtitle: "Theater, music, galleries and creative life." },
  { slug: "environment", name: "Environment", subtitle: "Coastal resilience, conservation and the natural Ocean State." },
  { slug: "travel", name: "Travel", subtitle: "Communities, public access and life along the shoreline." },
  { slug: "beauty-wellness", name: "Beauty & Wellness", subtitle: "Care, service and consumer standards across Rhode Island." },
  { slug: "sports", name: "Sports", subtitle: "College, high school and community athletics across the state." },
  { slug: "opinion", name: "Opinion", subtitle: "Editorials, essays and commentary on Rhode Island life." },
];

const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.slug, c]));

export function normalizeCategorySlug(value: unknown): string {
  if (typeof value !== "string") return "rhode-island";
  const slug = value.trim().toLowerCase().replace(/\s+/g, "-");
  return CATEGORY_MAP.has(slug) ? slug : slug;
}

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORY_MAP.get(slug);
}

export function getCategoryName(slug: string): string {
  return CATEGORY_MAP.get(slug)?.name ?? slug;
}
