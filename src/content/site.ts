/**
 * Homepage content, copied verbatim from the Figma frame "metamind Option 3".
 * Items marked OWNER in docs/owner-decisions.md still need owner confirmation.
 */

/** In-page anchors used until the matching standalone pages exist (see docs/owner-decisions.md). */
export const routes = {
  home: "#top",
  about: "#about",
  services: "#capabilities",
  products: "#products",
  industries: "#industries",
  tiers: "#model-tiers",
  blog: "#insights",
  faq: "#faq",
  contact: "#contact",
} as const;

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const services = [
  "AI & Machine Learning",
  "LLM Integration",
  "Intelligent Automation",
  "Software Product Development",
  "Digital Transformation",
  "Cyber Security",
];

export const productLinks = [
  { label: "AyushCare", tag: "Health", tone: "mint" },
  { label: "WorkFusion HRMS", tag: "HR", tone: "lavender" },
  { label: "DMS", tag: "Docs", tone: "cyan" },
] as const;

export const nav: NavItem[] = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Services", href: routes.services, children: services.map((label) => ({ label, href: routes.services })) },
  { label: "Products", href: routes.products, children: productLinks.map((p) => ({ label: p.label, href: routes.products })) },
  { label: "Blog", href: routes.blog },
];

export const hero = {
  eyebrow: "Making your life easier",
  title: ["Applied AI, delivered", "with evidence — not", "just demonstrations."],
  body: "AI Lab India designs, builds and operates production AI systems across eight industries — routed to the right model for the job, delivered through a method that proves value before it scales.",
  primary: { label: "Explore Our Solutions", href: routes.services },
  secondary: { label: "Talk to Our Experts", href: routes.contact },
};

export const impact = {
  title: "Innovation Meets Intelligence",
  subtitle: "Engineered for impact",
  stats: [
    { value: "6", label: "Industries", note: "we serve" },
    { value: "3", label: "AI model tiers", note: "one method" },
    { value: "5", label: "Delivery stages", note: "evidence before scale" },
    { value: "3", label: "AI products", note: "AyushCare · HRMS · DMS" },
  ],
};

export const industries = [
  { slug: "healthcare", title: "Healthcare", body: "Clinical decision support, medical imaging and patient-flow AI built for accuracy and compliance.", alt: "Clinician holding a smartphone" },
  { slug: "fintech", title: "FinTech & BFSI", body: "Fraud detection, credit scoring and intelligent KYC that cut risk while speeding up decisions.", alt: "Financial candlestick chart on a dark screen" },
  { slug: "cybersecurity", title: "Cybersecurity", body: "AI-driven threat detection and anomaly monitoring that protect your systems, data and users.", alt: "Close-up of a glowing circuit board" },
  { slug: "manufacturing", title: "Engineering & Industrial AI", body: "Predictive maintenance, visual quality inspection and process optimisation on the factory floor.", alt: "Engineer working with industrial equipment" },
  { slug: "agritech", title: "AgriTech", body: "Crop-health analytics, yield forecasting and advisory AI that reach farmers in their own language.", alt: "Farm field" },
  { slug: "government", title: "Government & Public Sector", body: "Sovereign, multilingual AI for citizen services and defence-adjacent work, deployable air-gapped.", alt: "Government building" },
  { slug: "retail", title: "Retail & E-commerce", body: "Demand forecasting, personalised recommendations and conversational commerce that lift revenue.", alt: "Retail shopping scene" },
  { slug: "logistics", title: "Logistics & Supply Chain", body: "Route optimisation, warehouse vision and inventory intelligence for faster, leaner operations.", alt: "Warehouse and logistics operations" },
  { slug: "education", title: "Education & EdTech", body: "Adaptive learning, AI tutors and assessment analytics that personalise every learner’s journey.", alt: "Student learning with a laptop" },
];

export const whyTiles = [
  { icon: "why-applied", title: "Applied, not theoretical", body: "Every engagement runs on evidence, not demos — a pilot earns the right to scale." },
  { icon: "why-model-agnostic", title: "Model-agnostic by design", body: "Each task is routed to the right model: global frontier, Indian sovereign or self-hosted." },
  { icon: "why-india-first", title: "India-first, world-ready", body: "Built on India’s sovereign AI ecosystem, delivered with global discipline." },
  { icon: "why-fast-launches", title: "Fast launches", body: "Certified AI engineers take you from discovery workshop to production launch." },
];

export const ribbons = {
  back: [
    { icon: "ribbon-ai-agents", label: "AI Agents" },
    { icon: "ribbon-healthcare-ai", label: "Healthcare AI" },
    { icon: "ribbon-sovereign-ai", label: "Sovereign AI" },
    { icon: "ribbon-document-ai", label: "Document AI" },
    { icon: "ribbon-generative-ai", label: "Generative AI" },
  ],
  front: [
    { icon: "ribbon-machine-learning", label: "Machine Learning" },
    { icon: "ribbon-llm-integration", label: "LLM Integration" },
    { icon: "ribbon-intelligent-automation", label: "Intelligent Automation" },
    { icon: "ribbon-computer-vision", label: "Computer Vision" },
    { icon: "ribbon-data-engineering", label: "Data Engineering" },
  ],
};

export const tiers = [
  {
    n: "01", tier: "Tier 1", title: "Global Frontier", icon: "tier-global", dark: false,
    providers: ["Anthropic", "OpenAI", "Google"],
    body: "Accessed via cloud marketplace for unclassified, enterprise-grade work.",
    bestFor: ["Cloud marketplace", "Enterprise-grade", "Unclassified data"],
  },
  {
    n: "02", tier: "Tier 2", title: "Indian Sovereign", icon: "tier-sovereign", dark: true, badge: "Our default",
    providers: ["BharatGen", "Sarvam"],
    body: "Our default for government, multilingual and defence-adjacent work.",
    bestFor: ["Government", "Multilingual", "Defence-adjacent"],
  },
  {
    n: "03", tier: "Tier 3", title: "Open-Weight", icon: "tier-open-weight", dark: false,
    providers: ["Self-hosted models"],
    body: "Air-gapped, classified-ready deployment where no external call is acceptable.",
    bestFor: ["Air-gapped", "Classified-ready", "No external calls"],
  },
];

export const aboutFeatures = [
  { icon: "feature-decision", label: "AI-powered decision making" },
  { icon: "feature-realtime", label: "Real-time data processing" },
  { icon: "feature-automation", label: "Intelligent automation" },
  { icon: "feature-secure", label: "Secure, compliant platforms" },
];

export const products = [
  { key: "ayushcare", name: "AyushCare", icon: "product-ayushcare", spark: "spark-green", tag: "Healthcare", feature: "AI-assisted care", tone: "mint", body: "AI health platform connecting patients, doctors, AYUSH practitioners, labs, pharmacies and hospitals." },
  { key: "hrms", name: "WorkFusion HRMS", icon: "product-hrms", spark: "spark-violet", tag: "HR & Workforce", feature: "AI workforce insights", tone: "lavender", body: "People, attendance, payroll and performance in one platform." },
  { key: "dms", name: "DMS", icon: "product-dms", spark: "spark-cyan", tag: "Document Management", feature: "AI search & auto-tagging", tone: "cyan", body: "Capture, organise and find any document in seconds." },
] as const;

export const capabilities = [
  { n: "01", title: "Applied R&D", art: "capability-applied-rd", body: "Turning foundation models into vertical-specific, evidence-tested capability: fine-tuning, retrieval and agentic layers, evaluation harnesses, domain guardrails.", chips: ["Fine-tuning", "Retrieval (RAG)", "Agentic layers", "Evaluation", "Guardrails"], artAlt: "Diagram of an AI stack: foundation model, fine-tuning, retrieval and agentic layer, with guardrails and evaluation" },
  { n: "02", title: "Vertical Delivery", art: "capability-vertical-delivery", body: "Dedicated delivery pods pair domain specialists with engineers, using one shared method across every industry we serve.", chips: ["Delivery pods", "Domain specialists", "AI engineers", "One shared method"], artAlt: "Diagram of a delivery pod linking domain specialists with engineers" },
  { n: "03", title: "Platform & Governance", art: "capability-platform-governance", body: "A reusable evaluation harness, monitoring and renewal engine, plus India-governed oversight — so capability compounds instead of resetting each time.", chips: ["Evaluation harness", "Monitoring", "Renewal engine", "India-governed"], artAlt: "Chart of an evaluation score rising over time under monitoring" },
];

/** Figma placeholders. Rendered only in draft preview (see src/lib/flags.ts). */
export const testimonials = {
  featured: { quote: "[Client quote — two or three lines on the outcome Metamind delivered: what changed, how fast, and why it mattered to the team.]", name: "[Client name]", role: "[Role, Company]", initials: "CN", project: "[Project / product]" },
  cards: [
    { quote: "[Short client quote — one or two lines about results or the working experience.]", name: "[Client name]", role: "[Role, Company]", initials: "CN", tone: "brand" },
    { quote: "[Short client quote — one or two lines about results or the working experience.]", name: "[Client name]", role: "[Role, Company]", initials: "CN", tone: "violet" },
  ],
  logos: 5,
};

export const faqs = [
  { q: "What AI and data analytics solutions do you offer?", a: "We work across machine learning, LLM integration, computer vision, intelligent automation and data engineering — shaped around your business and industry-specific requirements." },
  { q: "Can you build custom software products?", a: "Yes. Alongside custom solutions, we build and run our own AI-powered products — AyushCare for digital health, WorkFusion HRMS and our DMS for document management." },
  { q: "Which industries do you serve?", a: "Healthcare, FinTech & BFSI, cybersecurity, engineering & industrial, agritech, government, retail & e-commerce, logistics and education." },
  { q: "Which AI models do you use?", a: "We are model-agnostic. Each task is routed to the right tier — global frontier, Indian sovereign, or self-hosted open-weight — instead of betting your data on one vendor." },
  { q: "How do you keep our data secure?", a: "Sensitive work can run on Indian sovereign models or fully self-hosted, air-gapped deployments where no external call is acceptable, with India-governed oversight." },
  { q: "How do we start a project?", a: "Every engagement follows one method: teach, baseline, pilot, evidence, then scale. A pilot earns the right to grow — or we say so honestly." },
];

export const interests = ["AI solution", "AyushCare", "WorkFusion HRMS", "DMS"];

export const nextSteps = ["Discovery workshop", "Baseline & pilot", "Evidence, then scale"];

/** Figma content; not yet confirmed as approved articles. Draft preview only. */
export const posts = {
  featured: { title: "What Makes a Great AI Partner? 7 Questions to Ask", date: "Apr 27, 2026", iso: "2026-04-27", tag: "AI Productivity", image: "/assets/insights/featured.jpg", alt: "Team members joining hands" },
  more: [
    { title: "LLM FAQs: Insights from Metamind Engineers", date: "Apr 27, 2026", iso: "2026-04-27", tag: "AI Solutions", image: "/assets/insights/post-llm-faqs.jpg", alt: "Engineer working at a laptop in an office" },
    { title: "How AI Agents Boost Customer Support ROI", date: "Apr 27, 2026", iso: "2026-04-27", tag: "AI Agents", image: "/assets/insights/post-ai-agents.jpg", alt: "Person using a laptop" },
  ],
};

export const contact = {
  phone: { label: "+91 20 26059659", href: "tel:+912026059659" },
  email: { label: "info@metamindsystem.com", href: "mailto:info@metamindsystem.com" },
  india: "Kothrud, Pune – 411038",
  usa: "TX, USA",
};

/** Social profile URLs are unconfirmed (owner decision). Icons render only when a URL is set. */
export const social: { linkedin: string | null; instagram: string | null } = {
  linkedin: null,
  instagram: null,
};

export const footer = {
  blurb: "Metamind Systems Pvt. Ltd. is an IT company building AI-powered products and custom solutions that help businesses work smarter.",
  company: [
    { label: "About Us", href: routes.about },
    { label: "Careers", href: null },
    { label: "Team", href: null },
    { label: "Blog", href: routes.blog },
    { label: "Contact Us", href: routes.contact },
  ],
  copyright: "© 2026 Metamind Systems Private Limited. All rights reserved.",
};
