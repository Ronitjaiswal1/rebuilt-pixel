/**
 * Enquiry validation for the client-side form. Hand-written to avoid a schema
 * library for a handful of fields. There is no server: the form composes a
 * message and hands it to WhatsApp or email (see lib/contact.ts).
 */
export const businessTypes = [
  "E-commerce or retail",
  "Clinic or healthcare",
  "Education or training",
  "Logistics or mobility",
  "Finance or professional services",
  "Local business",
  "Startup",
  "Other",
] as const;

export const interests = [
  "AI assistant or chatbot",
  "Workflow automation",
  "Website (Launch, Growth or Signature plan)",
  "Web or Android app",
  "Data, ML or computer vision",
  "Cloud, Docker or CI/CD",
  "Not sure yet",
] as const;

export type Enquiry = {
  name: string;
  reply: string;
  company: string;
  business: string;
  interest: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "";

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const isPhone = (s: string) => {
  const digits = s.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13 && /^[+\d\s()-]+$/.test(s);
};

export function parseEnquiry(input: Record<string, unknown>): { data: Enquiry; errors: FieldErrors } {
  const data: Enquiry = {
    name: clean(input.name, 80),
    reply: clean(input.reply, 120),
    company: clean(input.company, 120),
    business: clean(input.business, 60),
    interest: clean(input.interest, 60),
    message: clean(input.message, 2000),
  };
  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Please tell us your name.";
  if (!isEmail(data.reply) && !isPhone(data.reply)) errors.reply = "Please enter an email address or a phone number.";
  if (data.message.length < 10) errors.message = "Please tell us a little about the project (a sentence or two).";
  if (data.business && !(businessTypes as readonly string[]).includes(data.business)) data.business = "Other";
  if (data.interest && !(interests as readonly string[]).includes(data.interest)) data.interest = "Not sure yet";
  return { data, errors };
}

/** Plain-text message sent by WhatsApp or email. */
export function composeEnquiry(e: Enquiry, page: string): string {
  const details = [
    `Name: ${e.name}`,
    e.company && `Company: ${e.company}`,
    `Reply to: ${e.reply}`,
    e.business && `Industry: ${e.business}`,
    e.interest && `Interested in: ${e.interest}`,
  ].filter(Boolean);
  return [
    "Hi Rebuilt Pixel, I'd like to talk about a project.",
    details.join("\n"),
    e.message,
    `(Sent from the ${page} page)`,
  ].join("\n\n");
}
