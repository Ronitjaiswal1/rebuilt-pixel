/** The four service lines. Order here is the order on the site. */
export type ServiceId = "ai" | "web" | "data" | "cloud";

export type Service = {
  id: ServiceId;
  name: string;
  short: string;
  body: string;
  includes: string[];
  /** Typical deliverables, shown as a checklist on the Services page. */
  deliverables: string[];
  pricing: string;
  /** Icon key from components/ui/icons */
  icon: "spark" | "browser" | "chart" | "cloud";
  cta: { label: string; kind: "plans" | "contact" };
  /** Case-study ids (content/case-studies.ts) that show this capability. */
  proof: string[];
};

export const services: Service[] = [
  {
    id: "ai",
    name: "AI solutions",
    short: "Assistants, document search and automations that do real work.",
    body: "We build AI that is useful on day one: assistants that answer from your own documents and cite their sources, automations that take repetitive work off your team, and AI features added to the software you already run. Every build ships with a test set, so you can see how well it works before you rely on it.",
    includes: ["AI assistants and chatbots", "Search over your documents (RAG)", "Workflow automation", "AI features in existing apps"],
    deliverables: [
      "A working assistant or automation, connected to your data",
      "An evaluation set and a report on how accurate it is",
      "Guardrails: what it will and won't answer",
      "Clear running costs, estimated before we start",
    ],
    pricing: "Custom quote after a free scoping call",
    icon: "spark",
    cta: { label: "Scope an AI project", kind: "contact" },
    proof: ["techdoc", "evidence-engine"],
  },
  {
    id: "web",
    name: "Web and app development",
    short: "Websites, web apps and Android apps, built fast and built to last.",
    body: "From a business website on a fixed-price plan to a full web app with logins, payments and an admin panel, or an Android app. We build on modern, well-supported stacks (Next.js, React, FastAPI, Kotlin), test what we ship, and hand over the code and every login.",
    includes: ["Business websites", "Web apps and dashboards", "Android apps", "Admin panels and CMS"],
    deliverables: [
      "Fast, accessible, mobile-first front end",
      "Back end and database where you need one",
      "Automated tests and a deploy pipeline",
      "Code, domain and accounts in your name",
    ],
    pricing: "Websites from ₹7,999 · apps quoted per project",
    icon: "browser",
    cta: { label: "Compare the website plans", kind: "plans" },
    proof: ["tnp-cell", "tally-tide"],
  },
  {
    id: "data",
    name: "Data and machine learning",
    short: "Computer vision, forecasting, matching and dashboards.",
    body: "When the answer is in your data, we build the model and the pipeline around it: computer vision on camera feeds, forecasting, matching messy records across sources, and dashboards your team will actually open. We measure results on held-out data and tell you plainly what the numbers do and don't mean.",
    includes: ["Computer vision", "Forecasting", "Record matching and data cleaning", "Dashboards and reports"],
    deliverables: [
      "A model trained and validated on your data",
      "A repeatable pipeline, not a one-off notebook",
      "Results on held-out data, with honest caveats",
      "A dashboard or API your team can use",
    ],
    pricing: "Custom quote after a free scoping call",
    icon: "chart",
    cta: { label: "Talk about your data", kind: "contact" },
    proof: ["entity-resolution", "traffic"],
  },
  {
    id: "cloud",
    name: "Cloud and DevOps",
    short: "Deploys, CI/CD, Docker and cloud setup that keep running.",
    body: "We containerise your app, set up automated testing and deployment, and move it to the cloud that fits your budget, from free tiers to Google Cloud Run. Then we keep it patched, backed up and monitored, so a release is a button press, not a weekend.",
    includes: ["Docker and containers", "CI/CD pipelines", "Cloud setup (GCP, Vercel, Hugging Face)", "Maintenance and monitoring"],
    deliverables: [
      "One-command builds with Docker",
      "GitHub Actions for tests and deploys",
      "Secrets, backups and access set up properly",
      "A short runbook your team can follow",
    ],
    pricing: "Fixed quote per setup · monthly care available",
    icon: "cloud",
    cta: { label: "Plan a cloud setup", kind: "contact" },
    proof: ["tnp-cell", "evidence-engine"],
  },
];
