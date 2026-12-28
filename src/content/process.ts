export type Step = { n: string; title: string; body: string; when: string };

export const steps: Step[] = [
  {
    n: "01",
    title: "Scope",
    when: "Week 0",
    body: "A free call about the problem, your data and your tools. We tell you honestly what's worth building and what isn't.",
  },
  {
    n: "02",
    title: "Proposal",
    when: "Within days",
    body: "A written proposal: what we'll build, how we'll measure it, the timeline, the price and the expected running costs.",
  },
  {
    n: "03",
    title: "Build",
    when: "Weekly demos",
    body: "We build in short cycles and show you a working demo every week. You give feedback; we adjust before it's expensive to change.",
  },
  {
    n: "04",
    title: "Launch",
    when: "Handover",
    body: "We deploy, run the final tests, hand over the code and every login, and walk your team through it. Support starts on launch day.",
  },
];

export const whatWeNeed = [
  "A clear description of the problem, or the work you want to save",
  "Access to sample data or documents (we sign an NDA if needed)",
  "One person on your side who can answer questions each week",
  "Logins or API access for the tools we need to connect",
  "For websites: your logo, photos, text and the details we ask for",
  "Examples of products or sites you like, for direction",
];

export const paymentTerms = [
  "Scope and price confirmed in writing before we start",
  "Paid in milestones: a part to start, the rest as milestones are delivered",
  "UPI or bank transfer, with an invoice for every payment",
  "Third-party costs (hosting, AI usage, domains) billed at actuals, invoice shown",
];
