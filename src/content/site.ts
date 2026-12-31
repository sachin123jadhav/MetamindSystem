/**
 * Shared and homepage content. Copy is verbatim from "Metamind website content – designer copy.docx"
 * (2026-12-30), except the company name (always "Metamind Systems") and the products, which follow the owner's later product list; `partnership`, `kumbh` and `customers` come from the live site; inner-page copy is in pages.ts. Open questions: docs/owner-decisions.md.
 */

/** Section links start with "/" so they also work from the inner pages. */
export const routes = {
  home: "/",
  /** Same address as on the live site, so existing links keep working. */
  about: "/about",
  services: "/services",
  products: "/products",
  industries: "/industries",
  industry: (slug: string) => `/industries/${slug}`,
  blog: "/#insights",
  /** Same address as on the live site, so existing links keep working. */
  contact: "/contact",
  /** Straight to the form: "Talk to Our Experts", "Book a Demo". */
  contactForm: "/contact#contact-form",
  team: "/team",
  /** Same address as on the live site, so existing links keep working. */
  kumbh: "/kumbh2025",
  /** Same address as on the live site, so existing links keep working. */
  landRecords: "/digital-mapping",
  careers: "/careers",
  privacy: "/privacy-policy",
  terms: "/terms-of-use",
} as const;

type NavLink = { label: string; href: string };
export type NavItem = NavLink & {
  children?: readonly NavLink[];
  /** Prominent link at the foot of the dropdown. */
  all?: NavLink;
};

export const services = [
  { label: "AI & Machine Learning", href: "/services/ai-machine-learning" },
  { label: "LLM Integration", href: "/services/llm-integration" },
  { label: "Intelligent Automation", href: "/services/intelligent-automation" },
  { label: "Software Product Development", href: "/services/software-product-development" },
  { label: "Digital Transformation", href: "/services/digital-transformation" },
  { label: "Cyber Security", href: "/services/cyber-security" },
  { label: "e-Governance", href: "/services/e-governance" },
] as const;

export const productLinks = [
  { label: "WorkFusion HRMS", href: "/products/workfusion-hrms", tag: "HR", tone: "lavender" },
  { label: "Vaarta", href: "/products/vaarta", tag: "Comms", tone: "mint" },
  { label: "DMS", href: "/products/dms", tag: "Docs", tone: "cyan" },
  { label: "Mini ERP", href: "/products/mini-erp", tag: "ERP", tone: "periwinkle" },
] as const;

export const industries = [
  { slug: "healthcare", title: "Healthcare", body: "AI-assisted triage, clinical summaries and connected care, built with doctor-in-the-loop safeguards and India’s digital health standards.", alt: "Clinician holding a smartphone" },
  { slug: "fintech", title: "FinTech & BFSI", body: "Fraud detection, document-heavy KYC and credit analytics that cut risk and speed up decisions, with audit trails regulators can follow.", alt: "Financial candlestick chart on a dark screen" },
  { slug: "cybersecurity", title: "Cybersecurity", body: "AI-driven threat monitoring, phishing and fake-website detection, and anomaly alerts that protect your systems, data and users.", alt: "Close-up of a glowing circuit board" },
  { slug: "manufacturing", title: "Engineering & Industrial AI", body: "Predictive maintenance, visual quality inspection and process optimisation for plants, utilities and manufacturing.", alt: "Engineer working with industrial equipment" },
  { slug: "agritech", title: "AgriTech", body: "Crop-health analytics, yield forecasting and advisory assistants that speak to farmers in their own language.", alt: "Farm field" },
  { slug: "government", title: "Government & Public Sector", body: "Sovereign, multilingual AI for citizen services, records and large public events, deployable fully air-gapped.", alt: "Parliament chamber with rows of seats" },
  { slug: "retail", title: "Retail & E-commerce", body: "Demand forecasting, personalised recommendations and conversational commerce that lift conversion and cut stock-outs.", alt: "Retail shopping scene" },
  { slug: "logistics", title: "Logistics & Supply Chain", body: "Route optimisation, warehouse vision and inventory intelligence for faster, leaner operations.", alt: "Warehouse and logistics operations" },
  { slug: "education", title: "Education & EdTech", body: "Adaptive learning, AI tutors, assessment analytics and Gen AI training that personalise every learner’s journey.", alt: "Apple on a stack of books beside coloured pencils" },
] as const;

export const nav: NavItem[] = [
  { label: "Home", href: routes.home },
  {
    label: "About Us",
    href: routes.about,
    children: [
      { label: "About Us", href: routes.about },
      { label: "Team", href: routes.team },
    ],
  },
  {
    label: "Industries",
    href: routes.industries,
    children: industries.map(({ title, slug }) => ({ label: title, href: routes.industry(slug) })),
    all: { label: "All Industries", href: routes.industries },
  },
  { label: "Services", href: routes.services, children: services, all: { label: "All Services", href: routes.services } },
  { label: "Products", href: routes.products, children: productLinks.map(({ label, href }) => ({ label, href })), all: { label: "All Products", href: routes.products } },
  { label: "Blog", href: routes.blog },
];

export const hero = {
  eyebrow: "Applied Metamind AI Lab · Pune, India",
  title: ["Applied AI, delivered with evidence —", "not just demonstrations."],
  body: "Metamind Systems designs, builds and runs production AI for government, healthcare and enterprise across nine industries. Every task goes to the right model, whether global, Indian sovereign or self-hosted, and every pilot is measured against a baseline before it scales.",
  primary: { label: "Explore Our Services", href: routes.services },
  secondary: { label: "Talk to Our Experts", href: routes.contactForm },
  cards: [
    { key: "ml", title: "Machine Learning", note: "Predictive models", href: "/services/ai-machine-learning" },
    { key: "health", title: "Healthcare AI", note: "Clinical insights & triage", href: "/industries/healthcare" },
    { key: "data", title: "Data Engineering", note: "Pipelines at scale", href: "/services/ai-machine-learning" },
    { key: "cyber", title: "Cyber Security", note: "Threat monitoring", href: "/services/cyber-security" },
  ] as const,
};

export const impact = {
  title: "Innovation Meets Intelligence",
  subtitle: "Engineered for impact",
  stats: [
    { value: "9", label: "Industries", note: "we serve" },
    { value: "3", label: "AI model tiers", note: "one method" },
    { value: "5", label: "Delivery stages", note: "evidence before scale" },
    { value: "3", label: "AI products", note: "AyushCare · WorkFusion HRMS · DMS" },
  ],
};

/** Copy and images from the live site's homepage (metamindsystem.com), taken 2026-12-31 at the owner's request. */
export const partnership = {
  chip: "About Us",
  title: ["Empowering Innovation", "Through AI and Analytics"],
  body: "Bharat Electronics Limited (BEL - PSU), and Persistent Systems Ltd have signed a tripartite MoU with Metamind Systems Pvt. Ltd. to jointly develop and deliver innovative software products, solutions and service offerings in the domains of Data Analytics, Artificial Intelligence (AI), Machine Learning (ML) and Cyber Security across sectors such as Aerospace & Defence, Healthcare, Telecommunications, Energy, Smart Cities and other technology-driven industries.",
  domains: ["Machine Learning", "Artificial Intelligence", "Data Analytics", "Cyber Security"],
  cta: "About Us",
  photo: { src: "/assets/partnership/mou-signing.jpg", alt: "Metamind Systems and Bharat Electronics representatives at an MoU signing", caption: "Tripartite MoU signing" },
  logos: [
    { src: "/assets/partnership/logo-metamind.png", alt: "Metamind", width: 574, height: 167 },
    { src: "/assets/partnership/logo-bel.png", alt: "Bharat Electronics", width: 622, height: 167 },
    { src: "/assets/partnership/logo-persistent.png", alt: "Persistent", width: 736, height: 167 },
  ],
  reach: {
    title: "Regions of focus",
    body: "The partnership will focus on collaborating and exploring business opportunities in India, the United States (US) and Latin America (LATAM).",
    regions: ["India", "United States", "Latin America"],
  },
  signing: {
    title: "The MoU was signed by",
    people: [
      { name: "Smt Durga G K", role: "Executive Director (Software)", org: "BEL" },
      { name: "Sri Hrishikesh Kinikar", role: "Director", org: "Metamind Systems Private Limited" },
      { name: "Sri Rajesh Gharpure", role: "Chief Delivery Officer", org: "Persistent Systems Limited" },
    ],
    witnesses: "In the presence of Sri Manoj Jain, Chairman & Managing Director and Sri Rajnish Sharma, Director (Bengaluru Complex), BEL.",
  },
};

/** Homepage section, from the live site's homepage (2026-12-31); `eyebrow` and `body` are from its Kumbh page. The full page's copy is `kumbhPage` in pages.ts. */
export const kumbh = {
  eyebrow: "Prayagraj Maha Kumbh Mela 2025",
  title: ["Empowering Kumbh 2025", "with Smart Digital Solutions"],
  body: "Harnessing technology to empower tradition, safety, and efficiency at Kumbh 2025.",
  cta: "Know More",
  /** The video the live site opens in a popup. It belongs to a YouTube news channel; the poster is the owner's own photo. */
  video: { id: "LYimfo_9OZ4", label: "Watch the video", title: "Inauguration of the computerized Khoya-Paya (lost and found) centre", credit: "Video: prayagraj news, YouTube", poster: "/assets/kumbh/lost-found-centre.jpg" },
  photos: [
    { src: "/assets/kumbh/inauguration-1.jpg", alt: "Ribbon cutting at the inauguration of the Khoya-Paya (lost and found) centre at Maha Kumbh" },
    { src: "/assets/kumbh/inauguration-2.jpg", alt: "Guests and officials at the inauguration ribbon" },
    { src: "/assets/kumbh/inauguration-3.jpg", alt: "Guests and officials outside the Khoya-Paya centre" },
  ],
  solutions: [
    { title: "Cyber Threat Mitigation", body: "A multi-layered cybersecurity approach to protect pilgrims, digital platforms, and event integrity.", points: ["Real-time surveillance of websites, social media, and digital assets", "Verify authenticity of vendors and official donation platforms"] },
    { title: "Digital Lost and Found System", body: "A user-friendly platform (mobile app and website) to reunite pilgrims with lost items or loved ones.", points: ["Real-time reporting and search with photo uploads and detailed descriptions", "Centralized updates and coordination with help centers and authorities"] },
    { title: "ICT-Based Sanitation and Tentage Monitoring System", body: "A smart system to maintain hygiene and manage accommodations efficiently.", points: ["Live updates on sanitation, tent occupancy, and cleanliness status", "Automated issue reporting and transparent resource tracking"] },
  ],
};

export const whyTiles = [
  { icon: "why-applied", title: "Applied, not theoretical", body: "Every engagement starts with a baseline and a time-boxed pilot. If the pilot doesn’t beat the baseline, we tell you before you spend more." },
  { icon: "why-model-agnostic", title: "Model-agnostic by design", body: "We aren’t tied to any one AI vendor. Each task goes to a global, Indian sovereign or self-hosted model, based on accuracy, cost and where your data is allowed to go." },
  { icon: "why-india-first", title: "India-first, world-ready", body: "Built for Indian languages, Indian data laws and Indian public systems, and delivered with global discipline from offices in Pune and Texas." },
  { icon: "why-fast-launches", title: "Fast, governed launches", body: "Our AI-assisted engineering process takes you from discovery workshop to production quickly, with a review at every stage." },
];

export const ribbons = {
  back: [
    { icon: "ribbon-ai-agents", label: "AI Agents" },
    { icon: "ribbon-healthcare-ai", label: "Healthcare AI" },
    { icon: "ribbon-sovereign-ai", label: "Sovereign AI" },
    { icon: "ribbon-document-ai", label: "Document AI" },
    { icon: "ribbon-generative-ai", label: "Generative AI" },
    { icon: "ribbon-e-governance", label: "e-Governance" },
  ],
  front: [
    { icon: "ribbon-machine-learning", label: "Machine Learning" },
    { icon: "ribbon-llm-integration", label: "LLM Integration" },
    { icon: "ribbon-intelligent-automation", label: "Intelligent Automation" },
    { icon: "ribbon-computer-vision", label: "Computer Vision" },
    { icon: "ribbon-data-engineering", label: "Data Engineering" },
    { icon: "ribbon-indian-language-ai", label: "Indian Language AI" },
  ],
};

export const tiers = [
  {
    n: "01", tier: "Tier 1", title: "Global Frontier", icon: "tier-global", dark: false,
    providers: ["Anthropic", "OpenAI", "Google"],
    body: "The most capable models available, accessed through enterprise cloud platforms. Best for complex reasoning and analysis on non-sensitive data.",
    bestFor: ["Enterprise workloads", "Unclassified data", "Complex reasoning"],
  },
  {
    n: "02", tier: "Tier 2", title: "Indian Sovereign", icon: "tier-sovereign", dark: true, badge: "Our default",
    providers: ["BharatGen", "Sarvam"],
    body: "Built in India for Indian languages, with data kept in the country. Our default for government, citizen-facing and multilingual work.",
    bestFor: ["Government", "Indian languages", "Data in India"],
  },
  {
    n: "03", tier: "Tier 3", title: "Open-Weight", icon: "tier-open-weight", dark: false,
    providers: ["Self-hosted models"],
    body: "Runs entirely inside your network, with no call to any outside service. For confidential, classified-ready and defence-adjacent work.",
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
  { key: "hrms", href: "/products/workfusion-hrms", name: "WorkFusion HRMS", icon: "product-hrms", spark: "spark-violet", tag: "HR & Workforce", feature: "Smart attendance", tone: "lavender", body: "Attendance, leave, timelogs and payslips in one configurable HR platform, with face and location-based attendance on mobile." },
  { key: "vaarta", href: "/products/vaarta", name: "Vaarta", icon: "product-vaarta", spark: "spark-green", tag: "Secure Communication", feature: "Private by design", tone: "mint", body: "Audio calls, video calls and chat in one app for desktop and mobile. Vaarta runs on your own server, so your organisation’s conversations stay under your control." },
  { key: "dms", href: "/products/dms", name: "DMS", icon: "product-dms", spark: "spark-cyan", tag: "Document Management", feature: "Smart search & tagging", tone: "cyan", body: "Capture, classify and find any document in seconds, in a secure, compliant repository." },
  { key: "miniErp", href: "/products/mini-erp", name: "Mini ERP", icon: "product-mini-erp", spark: "spark-periwinkle", tag: "Business Operations", feature: "All-in-one suite", tone: "periwinkle", body: "HRMS, project management and secure communication combined into one integrated ERP for growing teams, deployable on your own server." },
] as const;

export const capabilities = [
  { n: "01", title: "Applied R&D", art: "capability-applied-rd", body: "We turn general-purpose AI models into dependable tools for one industry and one job: fine-tuning on your domain, connecting models to your own documents and data, building AI agents, and setting the guardrails and tests that keep answers accurate and safe.", chips: ["Fine-tuning", "Retrieval (RAG)", "AI agents", "Evaluation", "Guardrails"], artAlt: "Diagram of an AI stack: foundation model, fine-tuning, retrieval and agentic layer, with guardrails and evaluation" },
  { n: "02", title: "Vertical Delivery", art: "capability-vertical-delivery", body: "Each project is run by a small team that pairs a domain specialist with AI engineers. Every team follows the same proven method, so quality doesn’t depend on which industry you are in.", chips: ["Delivery teams", "Domain specialists", "AI engineers", "One shared method"], artAlt: "Diagram of a delivery pod linking domain specialists with engineers" },
  { n: "03", title: "Platform & Governance", art: "capability-platform-governance", body: "AI quality slips unless someone watches it. Every deployment gets a reusable test suite, live monitoring and re-tuning when results drift, with oversight governed in India.", chips: ["Evaluation suite", "Monitoring", "Re-tuning", "India-governed"], artAlt: "Chart of an evaluation score rising over time under monitoring" },
];

export const trackRecord = {
  /** `tags` are highlights picked out of each card's own text, not extra claims. `href`: the page that says more. */
  cards: [
    { key: "mou", href: "/about#mou", title: "BEL – Persistent – Metamind MoU", tags: ["Defence", "Healthcare", "Telecom", "Energy", "Smart cities"], body: "A three-way MoU with Bharat Electronics Limited and Persistent Systems to build AI, data analytics, machine learning and cyber security solutions for defence, healthcare, telecom, energy and smart cities, for India, the US and Latin America." },
    { key: "training", href: "/services/digital-transformation", title: "Gen AI Skills training for BEL", tags: ["Bengaluru", "Ghaziabad"], body: "We designed and delivered a Gen AI Skills training programme for BEL employees across functions, in Bengaluru and Ghaziabad." },
    { key: "kumbh", href: routes.kumbh, title: "Prayagraj Maha Kumbh 2025", tags: ["Cyber threat monitoring", "AI face matching", "Multilingual support"], body: "Digital solutions for one of the world’s largest gatherings: cyber threat monitoring, a digital lost-and-found system with AI face matching and multilingual support, and ICT-based sanitation and tentage monitoring." },
    { key: "land", href: routes.landRecords, title: "E-Mahabhoomi, Government of Maharashtra", tags: ["Land records", "Digitisation"], body: "Land records digitisation for the Government of Maharashtra, executed together with our sister concern." },
  ] as const,
};

/** Text and logos from the live site's homepage (2026-12-31). Persistent Systems is from the owner's content document; it is not in the live list. */
export const customers = {
  title: ["Some of our Happy Customers", "and Associations"],
  body: "We proudly serve a diverse range of clients across various industries, delivering tailored solutions that drive success. Explore how we’ve helped businesses achieve their goals.",
  /** `fill` is the logo's own background, `scale` its size inside the round frame. */
  list: [
    { name: "Bharat Electronics Limited (BEL)", logo: "/assets/customers/bel.png", fill: "#00aeef", scale: 0.7 },
    { name: "Samarthgad Foundation and Schools", logo: "/assets/customers/samarthgad.png", fill: "#d7c6a8", scale: 0.84 },
    { name: "Kumbh Prayagraj 2025", logo: "/assets/customers/kumbh-2025.png", fill: "#ffffff", scale: 1 },
    { name: "Government of Maharashtra", logo: "/assets/customers/maharashtra.png", fill: "#ffffff", scale: 0.94 },
    { name: "Government of Delhi", logo: "/assets/customers/delhi.png", fill: "#ffffff", scale: 0.7 },
    { name: "Persistent Systems", logo: "/assets/customers/persistent.png", fill: "#ffffff", scale: 0.84 },
  ],
};

/** Figma placeholders. Rendered only in draft preview (see src/lib/flags.ts). */
export const testimonials = {
  featured: { quote: "[Client quote — two or three lines on the outcome Metamind Systems delivered: what changed, how fast, and why it mattered to the team.]", name: "[Client name]", role: "[Role, Company]", initials: "CN", project: "[Project / product]" },
  cards: [
    { quote: "[Short client quote — one or two lines about results or the working experience.]", name: "[Client name]", role: "[Role, Company]", initials: "CN", tone: "brand" },
    { quote: "[Short client quote — one or two lines about results or the working experience.]", name: "[Client name]", role: "[Role, Company]", initials: "CN", tone: "violet" },
  ],
  logos: 5,
};

export const faqs = [
  { q: "What AI and data analytics solutions do you offer?", a: "We build machine learning models, LLM-based assistants and AI agents, document AI, computer vision, intelligent automation and the data pipelines behind them. Common examples are document search, multilingual assistants, fraud and anomaly detection, forecasting and AI-assisted healthcare triage, each shaped around your industry, data and compliance needs." },
  { q: "Can you build custom software products?", a: "Yes. Custom software is where Metamind Systems started: web and mobile applications, SaaS platforms, e-commerce and e-governance systems. Today we build most products in Python with AI built in from the start, and we can also build on our own products, WorkFusion HRMS and DMS, when that is faster for you." },
  { q: "Which industries do you serve?", a: "Healthcare, FinTech and BFSI, cybersecurity, engineering and industrial, agriculture, government and public sector, retail and e-commerce, logistics, and education. Our deepest experience is in government and public-sector work, including with the Government of Maharashtra and in partnership with BEL." },
  { q: "Which AI models do you use?", a: "We use three tiers: global frontier models (such as Anthropic, OpenAI and Google), Indian sovereign models (such as BharatGen and Sarvam), and open-weight models hosted on your own servers. We choose per task based on accuracy, cost, language and where your data may go. For government and multilingual work, Indian sovereign models are our default." },
  { q: "How do you keep our data secure?", a: "You decide where your data may go, and we design within that boundary. For sensitive work we run models on-premise or fully air-gapped, so no data leaves your network. We follow India’s Digital Personal Data Protection Act, use role-based access and audit logs, and keep data in India where required." },
  { q: "How do we start a project?", a: "With a discovery workshop. We agree one problem worth solving and how to measure it, record today’s baseline and run a short pilot. You see the results against the baseline before deciding whether to scale." },
  { q: "Can you run AI on our own servers without the internet?", a: "Yes. Using open-weight models, we can deploy AI entirely inside your data centre or on an air-gapped network, with no calls to any outside service." },
  { q: "Do you work with clients outside India?", a: "Yes. Our office in Texas supports clients in North America, and our MoU with BEL and Persistent Systems also covers Latin America." },
];

export const interests = ["AI solution", "WorkFusion HRMS", "Vaarta", "DMS", "Mini ERP", "e-Governance project", "AI training for teams", "Partnership", "Careers"];

export const nextSteps = ["Discovery workshop", "Baseline & pilot", "Evidence, then scale"];

/** Figma content; not yet confirmed as approved articles. Draft preview only. */
export const posts = {
  featured: { title: "What Makes a Great AI Partner? 7 Questions to Ask", date: "Apr 27, 2026", iso: "2026-04-27", tag: "AI Productivity", image: "/assets/insights/featured.jpg", alt: "Team members joining hands" },
  more: [
    { title: "LLM FAQs: Insights from Metamind Systems Engineers", date: "Apr 27, 2026", iso: "2026-04-27", tag: "AI Solutions", image: "/assets/insights/post-llm-faqs.jpg", alt: "Engineer working at a laptop in an office" },
    { title: "How AI Agents Boost Customer Support ROI", date: "Apr 27, 2026", iso: "2026-04-27", tag: "AI Agents", image: "/assets/insights/post-ai-agents.jpg", alt: "Person using a laptop" },
  ],
};

export const contact = {
  phone: { label: "+91 20 26059659", href: "tel:+912026059659" },
  email: { label: "info@metamindsystem.com", href: "mailto:info@metamindsystem.com" },
  india: "Govind, Plot No. 7C, Sr. No. 91/1, Lane No. 13D, Shree Ganesh Krupa Society, Kothrud, Pune, Maharashtra 411038, India",
  usa: "Texas, USA",
};

/** Social profile URLs are unconfirmed (owner decision). Icons render only when a URL is set. */
export const social: { linkedin: string | null; instagram: string | null } = {
  linkedin: null,
  instagram: null,
};

export const footer = {
  blurb: "Metamind Systems Pvt. Ltd. is a Pune-based applied AI company building AI-powered products, custom software and e-governance solutions for government, PSUs and enterprises.",
  tagline: "Imagine · Inspire · Innovate",
  company: [
    { label: "About Us", href: routes.about },
    { label: "Team", href: routes.team },
    { label: "Careers", href: routes.careers },
    { label: "Contact Us", href: routes.contact },
  ],
  copyright: "© 2026 Metamind Systems Private Limited. All rights reserved.",
};
