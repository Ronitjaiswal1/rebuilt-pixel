export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";
import { withBase } from "@/lib/base-path";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/styleguide/", "/pitch/", "/demo/studio/site/"].map(withBase) }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
