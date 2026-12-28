/**
 * FAQ — each answer handles a common objection. Shown on Home and Pricing, and
 * emitted as FAQPage JSON-LD where shown.
 */
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Do we actually need AI, or is this hype?",
    a: "Often you don't. On the scoping call we look at the work you want to save and tell you honestly whether AI, a plain automation, or a spreadsheet fix is the right tool. We'd rather lose a project than build something that doesn't pay for itself.",
  },
  {
    q: "How do you stop an AI assistant from making things up?",
    a: "We ground it in your own documents and make it cite the passage it used, so every answer can be checked. Before launch we test it against a set of real questions and give you the results, including the ones it gets wrong, and we set rules for what it should refuse to answer.",
  },
  {
    q: "What does a project cost?",
    a: "Business websites have fixed prices: ₹7,999, ₹13,999 or ₹25,000. AI, data and cloud projects depend on scope, so we quote them in writing after a free scoping call. The quote also estimates monthly running costs, such as AI usage and hosting, so there are no surprises later.",
  },
  {
    q: "How long does it take?",
    a: "Websites take 7, 12 or 25 days depending on the plan. A focused AI assistant or automation usually takes two to six weeks; larger ML or app projects are planned in milestones. You see a working demo every week, not only at the end.",
  },
  {
    q: "Is our data safe?",
    a: "We only use the data a project needs, keep it in accounts you control wherever possible, and never use it to train anything outside your project. If your data must not leave your servers, we can use models that run on your own infrastructure.",
  },
  {
    q: "Who owns the code and the accounts?",
    a: "You do. Code goes in your repository and cloud, domain and AI accounts are set up in your name. At handover you get every login plus a short guide to running it.",
  },
  {
    q: "Which AI models and tools do you use?",
    a: "Whatever fits the job and your budget: hosted models from the major providers, open-source models you can run yourself, and classic machine learning where it beats a large model. We explain the trade-offs in plain words before you choose.",
  },
  {
    q: "Can you work with our existing software?",
    a: "Yes. Most of our AI work is adding features to tools a business already uses: a website, a CRM, Google Sheets, a database or an internal app. We connect through their APIs rather than asking you to switch.",
  },
  {
    q: "How do payments work?",
    a: "We split the price into milestones: a part to start, the rest as each milestone is delivered. You can pay by UPI or bank transfer and get an invoice for every payment.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes a support period after launch. After that you can take a monthly care plan for updates, monitoring and small changes, or call us when you need us.",
  },
];
