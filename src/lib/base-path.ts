/**
 * The site is exported for GitHub Pages under a sub-path (next.config.ts sets
 * NEXT_PUBLIC_BASE_PATH). next/link and next/image add it automatically; use
 * withBase() for plain <a>, fetch(), iframes, the service worker and manifests.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string): string => `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
