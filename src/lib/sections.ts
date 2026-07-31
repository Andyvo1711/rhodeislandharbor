const SECTION_LABELS: Record<string, string> = {
  "rhode-island": "Rhode Island",
  politics: "State House",
  business: "Working Waterfront",
  technology: "Working Waterfront",
  communities: "Across Rhode Island",
  "food-culture": "Providence Table",
  culture: "Arts After Dark",
  environment: "Coast & Islands",
  travel: "Coast & Islands",
  "beauty-wellness": "Beauty & Wellness",
  sports: "Sports",
  opinion: "Opinion & Commentary",
};

export function getSectionLabel(category: string): string {
  return SECTION_LABELS[category] ?? "Rhode Island";
}
