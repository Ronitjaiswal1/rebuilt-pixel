"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useClientName } from "@/hooks/use-client-name";
import { waMessages } from "@/lib/whatsapp";
import { contactChannel, contactHref, contactLabel } from "@/lib/contact";
import type { PlanId } from "@/content/plans";
import { ArrowRight, Mail, WhatsAppGlyph } from "./icons";

export type WaIntent =
  | { type: "general" }
  | { type: "plan"; plan: PlanId }
  | { type: "service"; service: string }
  | { type: "custom" }
  | { type: "page"; page: string }
  | { type: "demo" };

export function waMessageFor(intent: WaIntent, client?: string): string {
  switch (intent.type) {
    case "plan":
      return waMessages.plan(intent.plan, client);
    case "service":
      return waMessages.service(intent.service, client);
    case "custom":
      return waMessages.custom(client);
    case "page":
      return waMessages.page(intent.page, client);
    case "demo":
      return waMessages.demo(client);
    default:
      return waMessages.general(client);
  }
}

type Props = {
  intent?: WaIntent;
  children?: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "whatsapp" | "primary" | "secondary" | "accent" | "link";
  icon?: boolean;
  magnetic?: boolean;
};

/**
 * The site's main call to action. It uses whichever contact channel is set in
 * content/site.ts: WhatsApp (prefilled message naming the plan, service or
 * page), else email (same message as the body), else a link to /contact.
 * The default label follows the channel ("Chat on WhatsApp", "Email us",
 * "Start a project").
 */
export function WhatsAppButton({
  intent = { type: "general" },
  children,
  className = "",
  size = "md",
  variant,
  icon = true,
  magnetic = false,
}: Props) {
  const client = useClientName();
  const message = waMessageFor(intent, client || undefined);
  const resolvedVariant = variant ?? (contactChannel === "whatsapp" ? "whatsapp" : "primary");
  const sizeClass = size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : "";
  const cls =
    resolvedVariant === "link" ? `link-arrow ${className}` : `btn btn-${resolvedVariant} ${sizeClass} ${className}`;
  const label = children ?? contactLabel;
  const iconSize = size === "lg" ? 22 : 20;

  if (contactChannel === "page") {
    return (
      <Link href="/contact" className={cls} data-magnetic={magnetic ? "" : undefined} data-cursor="link">
        <span>{label}</span>
        {icon ? <ArrowRight size={iconSize - 2} /> : null}
      </Link>
    );
  }

  const isWa = contactChannel === "whatsapp";
  return (
    <a
      href={contactHref(message)}
      target={isWa ? "_blank" : undefined}
      rel={isWa ? "noopener noreferrer" : undefined}
      className={cls}
      data-magnetic={magnetic ? "" : undefined}
      data-cursor="link"
    >
      {icon ? isWa ? <WhatsAppGlyph size={iconSize} /> : <Mail size={iconSize} /> : null}
      <span>{label}</span>
      <span className="sr-only">{isWa ? " (opens WhatsApp)" : " (opens your email app)"}</span>
    </a>
  );
}

/** Alias with a channel-neutral name, for new code. */
export const ContactButton = WhatsAppButton;
