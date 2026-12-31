/**
 * Inner-page content, copied verbatim from "Metamind website content – designer copy.docx" (2026-12-30),
 * except the company name, which is always "Metamind Systems", the Vaarta and Mini ERP pages, and the Kumbh page (from the live site).
 * Kept apart from site.ts so this copy is not bundled into client components.
 */
import type { Metadata } from "next";
import { contact, routes } from "./site";

type Seo = { title: string; description: string };
export type Action = { label: string; href: string };

export const pageMetadata = ({ seo }: { seo: Seo }): Metadata => ({ title: seo.title, description: seo.description });

export type ServicePageContent = { name: string; icon: string; seo: Seo; title: string; body: string; deliver: string[] };

export const servicePages = {
  aiMachineLearning: {
    name: "AI & Machine Learning",
    icon: "feature-realtime",
    seo: {
      title: "AI & Machine Learning Development Services in India | Metamind Systems",
      description: "Custom machine learning, computer vision and predictive analytics, built on your data, measured against a baseline and deployed on cloud or on-premise.",
    },
    title: "Machine learning that earns its place in production",
    body: "We build models that predict, classify, detect and recommend, trained on your own data and tested against how things work today. Whether you are forecasting demand, spotting fraud or reading images from a production line, each model ships with a clear measure of success and the monitoring to keep it there.",
    deliver: ["Predictive analytics and forecasting", "Computer vision and image analysis", "Anomaly and fraud detection", "Recommendation systems", "Data pipelines and dashboards", "Model monitoring and re-training"],
  },
  llmIntegration: {
    name: "LLM Integration",
    icon: "feature-decision",
    seo: {
      title: "LLM Integration & Generative AI Services | Private and Sovereign LLMs | Metamind Systems",
      description: "Bring large language models into your systems safely. Document assistants, AI agents and document AI on global, Indian sovereign or self-hosted LLMs.",
    },
    title: "Large language models, connected to your business and kept within your rules",
    body: "We connect LLMs to your documents, databases and applications so they answer from your own information, not guesswork. We build assistants that search policies and records, agents that complete multi-step tasks, and interfaces in Indian languages. You choose where the model runs: a global cloud model, an Indian sovereign model, or a private model on your own servers.",
    deliver: ["Assistants over your documents (RAG)", "AI agents and workflow automation", "Multilingual and voice interfaces", "Private and on-premise LLM deployment", "Fine-tuning for your domain", "Guardrails, testing and audit logs"],
  },
  intelligentAutomation: {
    name: "Intelligent Automation",
    icon: "feature-automation",
    seo: {
      title: "Intelligent Process Automation with AI | Metamind Systems",
      description: "Automate document-heavy, repetitive work with AI that reads, checks and routes, with people approving what matters.",
    },
    title: "Automate the routine. Keep people on the decisions.",
    body: "Much of office work is reading forms, checking details and moving information between systems. We automate those steps with AI that extracts data from documents, applies your rules and passes exceptions to the right person. Approvals stay with your staff; the AI does the legwork and keeps a record of every step.",
    deliver: ["Document reading and data extraction", "Workflow and approval automation", "Email and ticket sorting", "Integration with ERP, HRMS and legacy systems", "Human review at key steps", "Process dashboards"],
  },
  softwareProductDevelopment: {
    name: "Software Product Development",
    icon: "why-fast-launches",
    seo: {
      title: "Custom Software & SaaS Product Development, Pune | Metamind Systems",
      description: "AI-native web, mobile and SaaS products built in Python, with a disciplined AI-assisted engineering process from requirements to deployment.",
    },
    title: "Software products built AI-native, from day one",
    body: "We have built HRMS, document management, e-governance and e-commerce platforms for our clients and for ourselves. Today we build products in Python with AI at the core, using an AI-assisted engineering process with reviews at every stage, from business requirements and design through coding, testing and performance testing. The result is faster delivery without cutting corners on quality.",
    deliver: ["SaaS and software products", "Web and mobile applications", "E-commerce platforms", "API and system integration", "Testing and quality assurance", "Cloud and on-premise deployment"],
  },
  digitalTransformation: {
    name: "Digital Transformation",
    icon: "why-model-agnostic",
    seo: {
      title: "Digital Transformation Services for Government & Enterprise | Metamind Systems",
      description: "Move paper and legacy processes to secure digital systems, then add AI. Roadmaps, platforms, data migration and team training.",
    },
    title: "From paper and legacy systems to intelligent operations",
    body: "Transformation fails when technology moves faster than people. We start with the process, digitise it on secure platforms, migrate the data and then add AI where it measurably helps. We also train your teams, as we did with the Gen AI Skills programme for BEL employees, so the change lasts.",
    deliver: ["Process study and roadmap", "Records and document digitisation", "Legacy system modernisation", "Data migration", "Gen AI training for teams", "Change management support"],
  },
  cyberSecurity: {
    name: "Cyber Security",
    icon: "feature-secure",
    seo: {
      title: "AI-Driven Cyber Security & Threat Monitoring | Metamind Systems",
      description: "Threat monitoring, phishing and fake-website detection and security support, backed by our MoU with BEL and Persistent Systems.",
    },
    title: "See threats early, act on them fast",
    body: "We monitor the web, social media and your own systems for signs of attack: fake websites, phishing campaigns, impersonation and unusual activity. We designed cyber threat monitoring of this kind for Prayagraj Maha Kumbh 2025, where fraud targeting visitors was a real risk. Cyber security is also a focus area of our MoU with BEL and Persistent Systems.",
    deliver: ["Open-source threat monitoring", "Fake website and phishing detection", "Social media monitoring", "Anomaly detection in logs and transactions", "Vendor and third-party verification", "Surveillance solutions"],
  },
  eGovernance: {
    name: "e-Governance",
    icon: "tier-sovereign",
    seo: {
      title: "e-Governance Software & AI Solutions for Government | Metamind Systems",
      description: "Citizen portals, records digitisation, event management systems and sovereign AI for government departments, built in India with data kept in India.",
    },
    title: "Technology for government that works from day one",
    body: "From land records with the Government of Maharashtra to digital systems for Prayagraj Maha Kumbh 2025, we build e-governance solutions that serve citizens at scale. We work alongside PSU partners such as BEL, default to Indian sovereign AI, and design for multilingual access, data security and connection with existing government systems.",
    deliver: ["Citizen service portals", "Records and land-data digitisation", "Digital mapping", "Large-event management systems", "Surveillance and monitoring", "AI for policy and analytics"],
  },
} satisfies Record<string, ServicePageContent>;

export type ProductPageContent = {
  name: string;
  icon: string;
  seo: Seo;
  title: string;
  tagline: string;
  body: string;
  featuresHeading: [string, string];
  features: string[];
  trust?: string;
  builtFor?: string[];
  primary: Action;
  /** href null: the button is not rendered until its target exists (docs/owner-decisions.md). */
  secondary?: { label: string; href: string | null };
};

export const productPages = {
  hrms: {
    name: "WorkFusion HRMS",
    icon: "product-hrms",
    seo: {
      title: "WorkFusion HRMS – HR & Attendance Software India | Metamind Systems",
      description: "Attendance with face and location checks, leave, timelogs and payslips in one configurable HR platform that connects to your ERP.",
    },
    title: "WorkFusion HRMS",
    tagline: "Efficient. Error-free. Easy.",
    body: "WorkFusion HRMS handles the everyday work of HR, from attendance and leave to timelogs and payslips, in one platform that adapts to how your company works. It can be configured for any industry and connects with your existing ERP.",
    featuresHeading: ["Everything HR needs,", "in one place"],
    features: [
      "Mobile attendance with face recognition and location limits",
      "Multiple punches, attendance correction and manual entry",
      "Leave application and approval",
      "Timelog for projects and tasks",
      "Instant payslip generation",
      "Holiday, visitor, outstation and employee management",
      "Secure file management for HR documents",
    ],
    primary: { label: "Book a Demo", href: routes.contact },
    secondary: { label: "Download Brochure", href: null },
  },
  /* Vaarta and Mini ERP: built only from the owner's product-card text; full page copy is still to come. */
  vaarta: {
    name: "Vaarta",
    icon: "product-vaarta",
    seo: {
      title: "Vaarta – Secure Calls and Chat on Your Own Server | Metamind Systems",
      description: "Audio calls, video calls and chat in one app for desktop and mobile. Vaarta runs on your own server, so conversations stay under your control.",
    },
    title: "Vaarta",
    tagline: "Private by design.",
    body: "Audio calls, video calls and chat in one app for desktop and mobile.",
    featuresHeading: ["Secure communication,", "in one app"],
    features: ["Audio calls", "Video calls", "Chat", "Desktop and mobile", "Runs on your own server", "Conversations under your control"],
    trust: "Vaarta runs on your own server, so your organisation’s conversations stay under your control.",
    primary: { label: "Book a Demo", href: routes.contact },
  },
  dms: {
    name: "DMS",
    icon: "product-dms",
    seo: {
      title: "Document Management System for Government & Enterprise | Metamind DMS",
      description: "Capture, classify, tag and find documents in seconds. A secure DMS for government, universities, healthcare, legal and enterprises.",
    },
    title: "Metamind DMS",
    tagline: "Every document, found in seconds.",
    body: "Metamind DMS gives your organisation one secure place for its documents. Files are organised in multi-level categories by branch, department or type, tagged for search, and found by any combination of criteria. A secure repository helps you meet compliance needs, and teams spend less time searching and more time working.",
    featuresHeading: ["Built for organisations", "that run on documents"],
    features: [
      "Multi-level categories by branch, department and document type",
      "Document classification and storage",
      "Meta-tagging for fast search",
      "Search by criteria or category",
      "Secure, compliant repository",
      "Simple interface for every skill level",
      "Dashboard of document activity",
    ],
    builtFor: ["Government departments", "Universities and schools", "Healthcare", "Legal firms", "Financial institutions", "Manufacturing", "Real estate", "Non-profits", "Research organisations"],
    primary: { label: "Book a Demo", href: routes.contact },
  },
  miniErp: {
    name: "Mini ERP",
    icon: "product-mini-erp",
    seo: {
      title: "Mini ERP – HRMS, Projects and Communication in One | Metamind Systems",
      description: "HRMS, project management and secure communication combined into one integrated ERP for growing teams, deployable on your own server.",
    },
    title: "Mini ERP",
    tagline: "All-in-one suite.",
    body: "HRMS, project management and secure communication combined into one integrated ERP for growing teams, deployable on your own server.",
    featuresHeading: ["One integrated ERP", "for growing teams"],
    features: ["HRMS", "Project management", "Secure communication"],
    primary: { label: "Book a Demo", href: routes.contact },
  },
} satisfies Record<string, ProductPageContent>;

export const teamPage = {
  seo: {
    title: "Our Team | Metamind Systems, Pune",
    description: "Meet the leadership of Metamind Systems, with decades of experience in software delivery, e-governance, operations and industrial technology.",
  },
  title: "The people behind Metamind Systems",
  body: "Our leadership brings decades of experience across software delivery, e-governance, industrial technology and operations, in India and the US.",
  founders: [
    { name: "Hrishikesh Kinikar", role: "Founder & Chairman" },
    { name: "Shashank Patil", role: "Founder & Chairman" },
  ],
  members: [
    { name: "Vikram Dhruv", role: "Chief Executive Officer, US Division", bio: "20 years in IT systems integration, engineering training and industrial services. Leads our US operations, with a focus on industrial automation, cross-border technology delivery and IT workforce development." },
    { name: "Amol Shah", role: "AVP, Operations & HR", bio: "22+ years in operations and HR leadership, with an MBA in International Business and a Diploma in HR. Leads HR strategy, process improvement and ISO-standard practices across the company." },
    { name: "Tauseef Mallabadkar", role: "Tech Lead", bio: "14+ years in full-stack development, leading cross-functional teams on e-governance projects from design to delivery, including coordination with government stakeholders." },
    { name: "Sachin Jadhav", role: "Senior Web & UI/UX Designer", bio: "16+ years designing websites and applications, from interface design in Figma to builds in React, WordPress and Shopify." },
  ],
};

export const careersPage = {
  seo: {
    title: "Careers at Metamind Systems | AI & Python Jobs in Pune",
    description: "Build AI that goes into production. Join Metamind Systems in Pune as a Python developer, AI/ML engineer, data engineer, tester or designer.",
  },
  title: "Build AI that people actually use",
  body: "At Metamind Systems you work on AI that goes into production for hospitals, government departments and businesses, not just demos. Our teams work AI-first: we use the latest models and AI coding tools every day, follow a disciplined engineering process, and learn from domain experts on every project.",
  roles: ["Python developers", "AI/ML engineers", "Data engineers", "QA and test engineers", "UI/UX designers", "Business analysts"],
  why: ["Real projects with real users", "Daily work with global and Indian AI models", "Learn from leaders with 15–20+ years of experience", "Office in Kothrud, Pune"],
  apply: { label: "Apply Now", href: `${contact.email.href}?subject=Careers` },
};

/** From metamindsystem.com/kumbh2025 (2026-12-31). Changed: the company name, and the event dates are in the past tense. */
export const kumbhPage = {
  seo: {
    title: "Maha Kumbh 2025 Smart Solutions | Metamind Systems",
    description: "Metamind Systems smart solutions for Prayagraj Maha Kumbh Mela 2025: cyber threat mitigation, ICT sanitation and tentage monitoring, and digital lost and found.",
  },
  name: "Kumbh 2025",
  title: "Prayagraj Maha Kumbh Mela 2025",
  body: "Harnessing technology to empower tradition, safety, and efficiency at Kumbh 2025.",
  banner: { src: "/assets/kumbh/tent-city.jpg", alt: "Rows of colourful tents on the river bank beside a long railway bridge" },
  intro: ["Metamind Systems Smart Solutions", "for Prayagraj Maha Kumbh Mela 2025"],
  cyber: {
    title: "Cyber Threat Mitigation",
    body: [
      "Mahakumbh 2025, held in Prayagraj from January 13, 2025 to February 26, 2025, was expected to attract millions of pilgrims and visitors from across the globe. With such a large-scale event, the digital and cyber landscape becomes a potential target for malicious actors seeking to exploit vulnerabilities through fraud, impersonation, and cyberattacks.",
      "As a result, Mahakumbh 2025 needed a comprehensive, multi-layered approach to cybersecurity, encompassing not only advanced technological tools for real-time threat detection but also a coordinated effort between various stakeholders.",
    ],
    strategiesTitle: "Cyber Threat Mitigation Strategies",
    strategies: ["Threat Identification & reporting using Open-Source Intelligence", "Keyword-Based Scans", "Real-Time Monitoring of digital platforms, including event websites, social media accounts, etc."],
  },
  objectives: [
    { title: "Proactive Fraud Detection", points: ["Identify and analyze potential online fraud targeting Maha Kumbh 2025 attendees, vendors, and donors.", "Detect fake websites, phishing attempts, and fraudulent financial transactions."] },
    { title: "Cyber Threat Mitigation", points: ["Provide actionable intelligence to law enforcement and cyber cells to curb cybercrime during the event.", "Ensure public safety by addressing digital vulnerabilities that can be exploited by malicious actors."] },
    { title: "Preservation of Trust", points: ["Safeguard the reputation of the Maha Kumbh event by eliminating fraudulent activities that may harm attendees.", "Support transparency by identifying authentic vendors and donation channels."] },
    { title: "Comprehensive Monitoring", points: ["Leverage OSINT techniques to monitor websites, social media platforms, and communication channels for suspicious activities.", "Analyze digital footprints to trace fraud origins and patterns."] },
  ],
  sanitation: {
    title: ["ICT-Based Sanitation and", "Tentage Monitoring System"],
    body: "An integrated ICT platform designed to streamline the real-time tracking, supervision, and management of sanitation services and tentage infrastructure during Kumbh 2025.",
    points: ["Mobile app for field teams and centralized web portal for administrators", "Sector-wise live monitoring and dashboards", "Quick asset registration and issue reporting", "Instant alerts to vendors for on-ground problem resolution", "Enhanced inter-departmental coordination and resource optimization", "Real-time reports to support data-driven decisions"],
    close: "This system ensures operational transparency, improves public hygiene, and enhances the overall living experience for pilgrims.",
  },
  lostFound: {
    title: ["Digital Lost", "and Found System"],
    body: "An official initiative to support pilgrims in reporting and recovering lost persons or items during the massive gathering at the Maha Kumbh Mela 2025.",
    points: ["AI-based facial recognition for identity verification", "Bhashini-enabled multilingual support for ease of access", "Mobile app, web portal, and help center integration", "Real-time dashboards and case tracking for authorities", "Location-wise trends, team performance, and recovery insights"],
    close: "This digital system enhances safety, privacy, and efficiency—providing peace of mind to millions of pilgrims.",
    photo: { src: "/assets/kumbh/lost-found-centre.jpg", alt: "Pilgrims outside the Computerized Lost & Found Center at the Kumbh" },
  },
};

/** Placeholder text supplied by the owner; the final text follows legal review. */
export const legalPlaceholder = "Content to be added. The final text will be provided after legal review.";
