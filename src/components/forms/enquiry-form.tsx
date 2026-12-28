"use client";

import { usePathname } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { businessTypes, composeEnquiry, interests, parseEnquiry, type FieldErrors } from "@/lib/enquiry-schema";
import { contactChannel, contactHref } from "@/lib/contact";
import { pageNames } from "@/lib/whatsapp";
import { basePath } from "@/lib/base-path";
import { ContactOptions } from "@/components/sections/contact-options";
import { Check } from "@/components/ui/icons";
import { toast } from "@/components/ui/toast";

type Status = "idle" | "handed-off" | "no-channel";

/**
 * Enquiry form. The site is static (GitHub Pages), so there is no server to
 * post to: the form validates the fields, composes a message and opens it in
 * WhatsApp or the visitor's email app, whichever is configured in
 * content/site.ts. With neither configured, it shows the message ready to copy
 * next to the other ways to reach us.
 */
export function EnquiryForm({
  defaultInterest = "",
  compact = false,
  idPrefix = "enquiry",
}: {
  defaultInterest?: string;
  compact?: boolean;
  idPrefix?: string;
}) {
  const pathname = usePathname();
  const uid = useId();
  const id = (f: string) => `${idPrefix}-${f}`;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [composed, setComposed] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (raw.company_website) {
      // Honeypot filled: pretend success, do nothing.
      setStatus("handed-off");
      return;
    }
    const { data, errors: errs } = parseEnquiry(raw);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
      return;
    }
    const path = (pathname.replace(basePath, "") || "/").replace(/\/$/, "") || "/";
    const message = composeEnquiry(data, pageNames[path] ?? path);
    setComposed(message);

    if (contactChannel === "whatsapp") {
      window.open(contactHref(message), "_blank", "noopener,noreferrer");
      setStatus("handed-off");
    } else if (contactChannel === "email") {
      window.location.href = contactHref(message);
      setStatus("handed-off");
    } else {
      setStatus("no-channel");
    }
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(composed);
      toast("Message copied.", "success");
    } catch {
      toast("Couldn't copy automatically. Select the text and copy it.", "error");
    }
  }

  if (status === "handed-off") {
    return (
      <div className="rounded-lg border border-line bg-surface p-8" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-success text-white">
          <Check size={24} />
        </span>
        <h3 className="heading mt-6 text-step-3">Almost done: press send.</h3>
        <p className="mt-2 text-muted">
          We opened your message in {contactChannel === "whatsapp" ? "WhatsApp" : "your email app"}. Send it and
          we&apos;ll reply within one working day.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={contactHref(composed)}
            target={contactChannel === "whatsapp" ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Open it again</span>
          </a>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStatus("idle")}>
            <span>Edit details</span>
          </button>
        </div>
      </div>
    );
  }

  if (status === "no-channel") {
    return (
      <div className="rounded-lg border border-line bg-surface p-6 sm:p-8" role="status">
        <h3 className="heading text-step-3">Your message is ready.</h3>
        <p className="mt-2 text-muted">Copy it and send it to us through any of these:</p>
        <pre className="mt-5 max-h-56 overflow-auto whitespace-pre-wrap rounded-md bg-sunken p-4 text-step--1">{composed}</pre>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary btn-sm" onClick={copyMessage}>
            <span>Copy message</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStatus("idle")}>
            <span>Edit details</span>
          </button>
        </div>
        <div className="mt-6">
          <ContactOptions message={composed} />
        </div>
      </div>
    );
  }

  const describedBy = (f: keyof FieldErrors, hint?: boolean) =>
    [errors[f] ? id(`${f}-error`) : "", hint ? id(`${f}-hint`) : ""].filter(Boolean).join(" ") || undefined;

  const fieldError = (f: keyof FieldErrors) =>
    errors[f] ? (
      <p id={id(`${f}-error`)} className="field-error">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5" aria-describedby={`${uid}-how`}>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={id("name")} className="field-label">
            Your name
          </label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            className="field"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={id("reply")} className="field-label">
            Email or phone
          </label>
          <input
            id={id("reply")}
            name="reply"
            autoComplete="email"
            required
            className="field"
            aria-invalid={Boolean(errors.reply)}
            aria-describedby={describedBy("reply")}
          />
          {fieldError("reply")}
        </div>
      </div>

      {!compact ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={id("company")} className="field-label">
              Company <span className="font-normal text-muted">(optional)</span>
            </label>
            <input id={id("company")} name="company" autoComplete="organization" className="field" />
          </div>
          <div>
            <label htmlFor={id("business")} className="field-label">
              Industry <span className="font-normal text-muted">(optional)</span>
            </label>
            <select id={id("business")} name="business" className="field" defaultValue="">
              <option value="">Choose one</option>
              {businessTypes.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor={id("interest")} className="field-label">
          Interested in
        </label>
        <select id={id("interest")} name="interest" className="field" defaultValue={defaultInterest}>
          <option value="">Choose one</option>
          {interests.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={id("message")} className="field-label">
          What do you want to build or automate?
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={compact ? 3 : 5}
          required
          className="field"
          placeholder="For example: our support team answers the same 40 questions every day from a PDF manual."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message", true)}
        />
        <p id={id("message-hint")} className="field-hint">
          A rough idea is enough. We&apos;ll ask the rest.
        </p>
        {fieldError("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("company_website")}>Company website</label>
        <input id={id("company_website")} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary">
          <span>
            {contactChannel === "whatsapp"
              ? "Continue in WhatsApp"
              : contactChannel === "email"
                ? "Continue in email"
                : "Prepare my message"}
          </span>
        </button>
        <p id={`${uid}-how`} className="text-step--1 text-muted">
          {contactChannel === "page"
            ? "Nothing is sent from this page; you choose how to send it."
            : "Nothing is sent until you press send."}
        </p>
      </div>
    </form>
  );
}
