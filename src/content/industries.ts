import type { StaticImageData } from "next/image";

export type Industry = {
  id: string;
  name: string;
  line: string;
  needs: string[];
  featured?: { href: string; image: StaticImageData; imageAlt: string };
};

export const industries: Industry[] = [
  {
    id: "retail",
    name: "E-commerce and retail",
    line: "Catch suspicious returns, answer product questions automatically and forecast what to stock.",
    needs: ["Return and fraud checks", "Product Q&A assistant", "Demand forecasting", "Catalog clean-up"],
  },
  {
    id: "healthcare",
    name: "Clinics and healthcare",
    line: "Appointment booking, patient FAQs answered from your own information, and less paperwork for staff.",
    needs: ["Booking and payments", "Patient FAQ assistant", "Document processing", "Secure records"],
  },
  {
    id: "education",
    name: "Education and training",
    line: "Placement portals, course websites and study assistants that answer from your own material.",
    needs: ["Portals with a CMS", "Study and support assistants", "Translation of course material", "Analytics"],
  },
  {
    id: "logistics",
    name: "Logistics and mobility",
    line: "Computer vision on camera feeds, route and fleet dashboards, and forecasts you can plan around.",
    needs: ["Camera analytics", "Fleet dashboards", "Forecasting", "Simulation"],
  },
  {
    id: "finance",
    name: "Finance and professional services",
    line: "Pull data out of documents, match records across systems and automate reports your team builds by hand.",
    needs: ["Document extraction", "Record matching", "Report automation", "Internal assistants"],
  },
  {
    id: "local",
    name: "Local businesses",
    line: "A fast website on a fixed-price plan, enquiries straight to your phone, and simple automations that save hours.",
    needs: ["Business website", "Enquiry handling", "Google Business Profile", "WhatsApp and email automation"],
  },
  {
    id: "startups",
    name: "Startups",
    line: "An MVP, an AI feature or a cloud setup built properly the first time, so you can raise and grow on it.",
    needs: ["MVP builds", "AI features", "CI/CD and cloud", "Technical due diligence"],
  },
];
