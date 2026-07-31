const APPROVED_HOSTS = ["images.unsplash.com", "images.pexels.com"];

export const FALLBACK_LANDSCAPE = "/images/placeholder-landscape.svg";
export const FALLBACK_PORTRAIT = "/images/placeholder-portrait.svg";

export function safeImage(value: unknown, fallback: string = FALLBACK_LANDSCAPE): string {
  if (typeof value !== "string" || value.trim() === "") return fallback;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return fallback;
    if (!APPROVED_HOSTS.includes(url.hostname)) return fallback;
    return value;
  } catch {
    if (value.startsWith("/")) return value;
    return fallback;
  }
}
