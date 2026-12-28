import { siteUrl, absoluteUrl } from "@/lib/site-url";
import { contactChannel, contactHref } from "@/lib/contact";
import { waMessages } from "@/lib/whatsapp";
import { QrCode } from "./qr-code";

/** Two QR codes: the website, and the active contact channel (or the contact page). */
export function ContactQr({ size = 132, dark = false }: { size?: number; dark?: boolean }) {
  const contact = {
    whatsapp: { label: "Scan to chat on WhatsApp", caption: "Chat on WhatsApp" },
    email: { label: "Scan to email us", caption: "Email us" },
    page: { label: "Scan to open the contact page", caption: "Start a project" },
  }[contactChannel];
  const items = [
    { value: siteUrl, label: "Scan to open the website", caption: "Open on your phone" },
    {
      value: contactChannel === "page" ? absoluteUrl("/contact/") : contactHref(waMessages.general()),
      ...contact,
    },
  ];
  return (
    <div className="flex flex-wrap gap-6">
      {items.map((it) => (
        <figure key={it.caption} className="m-0 text-center">
          <div className={`inline-block rounded-lg p-2 ${dark ? "bg-white" : "border border-line bg-white"}`}>
            <QrCode value={it.value} label={it.label} size={size} />
          </div>
          <figcaption className="mt-2 text-step--1 font-semibold">{it.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
