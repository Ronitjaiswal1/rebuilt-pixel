import type { Metadata } from "next";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

/** Per-page metadata with canonical URL and matching OG/Twitter text. */
export function pageMeta({
  title,
  description,
  path,
  noindex = false,
  absoluteTitle = false,
  image = "/og/home.png",
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
  /** Social card in public/og/, 1200×630. */
  image?: string;
}): Metadata {
  const url = absoluteUrl(path === "/" ? "/" : `${path.replace(/\/$/, "")}/`);
  const images = [{ url: absoluteUrl(image), width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }];
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: images.map((i) => i.url) },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
