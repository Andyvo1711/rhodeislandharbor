import type { LocationDefinition, RegionDefinition } from "@/types/article";

export const REGIONS: RegionDefinition[] = [
  { slug: "providence-metro", name: "Providence Metro" },
  { slug: "blackstone-valley", name: "Blackstone Valley" },
  { slug: "newport-county", name: "Newport County" },
  { slug: "south-county", name: "South County" },
  { slug: "islands", name: "Islands" },
];

export const LOCATIONS: LocationDefinition[] = [
  { slug: "providence", name: "Providence", region: "providence-metro" },
  { slug: "cranston", name: "Cranston", region: "providence-metro" },
  { slug: "warwick", name: "Warwick", region: "providence-metro" },
  { slug: "east-providence", name: "East Providence", region: "providence-metro" },
  { slug: "pawtucket", name: "Pawtucket", region: "blackstone-valley" },
  { slug: "central-falls", name: "Central Falls", region: "blackstone-valley" },
  { slug: "woonsocket", name: "Woonsocket", region: "blackstone-valley" },
  { slug: "newport", name: "Newport", region: "newport-county" },
  { slug: "middletown", name: "Middletown", region: "newport-county" },
  { slug: "portsmouth", name: "Portsmouth", region: "newport-county" },
  { slug: "narragansett", name: "Narragansett", region: "south-county" },
  { slug: "south-kingstown", name: "South Kingstown", region: "south-county" },
  { slug: "westerly", name: "Westerly", region: "south-county" },
  { slug: "jamestown", name: "Jamestown", region: "islands" },
  { slug: "block-island", name: "Block Island", region: "islands" },
];

const LOCATION_MAP = new Map(LOCATIONS.map((l) => [l.slug, l]));
const REGION_MAP = new Map(REGIONS.map((r) => [r.slug, r]));

export function normalizeLocationSlug(value: unknown): string | undefined {
  if (typeof value !== "string" || value.trim() === "") return undefined;
  const slug = value.trim().toLowerCase().replace(/\s+/g, "-");
  return slug === "statewide" ? undefined : slug;
}

export function normalizeRegionSlug(value: unknown): string | undefined {
  if (typeof value !== "string" || value.trim() === "") return undefined;
  if (value.trim().toLowerCase() === "statewide") return undefined;
  return value.trim().toLowerCase().replace(/\s+/g, "-");
}

export function getLocationBySlug(slug: string): LocationDefinition | undefined {
  return LOCATION_MAP.get(slug);
}

export function getLocationName(slug: string): string {
  return LOCATION_MAP.get(slug)?.name ?? slug;
}

export function getRegionBySlug(slug: string): RegionDefinition | undefined {
  return REGION_MAP.get(slug);
}

export function getRegionName(slug: string): string {
  return REGION_MAP.get(slug)?.name ?? slug;
}

export function getLocationsByRegion(regionSlug: string): LocationDefinition[] {
  return LOCATIONS.filter((l) => l.region === regionSlug);
}

export const REGIONAL_INDEX = REGIONS.map((region) => ({
  region,
  locations: getLocationsByRegion(region.slug),
}));
