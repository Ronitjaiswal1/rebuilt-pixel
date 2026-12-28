/**
 * Site-wide facts. Edit here — components read from this file.
 *
 * CONTACT DETAILS: `whatsappNumber` and `email` below are intentionally empty.
 * While both are empty, every "Start a project" button links to /contact, the
 * floating WhatsApp button is hidden, and the enquiry form shows the other ways
 * to reach us. Fill in either one and the whole site switches over:
 *   - whatsappNumber → buttons open WhatsApp with a prefilled message
 *   - email          → buttons open the visitor's email app (used when no WhatsApp number)
 */
export const site = {
  name: "Rebuilt Pixel",
  legalName: "Rebuilt Pixel", // TODO: registered business name, if different
  tagline: "AI, software and cloud. Built properly. Explained plainly.",
  description:
    "Rebuilt Pixel is an AI and technology services company. We build AI assistants and automations, websites and apps, data and machine-learning systems, and the cloud setup that keeps them running.",
  founder: "Ronit Jaiswal",
  /** Digits only, with country code, no plus sign. Example: "919876543210". */
  whatsappNumber: "", // TODO: [+91XXXXXXXXXX]
  email: "", // TODO: [EMAIL]
  city: "", // TODO: [CITY]
  country: "India",
  github: "https://github.com/Ronitjaiswal1",
  responseTime: "We reply within one working day.",
  responseTimeShort: "Replies within a working day",
  socials: {
    github: "https://github.com/Ronitjaiswal1",
    linkedin: "", // TODO: [URL]
  },
  locale: "en_IN",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/industries", label: "Industries" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
] as const;

export const footerNav = {
  Explore: [
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/pricing", label: "Pricing" },
    { href: "/process", label: "Process" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  "What we build": [
    { href: "/services#ai", label: "AI solutions" },
    { href: "/services#web", label: "Web and app development" },
    { href: "/services#data", label: "Data and ML" },
    { href: "/services#cloud", label: "Cloud and DevOps" },
    { href: "/demo/studio", label: "Live demo: website concept" },
    { href: "/pitch", label: "Pitch mode" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy policy" },
    { href: "/terms", label: "Terms" },
    { href: "/credits", label: "Image credits" },
  ],
} as const;

/** Honest "how we work" strip, used until there is real proof (reviews, logos). */
export const whatYouGet = [
  "AI assistants grounded in your documents",
  "Automations that save real hours",
  "Websites and Android apps",
  "Computer vision and forecasting",
  "Docker, CI/CD and cloud deploys",
  "Tests and evaluation before launch",
  "You own the code",
] as const;
