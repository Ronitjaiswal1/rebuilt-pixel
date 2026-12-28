/**
 * Capability proof: projects built by our founder, Ronit Jaiswal. These are NOT
 * paying-client projects, and the copy says so. Every number keeps the
 * qualifier it was measured under (synthetic, held-out, team, and so on).
 * Source: the project audit in D:\Projects\RESUME_REPORT.md (Dec 2026).
 */
import type { ServiceId } from "./services";

export type CaseStudy = {
  id: string;
  title: string;
  /** Where the work came from: internship, team competition, own product... */
  context: string;
  services: ServiceId[];
  summary: string;
  built: string[];
  results: Array<{ value: string; label: string }>;
  /** Qualifier that must travel with the numbers above. */
  caveat: string;
  stack: string[];
  link?: { href: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "evidence-engine",
    title: "Return Evidence Integrity Engine",
    context: "Founder project · open source",
    services: ["ai", "cloud"],
    summary:
      "Scores the photo a customer sends with an e-commerce return claim, so a human reviewer can spot reused or edited images. It explains every score and never refuses a refund on its own.",
    built: [
      "Five explainable image signals: quality, perceptual-hash reuse, product match, claim consistency and forensics (ELA, noise, EXIF)",
      "A 0–100 risk score, a LOW/MEDIUM/HIGH tier, a recommended action and the top factors behind it",
      "A ₹ impact estimate for the merchant",
      "One Docker image, with GitHub Actions running tests and an image smoke test",
    ],
    results: [
      { value: "362", label: "automated tests" },
      { value: "9/9", label: "correct tiers on a frozen holdout" },
      { value: "0", label: "false auto-approvals" },
    ],
    caveat: "The holdout cases are synthetic and hand-authored. They show the rules behave as designed; they are not a measure of real-world fraud accuracy.",
    stack: ["Python", "FastAPI", "NumPy", "React", "TypeScript", "Docker", "GitHub Actions"],
    link: { href: "https://github.com/Ronitjaiswal1/return-evidence-integrity-engine", label: "View the code" },
  },
  {
    id: "entity-resolution",
    title: "Multilingual business entity resolution",
    context: "Team of four · Amazon ML Challenge 2026",
    services: ["data", "ai"],
    summary:
      "Matched business records across noisy sources in the US, India and France, including names in native Indian scripts and a large share of decoy records.",
    built: [
      "Candidate retrieval with five sparse TF-IDF channels plus multilingual E5 dense embeddings",
      "A 63-feature LightGBM matcher, then a fine-tuned cross-encoder reranker on uncertain pairs",
      "A second-level decision model on top of the stack",
      "140 million candidate pairs scored on a laptop in about 77 minutes",
    ],
    results: [
      { value: "1.73M", label: "records matched" },
      { value: "0.965", label: "public leaderboard F0.5" },
      { value: "0.979", label: "held-out F0.5" },
    ],
    caveat: "Team project. The held-out score is on held-out training records, not test data; the leaderboard score is for the version without the final decision model.",
    stack: ["Python", "scikit-learn", "LightGBM", "Sentence embeddings", "Cross-encoders", "Kaggle GPUs"],
  },
  {
    id: "traffic",
    title: "Traffic Impedance System",
    context: "Research internship · IIT Bombay",
    services: ["data"],
    summary:
      "Turns video from one fixed camera into vehicle speeds (including on curved roads), stops, queues, delay and level of service for traffic engineers.",
    built: [
      "Vehicle detection with a YOLOv8 model fine-tuned on Indian road data, plus ByteTrack tracking",
      "Ground-plane calibration (RANSAC homography) and arc-length speed estimation with a jitter guard",
      "Stop, queue, delay and level-of-service metrics, exported to CSV, JSON and Excel",
      "A Streamlit app, a reproducible benchmark run in CI and a Docker image",
    ],
    results: [
      { value: "1.8–3.9%", label: "speed error (MAPE), synthetic benchmark" },
      { value: "10/10", label: "stops detected at ≤1 px jitter" },
      { value: "31", label: "automated tests" },
    ],
    caveat: "Accuracy is from a synthetic benchmark; validation on real ground-truth video is still to do. Code is private under the internship.",
    stack: ["Python", "YOLOv8", "ByteTrack", "OpenCV", "SciPy", "Streamlit", "Docker"],
  },
  {
    id: "techdoc",
    title: "techdoc: English → Hindi technical documents",
    context: "Founder project · MVP",
    services: ["ai", "data"],
    summary:
      "Upload a page of an English technical document and get it back in Hindi, with the layout rebuilt and every equation preserved exactly.",
    built: [
      "Layout, OCR and formula parsing with PP-StructureV3",
      "Translation with IndicTrans2, masking formulas and code so they come through untouched",
      "A job queue with leases and heartbeats, and a separate worker process",
      "A review screen that maps each source block to its translation, with JSON, Markdown and HTML export",
    ],
    results: [
      { value: "83/83", label: "math spans preserved" },
      { value: "2.0%", label: "character error rate (synthetic pages)" },
      { value: "4", label: "export formats" },
    ],
    caveat: "Batch MVP. OCR and layout accuracy are measured; the quality of the Hindi translation itself has not been measured yet.",
    stack: ["Python", "FastAPI", "PaddleOCR", "IndicTrans2", "Next.js", "KaTeX"],
    link: { href: "https://github.com/Ronitjaiswal1/techdoc", label: "View the code" },
  },
  {
    id: "tnp-cell",
    title: "DU Faculty of Technology Training & Placement Cell website",
    context: "Team project · in production",
    services: ["web", "cloud"],
    summary:
      "The official website of the Training & Placement Cell at the University of Delhi's Faculty of Technology (tnpfot.du.ac.in), used by students, recruiters and placement staff.",
    built: [
      "A Next.js public site and a Strapi 5 headless CMS for events, student profiles, recruiters and branding",
      "A recruiter contact API with validation, rate limiting and a CORS allow-list",
      "Docker builds deployed through Google Cloud Build to Cloud Run, with Cloud SQL and Secret Manager",
    ],
    results: [
      { value: "Live", label: "in production" },
      { value: "15", label: "CMS content types" },
      { value: "12", label: "public pages, CMS-driven" },
    ],
    caveat: "Built as a team with fellow students; code is private to the university.",
    stack: ["Next.js", "React", "Strapi 5", "PostgreSQL", "Docker", "Google Cloud Run"],
  },
  {
    id: "tally-tide",
    title: "Tally Tide",
    context: "Founder product · Android",
    services: ["web"],
    summary:
      "A privacy-first Android app that counts the short videos you watch (YouTube Shorts, Reels, TikTok) and nudges you gently. Everything stays on the phone.",
    built: [
      "An accessibility service that reads screen structure, never content, feeding a tested state machine",
      "Goal reminders, a mindful-pause screen, a home-screen widget and a Quick Settings tile",
      "No internet permission and no account; export to JSON or CSV",
    ],
    results: [
      { value: "274", label: "unit tests" },
      { value: "0", label: "network permissions" },
      { value: "RC", label: "release candidate" },
    ],
    caveat: "YouTube Shorts counting is verified on an emulator; Reels and TikTok rules still need testing on real devices.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "GitHub Actions"],
  },
];

export const caseStudyById = (id: string) => caseStudies.find((c) => c.id === id);
