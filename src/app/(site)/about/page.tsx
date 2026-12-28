import { aboutPage } from "@/content/pages";
import Link from "next/link";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { TestimonialPlaceholder } from "@/components/sections/testimonial-placeholder";

export const metadata = pageMeta({ ...aboutPage.meta, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={aboutPage.eyebrow} title={aboutPage.title} intro={aboutPage.intro} />

      <section aria-labelledby="beliefs-title" className="pb-[var(--section-y)]">
        <div className="container-x">
          <h2 id="beliefs-title" className="sr-only">
            What we believe
          </h2>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2" data-reveal-stagger>
            {aboutPage.beliefs.map((b, i) => (
              <li key={b.title} className="bg-surface p-6 sm:p-10">
                <span className="num font-display text-step-2 text-accent-text">0{i + 1}</span>
                <h3 className="heading mt-6 text-step-3">{b.title}</h3>
                <p className="mt-3 measure text-muted">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="who-title" className="section bg-sunken">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">Who you&apos;ll work with</p>
            <h2 id="who-title" className="display mt-4 text-step-5">
              {site.founder ? `Founded by ${site.founder}.` : "One team, start to finish."}
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-7" data-reveal>
            {/* TODO: add the founder's photo and a short personal story (docs/TODO.md). */}
            <p className="measure text-step-1">
              The person you talk to is the person who designs and builds your system. No account managers, no
              hand-offs, no waiting for someone to pass on your message.
            </p>
            <p className="measure">
              Our founder has built applied AI and software across research and production: computer vision for
              traffic analysis during a research internship at IIT Bombay, a multilingual entity-resolution
              pipeline for the Amazon ML Challenge 2026 with a team of four, image forensics for e-commerce returns,
              English-to-Hindi document translation, the production website of the Training &amp; Placement Cell at
              the University of Delhi&apos;s Faculty of Technology (with a team), and a privacy-first Android app.
            </p>
            <p className="measure text-muted">{aboutPage.honesty}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/work" className="btn btn-primary btn-sm">
                <span>See the work</span>
              </Link>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <span>GitHub</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Client feedback" className="section">
        <div className="container-x max-w-3xl">
          <TestimonialPlaceholder />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
