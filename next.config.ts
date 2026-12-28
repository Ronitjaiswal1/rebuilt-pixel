import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages. The site is served from
 * https://<user>.github.io/rebuilt-pixel/, so every route and asset lives under
 * BASE_PATH. Set NEXT_PUBLIC_BASE_PATH="" when hosting at a domain root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/rebuilt-pixel";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // GitHub Pages has no image optimiser; images are served as built.
    unoptimized: true,
  },
};

export default nextConfig;
