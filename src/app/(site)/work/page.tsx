import Link from "next/link";
import { workPage } from "@/content/pages";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { WebsiteConcept, WorkShowcase } from "@/components/sections/work-showcase";
import { FinalCta } from "@/components/sections/final-cta";
import { TestimonialPlaceholder } from "@/components/sections/testimonial-placeholder";
import { SectionHeader } from "@/components/ui/section-header";
import { ArrowRight } from "@/components/ui/icons";

export const metadata = pageMeta({ ...workPage.meta, path: "/work" });

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow={workPage.eyebrow} title={workPage.title} intro={workPage.intro} />
      <section aria-label="Projects" className="pb-[var(--section-y)]">
        <div className="container-x">
          <WorkShowcase detailed />
        </div>
      </section>

      <section aria-labelledby="concept-title" className="section bg-sunken">
        <div className="container-x">
          <SectionHeader
            eyebrow="Website concept"
            title="A small-business website you can try on your phone."
            intro="Built like a real client site, because it is one: galleries, packages and a booking enquiry form. It's the kind of site our fixed-price website plans deliver."
            id="concept-title"
            align="split"
            action={
              <Link href="/pricing" className="link-arrow">
                Website plans <ArrowRight />
              </Link>
            }
          />
          <div className="mt-14">
            <WebsiteConcept />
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
