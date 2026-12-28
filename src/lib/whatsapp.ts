import { site } from "@/content/site";
import { planById, type PlanId } from "@/content/plans";
import { formatINR } from "@/lib/format";

/** Build a WhatsApp click-to-chat link with a prefilled, URL-encoded message. */
export function waHref(message: string): string {
  const number = site.whatsappNumber.replace(/\D/g, "");
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

const hello = (client?: string) => (client ? `Hi Rebuilt Pixel, this is ${client}.` : "Hi Rebuilt Pixel,");

/** Prefilled messages, used for WhatsApp and as the email body. */
export const waMessages = {
  general: (client?: string) => `${hello(client)} I'd like to talk about a project.`,
  plan: (id: PlanId, client?: string) => {
    const plan = planById(id);
    return `${hello(client)} I'm interested in the ${plan.name} website plan (${formatINR(plan.price)}). Can we talk?`;
  },
  service: (serviceName: string, client?: string) =>
    `${hello(client)} I'd like to know more about ${serviceName.toLowerCase()}.`,
  custom: (client?: string) => `${hello(client)} I'd like a quote for a project.`,
  page: (pageName: string, client?: string) =>
    `${hello(client)} I was looking at your ${pageName} page and I'd like to talk about a project.`,
  demo: (client?: string) => `${hello(client)} I just saw the website demo. I'd like something like this.`,
};

/** Page name used by the floating button, keyed by pathname. */
export const pageNames: Record<string, string> = {
  "/": "home",
  "/services": "services",
  "/pricing": "pricing",
  "/work": "work",
  "/industries": "industries",
  "/process": "process",
  "/about": "about",
  "/contact": "contact",
};

export function messageForPath(pathname: string, client?: string): string {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path.startsWith("/demo")) return waMessages.demo(client);
  const name = pageNames[path];
  return name && name !== "home" ? waMessages.page(name, client) : waMessages.general(client);
}
