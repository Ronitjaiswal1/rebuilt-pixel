/**
 * Pitch mode slides, in order: the problem, what we build, proof of work,
 * pricing, how we work, then the next step.
 * `{client}` in any string is replaced with the prospect's name when set.
 */
export const pitch = {
  cover: {
    kicker: "Rebuilt Pixel",
    title: "AI and software that do real work for your business.",
    preparedFor: "Prepared for",
    placeholder: "Company name",
  },
  problem: {
    kicker: "The problem",
    title: "AI is everywhere. Working AI is rare.",
    points: [
      { big: "Demos", small: "look great in meetings, then make things up in front of customers." },
      { big: "Hours", small: "go every week to copying data, sorting documents and answering the same questions." },
      { big: "One person", small: "holds the software together, with no tests and no deploy pipeline." },
    ],
  },
  build: {
    kicker: "What we build",
    title: "Four service lines, one team that ships.",
    points: [
      "AI assistants and automations, grounded in your data",
      "Websites, web apps and Android apps",
      "Computer vision, forecasting and dashboards",
      "Docker, CI/CD and cloud deploys",
      "Tested before launch. The code is yours.",
    ],
  },
  demo: {
    kicker: "Proof of work",
    title: "Systems our founder has already built.",
    body: "Image forensics, multilingual record matching, traffic computer vision and more, each with its numbers and how they were measured.",
    cta: "See all the work",
  },
  plans: {
    kicker: "Pricing",
    title: "Websites at fixed prices. Everything else quoted in writing.",
  },
  process: {
    kicker: "How we work",
    title: "Working demos every week.",
  },
  close: {
    kicker: "Next step",
    title: "Let's start with a free scoping call.",
    body: "Tell us the problem. We'll come back with an approach, a timeline and a written price.",
  },
} as const;
