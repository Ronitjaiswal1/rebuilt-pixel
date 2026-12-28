export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { withBase } from "@/lib/base-path";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: AI and technology services`,
    short_name: site.name,
    description: site.description,
    start_url: withBase("/"),
    scope: withBase("/"),
    display: "standalone",
    background_color: "#f6f3ec",
    theme_color: "#0e1830",
    icons: [
      { src: withBase("/icon.svg"), type: "image/svg+xml", sizes: "any" },
      { src: withBase("/icon-192.png"), type: "image/png", sizes: "192x192" },
      { src: withBase("/icon-512.png"), type: "image/png", sizes: "512x512" },
      { src: withBase("/icon-512-maskable.png"), type: "image/png", sizes: "512x512", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Pitch mode", url: withBase("/pitch/") },
      { name: "Our work", url: withBase("/work/") },
    ],
  };
}
