import Link from "next/link";
import { ArrowRight, Check, ServiceIcon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { services } from "@/content/services";
import { caseStudyById } from "@/content/case-studies";

/** Four equal cards for the Home page. */
export function ServiceGrid() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2" data-reveal-stagger>
      {services.map((s, i) => (
        <li
          key={s.id}
          className="group relative flex flex-col bg-surface p-6 transition-colors duration-300 hover:bg-sunken sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-12 place-items-center rounded-md bg-sunken text-ink transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
              <ServiceIcon name={s.icon} size={26} />
            </span>
            <span className="num text-step--2 text-muted">0{i + 1}</span>
          </div>
          <h3 className="heading mt-6 text-step-3">{s.name}</h3>
          <p className="mt-3 text-step--1 text-muted">{s.short}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {s.includes.map((x) => (
              <li key={x} className="chip text-step--2">
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-step--1 font-semibold">{s.pricing}</p>
          <Link
            href={`/services#${s.id}`}
            className="link-arrow mt-auto pt-6 text-step--1 after:absolute after:inset-0"
          >
            <span>
              Learn more<span className="sr-only"> about {s.name.toLowerCase()}</span>
            </span>
            <ArrowRight size={16} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Detailed list for the Services page. */
export function ServiceDetailList() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {services.map((s, i) => {
        const proof = s.proof.map(caseStudyById).filter((c) => c !== undefined);
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className="grid scroll-mt-28 gap-6 py-12 md:grid-cols-12 md:gap-10 md:py-16"
            data-reveal
          >
            <div className="md:col-span-5">
              <span className="grid size-14 place-items-center rounded-md bg-sunken text-ink">
                <ServiceIcon name={s.icon} size={30} />
              </span>
              <p className="num mt-6 text-step--1 text-muted">0{i + 1}</p>
              <h2 id={`${s.id}-title`} className="display mt-3 text-step-4">
                {s.name}
              </h2>
              <p className="mt-4 text-step-1 text-muted">{s.short}</p>
            </div>
            <div className="md:col-span-7 md:pt-8">
              <p className="measure text-step-0">{s.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.includes.map((x) => (
                  <li key={x} className="chip">
                    {x}
                  </li>
                ))}
              </ul>
              <h3 className="eyebrow mt-8">What you get</h3>
              <ul className="mt-4 space-y-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-step--1">
                    <Check className="mt-0.5 shrink-0 text-accent-text" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              {proof.length ? (
                <p className="mt-6 text-step--1 text-muted">
                  Related work:{" "}
                  {proof.map((c, k) => (
                    <span key={c.id}>
                      {k > 0 ? ", " : ""}
                      <Link href={`/work#${c.id}`} className="underline underline-offset-4">
                        {c.title}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="text-step--1">
                  <span className="text-muted">Price: </span>
                  <span className="font-semibold">{s.pricing}</span>
                </p>
                {s.cta.kind === "plans" ? (
                  <Link href="/pricing" className="btn btn-primary btn-sm">
                    <span>{s.cta.label}</span>
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <WhatsAppButton size="sm" variant="secondary" intent={{ type: "service", service: s.name }}>
                    {s.cta.label}
                  </WhatsAppButton>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
