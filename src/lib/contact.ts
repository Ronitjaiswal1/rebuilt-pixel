import { site } from "@/content/site";
import { waHref } from "@/lib/whatsapp";

/**
 * How visitors reach us, picked from what is filled in at content/site.ts:
 *   whatsappNumber set → WhatsApp; else email set → mailto; else → /contact page.
 */
export type ContactChannel = "whatsapp" | "email" | "page";

export const contactChannel: ContactChannel = site.whatsappNumber ? "whatsapp" : site.email ? "email" : "page";

/** True when a message can be sent straight to us (WhatsApp or email). */
export const hasDirectChannel = contactChannel !== "page";

export function mailtoHref(message: string, subject = "Project enquiry"): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

/** Link that delivers `message` on the active channel; "/contact" when there is none. */
export function contactHref(message: string): string {
  if (contactChannel === "whatsapp") return waHref(message);
  if (contactChannel === "email") return mailtoHref(message);
  return "/contact";
}

export const contactLabel: string = {
  whatsapp: "Chat on WhatsApp",
  email: "Email us",
  page: "Start a project",
}[contactChannel];
