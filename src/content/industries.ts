/**
 * Industry pages. Names, photos and the opening text are the approved homepage cards (`industries` in site.ts).
 * The headlines and use cases were drafted for these pages (2026-12-31) from those cards and the service pages:
 * they say what can be built, never what a client achieved. Awaiting the owner's approval (docs/owner-decisions.md, 25).
 * Kept apart from site.ts so this copy is not bundled into client components.
 */
import type { industries, products, services, trackRecord } from "./site";

type UseCase = { title: string; body: string };
type IndustryPage = {
  /** For the browser title, where the menu name reads badly after "AI for". */
  seoName?: string;
  title: string;
  description: string;
  useCases: UseCase[];
  services: (typeof services)[number]["href"][];
  products: (typeof products)[number]["key"][];
  /** Track record cards that name this field or show one of the use cases. */
  record: (typeof trackRecord.cards)[number]["key"][];
};

export const industriesOverview = {
  seo: {
    title: "Industries We Serve | Metamind Systems",
    description: "Applied AI for nine industries: healthcare, FinTech, cybersecurity, engineering, agriculture, government, retail, logistics and education.",
  },
  title: "Applied AI Built for Every Sector, Delivered With Evidence",
  body: "Production AI for the sectors where accuracy, compliance and scale matter most, shaped by domain experts and measured against real outcomes.",
};

/** From the FAQ answer "How do we start a project?" in site.ts. */
export const industrySteps = [
  { title: "Discovery workshop", body: "We agree one problem worth solving and how to measure it." },
  { title: "Baseline & pilot", body: "We record today’s baseline and run a short pilot." },
  { title: "Evidence, then scale", body: "You see the results against the baseline before deciding whether to scale." },
];

export const industryPages: Record<(typeof industries)[number]["slug"], IndustryPage> = {
  healthcare: {
    title: "Healthcare AI that keeps the doctor in the loop",
    description: "AI-assisted triage, clinical summaries and connected care from Metamind Systems, with doctor-in-the-loop safeguards.",
    useCases: [
      { title: "AI-assisted triage", body: "Sorts incoming cases by the information provided, so clinical staff can see what may need attention first. The doctor makes the decision." },
      { title: "Clinical summaries", body: "Turns long notes and histories into short summaries for a clinician to check before using." },
      { title: "Connected care", body: "Links records and systems so care teams work from the same information, designed around India’s digital health standards." },
      { title: "Medical document AI", body: "Reads forms, reports and records, extracts the details and passes unclear ones to a person." },
    ],
    services: ["/services/llm-integration", "/services/ai-machine-learning", "/services/intelligent-automation"],
    products: ["dms", "hrms"],
    record: ["mou"],
  },
  fintech: {
    title: "Financial AI with an audit trail behind every decision",
    description: "Fraud detection, document-heavy KYC and credit analytics from Metamind Systems, with audit trails regulators can follow.",
    useCases: [
      { title: "Fraud detection", body: "Flags unusual transactions and patterns for your team to investigate." },
      { title: "KYC document processing", body: "Reads identity and business documents, extracts the details, applies your rules and sends exceptions to the right person." },
      { title: "Credit analytics", body: "Brings the data behind a credit decision together and scores it with models tested against how you decide today." },
      { title: "Audit trails", body: "Keeps a record of each step, so your reviewers and regulators can follow how a result was reached." },
    ],
    services: ["/services/ai-machine-learning", "/services/intelligent-automation", "/services/cyber-security"],
    products: ["dms", "hrms"],
    record: [],
  },
  cybersecurity: {
    title: "See threats early, across your systems and the web",
    description: "AI-driven threat monitoring, phishing and fake-website detection and anomaly alerts from Metamind Systems.",
    useCases: [
      { title: "Threat monitoring", body: "Watches the web, social media and your own systems for signs of attack." },
      { title: "Phishing and fake-website detection", body: "Finds sites and campaigns that impersonate your organisation, so you can act on them." },
      { title: "Anomaly alerts", body: "Spots unusual activity in logs and transactions and alerts your team." },
      { title: "Vendor verification", body: "Checks that vendors and third parties are who they say they are." },
    ],
    services: ["/services/cyber-security", "/services/ai-machine-learning", "/services/e-governance"],
    products: ["vaarta", "dms"],
    record: ["kumbh", "mou"],
  },
  manufacturing: {
    seoName: "Engineering & Industry",
    title: "AI for plants, utilities and the people who run them",
    description: "Predictive maintenance, visual quality inspection and process optimisation from Metamind Systems for plants, utilities and manufacturing.",
    useCases: [
      { title: "Predictive maintenance", body: "Learns from equipment data to warn your team when a machine may need attention." },
      { title: "Visual quality inspection", body: "Uses computer vision to read images from the production line and flag possible defects." },
      { title: "Process optimisation", body: "Analyses process data to show where time, material or energy could be saved." },
    ],
    services: ["/services/ai-machine-learning", "/services/intelligent-automation", "/services/digital-transformation"],
    products: ["hrms", "dms"],
    record: [],
  },
  agritech: {
    title: "Crop insight that speaks the farmer’s language",
    description: "Crop-health analytics, yield forecasting and advisory assistants in Indian languages from Metamind Systems.",
    useCases: [
      { title: "Crop-health analytics", body: "Uses image analysis to help spot signs of crop stress for a closer look." },
      { title: "Yield forecasting", body: "Combines past and current data to estimate the harvest and support planning." },
      { title: "Advisory assistants", body: "Answer farmers’ questions in their own language, by text or voice, from sources you approve." },
    ],
    services: ["/services/ai-machine-learning", "/services/llm-integration", "/services/software-product-development"],
    products: [],
    record: [],
  },
  government: {
    title: "Sovereign, multilingual AI for public services",
    description: "Sovereign, multilingual AI for citizen services, records and large public events from Metamind Systems, deployable fully air-gapped.",
    useCases: [
      { title: "Citizen services", body: "Portals and multilingual assistants that help people find information and complete requests." },
      { title: "Records digitisation", body: "Turns paper and land records into searchable digital data." },
      { title: "Large public events", body: "Systems for monitoring, lost and found, and on-ground coordination at large gatherings." },
      { title: "Air-gapped deployment", body: "Runs AI entirely inside your own network, with no call to any outside service." },
    ],
    services: ["/services/e-governance", "/services/llm-integration", "/services/cyber-security"],
    products: ["dms", "vaarta"],
    record: ["kumbh", "land"],
  },
  retail: {
    title: "Forecast demand and recommend the right products",
    description: "Demand forecasting, personalised recommendations and conversational commerce from Metamind Systems for retail and e-commerce.",
    useCases: [
      { title: "Demand forecasting", body: "Estimates what will sell and when, to support buying and stock decisions." },
      { title: "Personalised recommendations", body: "Suggests products based on what each shopper views and buys." },
      { title: "Conversational commerce", body: "Chat assistants that answer product questions and guide shoppers to the right item." },
    ],
    services: ["/services/ai-machine-learning", "/services/llm-integration", "/services/software-product-development"],
    products: ["miniErp", "hrms"],
    record: [],
  },
  logistics: {
    title: "Smarter routes, clearer warehouses, better-planned stock",
    description: "Route optimisation, warehouse vision and inventory intelligence from Metamind Systems for logistics and supply chains.",
    useCases: [
      { title: "Route optimisation", body: "Plans delivery routes around your vehicles, stops and time limits." },
      { title: "Warehouse vision", body: "Uses computer vision to help count, locate and check goods." },
      { title: "Inventory intelligence", body: "Forecasts stock needs and highlights items running low or sitting too long." },
    ],
    services: ["/services/ai-machine-learning", "/services/intelligent-automation", "/services/software-product-development"],
    products: ["hrms", "miniErp"],
    record: [],
  },
  education: {
    title: "Learning that adapts to every student",
    description: "Adaptive learning, AI tutors, assessment analytics and Gen AI training from Metamind Systems for education and EdTech.",
    useCases: [
      { title: "Adaptive learning", body: "Adjusts content and pace to how each learner is progressing." },
      { title: "AI tutors", body: "Assistants that explain and answer questions from your own course material." },
      { title: "Assessment analytics", body: "Shows teachers where learners are doing well and where they need help." },
      { title: "Gen AI training", body: "Hands-on training that helps teams use Gen AI in their daily work." },
    ],
    services: ["/services/llm-integration", "/services/ai-machine-learning", "/services/digital-transformation"],
    products: ["dms", "hrms"],
    record: ["training"],
  },
};
