import { site } from "@/content/site";
import { mailtoHref } from "@/lib/contact";
import { waHref, waMessages } from "@/lib/whatsapp";
import { GitHubGlyph, Mail, WhatsAppGlyph } from "@/components/ui/icons";

/**
 * Every way to reach us, built from content/site.ts. WhatsApp and email rows
 * appear only once they are filled in; the founder's GitHub is always shown.
 */
export function ContactOptions({ message = waMessages.general() }: { message?: string }) {
  const rows = [
    site.whatsappNumber
      ? { href: waHref(message), label: "WhatsApp", detail: `+${site.whatsappNumber}`, icon: <WhatsAppGlyph />, external: true }
      : null,
    site.email ? { href: mailtoHref(message), label: "Email", detail: site.email, icon: <Mail />, external: false } : null,
    {
      href: site.github,
      label: "GitHub",
      detail: site.github.replace(/^https:\/\//, ""),
      icon: <GitHubGlyph />,
      external: true,
    },
  ].filter((r): r is NonNullable<typeof r> => r !== null);

  return (
    <ul className="grid gap-3">
      {rows.map((r) => (
        <li key={r.label}>
          <a
            href={r.href}
            target={r.external ? "_blank" : undefined}
            rel={r.external ? "noopener noreferrer" : undefined}
            className="card card-interactive flex min-h-14 items-center gap-4 p-4 no-underline"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sunken text-ink">{r.icon}</span>
            <span className="min-w-0">
              <span className="block font-semibold">{r.label}</span>
              <span className="block truncate text-step--1 text-muted">{r.detail}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
