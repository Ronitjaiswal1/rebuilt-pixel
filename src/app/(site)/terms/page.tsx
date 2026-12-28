import Link from "next/link";
import { site } from "@/content/site";
import { plans, domainHostingNote } from "@/content/plans";
import { formatINR } from "@/lib/format";
import { pageMeta } from "@/lib/metadata";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = pageMeta({
  title: "Terms",
  description: "Plain-language terms for Rebuilt Pixel projects: prices, payments, revisions, ownership and support.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="28 December 2026">
      <p>
        These terms apply when you hire {site.name} to build a website, app, AI, data or cloud system. Before we
        start, we confirm the scope, price and timeline in writing (a proposal or plan confirmation, and an invoice).
        If anything in that written confirmation differs from these terms, the written confirmation applies.
      </p>

      <h2>Website plans</h2>
      <ul>
        {plans.map((p) => (
          <li key={p.id}>
            <strong>{p.name}:</strong> {formatINR(p.price)}, {p.pages.toLowerCase()}, {p.deliveryDays}-day delivery,{" "}
            {p.revisions.toLowerCase()}, {p.support.toLowerCase()}.
          </li>
        ))}
      </ul>
      <p>
        {domainHostingNote} Full details are on the <Link href="/pricing">pricing page</Link>. AI, data, cloud and
        custom projects are quoted separately in writing.
      </p>

      <h2>Payments</h2>
      <p>
        Payment is made in milestones: a part to start the work, and the rest as milestones are delivered (for websites, the balance before the site goes live). We accept
        UPI and bank transfer and issue an invoice for every payment. The exact split is confirmed before we start.
      </p>

      <h2>Timelines</h2>
      <p>
        Website delivery times are counted in days from when we receive your content (logo, photos, text and details
        from our checklist). Other projects follow the timeline in their proposal. Delays in content, data access or
        feedback move the delivery date by the same amount.
      </p>

      <h2>Revisions and scope</h2>
      <p>
        Each plan includes a set number of revision rounds. A round is one consolidated list of changes. &ldquo;Unlimited
        revisions within scope&rdquo; on Signature means changes to the agreed pages and features, not new features or
        pages beyond what was agreed. Extra work outside scope is quoted before we do it.
      </p>

      <h2>Ownership</h2>
      <ul>
        <li>Domains, hosting, cloud and AI accounts are set up in your name wherever possible.</li>
        <li>
          Once paid in full, the code, design and content we create for you belong to you. We may show the finished site in our
          portfolio unless you ask us not to.
        </li>
        <li>
          You confirm that you have the right to use the photos, logos and text you send us. Where we supply images,
          we use licensed or free-licence sources.
        </li>
      </ul>

      <h2>AI systems</h2>
      <p>
        AI and machine-learning systems can make mistakes. We test them before launch and share the results, but you
        remain responsible for how their output is used, and we recommend a human check for important decisions.
      </p>

      <h2>Support</h2>
      <p>
        Your support period starts on launch day. During it we fix bugs and make small content edits. Support does not
        include new pages or features, which can be quoted separately.
      </p>

      <h2>Cancellations and refunds</h2>
      <p>
        {/* TODO: confirm the cancellation and refund policy (docs/TODO.md). */}
        If you cancel before we start design work, we refund the advance. After design work begins, the advance covers
        the work done. We will always discuss this with you openly before any decision.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Reach us through the <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
