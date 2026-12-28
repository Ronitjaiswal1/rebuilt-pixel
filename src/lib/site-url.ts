/**
 * Absolute site URL (including the GitHub Pages sub-path) for canonical links,
 * the sitemap, QR codes and JSON-LD. Override with NEXT_PUBLIC_SITE_URL, for
 * example when moving to a custom domain.
 */
const DEFAULT_SITE_URL = "https://ronitjaiswal1.github.io/rebuilt-pixel";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");

/** absoluteUrl("/pricing/") → https://…/rebuilt-pixel/pricing/ (keeps the sub-path). */
export const absoluteUrl = (path = "/"): string => `${siteUrl}/${path.replace(/^\//, "")}`;
