import Image from "next/image";
import Link from "next/link";
import desktop from "@/assets/screens/studio-desktop.jpg";
import galleryPhone from "@/assets/screens/studio-gallery-phone.jpg";
import { ArrowRight, ArrowUpRight, Check } from "@/components/ui/icons";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { services } from "@/content/services";

const serviceName = (id: string) => services.find((s) => s.id === id)?.name ?? id;

function CaseStudyCard({ c, detailed }: { c: CaseStudy; detailed: boolean }) {
  return (
    <article
      id={c.id}
      aria-labelledby={`${c.id}-title`}
      className="flex scroll-mt-28 flex-col rounded-lg border border-line bg-surface p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="tag-concept">{c.context}</span>
        {c.services.map((s) => (
          <span key={s} className="chip text-step--2">
            {serviceName(s)}
          </span>
        ))}
      </div>
      <h3 id={`${c.id}-title`} className="heading mt-5 text-step-3">
        {c.title}
      </h3>
      <p className="mt-3 text-step--1 text-muted">{c.summary}</p>

      <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
        {c.results.map((r) => (
          <div key={r.label} className="bg-bg p-3 sm:p-4">
            <dt className="sr-only">{r.label}</dt>
            <dd className="num font-display text-step-3 leading-none text-accent-text">{r.value}</dd>
            <dd className="mt-2 text-step--2 leading-snug text-muted">{r.label}</dd>
          </div>
        ))}
      </dl>

      {detailed ? (
        <>
          <h4 className="eyebrow mt-7">What was built</h4>
          <ul className="mt-3 space-y-2">
            {c.built.map((b) => (
              <li key={b} className="flex gap-3 text-step--1">
                <Check className="mt-0.5 shrink-0 text-accent-text" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technology">
            {c.stack.map((t) => (
              <li key={t} className="chip text-step--2">
                {t}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <p className="mt-6 text-step--2 text-muted">
        <span className="font-semibold">How to read the numbers: </span>
        {c.caveat}
      </p>

      {c.link ? (
        <a href={c.link.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-auto pt-6 text-step--1">
          {c.link.label}
          <span className="sr-only"> for {c.title} (opens GitHub)</span>
          <ArrowUpRight />
        </a>
      ) : null}
    </article>
  );
}

/** Case studies: the first `limit` on Home, all of them (with details) on /work. */
export function WorkShowcase({ limit, detailed = false }: { limit?: number; detailed?: boolean }) {
  const items = limit ? caseStudies.slice(0, limit) : caseStudies;
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-2" data-reveal-stagger>
        {items.map((c) => (
          <CaseStudyCard key={c.id} c={c} detailed={detailed} />
        ))}
      </div>
      {limit ? (
        <Link href="/work" className="link-arrow mt-8 text-step--1">
          See all {caseStudies.length} projects, with what was built <ArrowRight size={16} />
        </Link>
      ) : null}
    </div>
  );
}

/** The website concept demo (web and app line). */
export function WebsiteConcept() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Link
        href="/demo/studio"
        className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface no-underline lg:col-span-8"
        data-cursor="view"
        data-reveal
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-sunken">
          <div className="absolute inset-0" data-scale-in>
            <Image
              src={desktop}
              alt="Aangan Studio concept: a photography studio home page with a wedding photo and the line 'Weddings, families and the quiet moments in between'"
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              placeholder="blur"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
          <div>
            <span className="tag-concept">Concept design</span>
            <h3 className="heading mt-3 text-step-3">Aangan Studio</h3>
            <p className="mt-1 text-step--1 text-muted">
              A complete small-business website: galleries, packages and booking enquiries
            </p>
          </div>
          <span className="link-arrow text-step--1">
            Try the live demo <ArrowUpRight />
          </span>
        </div>
      </Link>
      <Link
        href="/demo/studio/site#work"
        className="group relative block overflow-hidden rounded-lg border border-line bg-[#f5f0e8] no-underline lg:col-span-4"
        data-cursor="view"
        data-reveal
      >
        <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden">
          <Image
            src={galleryPhone}
            alt="The concept's photo gallery with category filters, on a phone"
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            placeholder="blur"
            className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
        </div>
        <p className="border-t border-line bg-surface p-5 text-step--1">
          <span className="font-semibold">Gallery on a phone.</span>{" "}
          <span className="text-muted">Filters, full-screen viewer, swipe.</span>
        </p>
      </Link>
    </div>
  );
}
