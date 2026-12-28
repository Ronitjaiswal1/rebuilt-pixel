import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Noto_Sans_Devanagari } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { absoluteUrl, siteUrl } from "@/lib/site-url";
import { themeScript } from "@/components/layout/theme-toggle";
import { Analytics } from "@/components/analytics/analytics";

// Self-hosted Fraunces cut to what the site uses: Basic Latin + ₹ and a few
// punctuation marks, weight 400–700, optical size 14–144 (41 KB vs 66 KB +
// a 58 KB latin-ext file from Google). See docs/DECISIONS.md.
const fraunces = localFont({
  src: "../assets/fonts/Fraunces-RP.woff2",
  variable: "--font-fraunces",
  weight: "400 700",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

// Only fetched if Devanagari characters appear on a page (unicode-range).
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "AI development company India",
    "AI chatbot development",
    "RAG document assistant",
    "workflow automation",
    "machine learning consulting",
    "computer vision",
    "web and app development",
    "cloud and DevOps services",
  ],
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
    images: [{ url: absoluteUrl("/og/home.png"), width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: [absoluteUrl("/og/home.png")] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${instrument.variable} ${devanagari.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
