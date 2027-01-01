/**
 * Inner-page content, copied verbatim from "Metamind website content – designer copy.docx" (2026-12-30),
 * except the company name, which is always "Metamind Systems", the Vaarta and Mini ERP pages, the services overview's search text, the live Cyber Security text, and the About, Team and Kumbh pages (from the live site; see each).
 * Kept apart from site.ts so this copy is not bundled into client components.
 */
import type { Metadata } from "next";
import { contact, routes } from "./site";

type Seo = { title: string; description: string };
export type Action = { label: string; href: string };

export const pageMetadata = ({ seo }: { seo: Seo }): Metadata => ({ title: seo.title, description: seo.description });

export type ServicePageContent = {
  name: string;
  icon: string;
  seo: Seo;
  title: string;
  body: string;
  deliver: string[];
  /** Cyber Security only: practice areas from the live page, shown before `deliver`. */
  solutions?: { title: [string, string]; list: { title: string; points: string[] }[]; photos: { src: string; alt: string }[] };
  /** Text shown beside three photos, just above `deliver`. */
  approach?: { title: [string, string]; body: string; photos: { src: string; alt: string }[] };
};

/** Title and text are from the homepage's "What We Do" section (`capabilities.tsx`), in the content document. The search text is new. */
export const servicesOverview = {
  seo: {
    title: "All Services | Metamind Systems",
    description: "AI and machine learning, LLM integration, intelligent automation, software products, digital transformation, cyber security and e-governance from Metamind Systems.",
  },
  title: "End-to-End AI Services",
  body: "From research to production and beyond, engineered for performance, data security and long-term reliability.",
};

/** New text (2026-12-31), summing up the product cards in site.ts. */
export const productsOverview = {
  seo: {
    title: "All Products | Metamind Systems",
    description: "WorkFusion HRMS, Vaarta, DMS and Mini ERP: products from Metamind Systems for HR, communication, documents and business operations.",
  },
  title: "Our Products",
  body: "Four products for everyday work: HR, secure communication, documents and business operations.",
};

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
    /** The title, the first line and `solutions` are from metamindsystem.com/cyber-security (2026-12-31); `approach` and `deliver` are from the document. */
    title: "Cyber Security Solutions",
    body: "Our cybersecurity solutions empower organizations with proactive protection, real-time threat detection, and compliance assurance.",
    solutions: {
      title: ["Key Cyber Security", "Solutions for Organizations"],
      list: [
        { title: "Threat Detection and Monitoring", points: ["Implement advanced threat detection systems to identify and respond to potential cyber threats in real-time.", "Utilize Security Information and Event Management (SIEM) tools to aggregate and analyze security data from across the organization."] },
        { title: "Incident Response Planning", points: ["Develop a comprehensive incident response plan that outlines procedures for addressing security breaches.", "Conduct regular drills and simulations to ensure that all team members are familiar with their roles during a cyber incident."] },
        { title: "Data Protection and Encryption", points: ["Employ encryption technologies to protect sensitive data both at rest and in transit.", "Implement data loss prevention (DLP) solutions to monitor and control data transfers within and outside the organization."] },
        { title: "Employee Training and Awareness", points: ["Provide ongoing training programs to educate employees about cyber threats and safe online practices.", "Foster a culture of security awareness where employees are encouraged to report suspicious activities."] },
        { title: "Network Security Measures", points: ["Utilize firewalls, intrusion detection systems (IDS), and intrusion prevention systems (IPS) to safeguard the network perimeter.", "Regularly update and patch systems to protect against known vulnerabilities."] },
        { title: "Compliance and Regulatory Adherence", points: ["Ensure that your organization complies with relevant regulations such as GDPR, HIPAA, or PCI-DSS.", "Conduct regular audits to assess compliance and identify areas for improvement."] },
        { title: "Cloud Security Solutions", points: ["Implement security measures specifically designed for cloud environments, including identity and access management (IAM) and secure configurations.", "Regularly review cloud service provider security practices to ensure they meet your organization’s standards."] },
        { title: "Third-Party Risk Management", points: ["Assess the security posture of third-party vendors and partners to mitigate risks associated with supply chain vulnerabilities.", "Establish clear security requirements and conduct regular assessments of third-party compliance."] },
      ],
      photos: [
        { src: "/assets/cyber-security/team-1.jpg", alt: "Two colleagues looking at a screen in an office at night" },
        { src: "/assets/cyber-security/team-2.jpg", alt: "Woman working at a computer beside a desk lamp" },
        { src: "/assets/cyber-security/team-3.jpg", alt: "Man typing behind a glowing padlock graphic" },
      ],
    },
    approach: {
      title: ["See threats early,", "act on them fast"],
      body: "We monitor the web, social media and your own systems for signs of attack: fake websites, phishing campaigns, impersonation and unusual activity. We designed cyber threat monitoring of this kind for Prayagraj Maha Kumbh 2025, where fraud targeting visitors was a real risk. Cyber security is also a focus area of our MoU with BEL and Persistent Systems.",
      photos: [
        { src: "/assets/cyber-security/cloud.jpg", alt: "Laptop showing a padlock symbol" },
        { src: "/assets/cyber-security/data.jpg", alt: "Hands on a laptop behind a shield and padlock graphic" },
        { src: "/assets/cyber-security/malware.jpg", alt: "Malware warning sign over lines of code" },
      ],
    },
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
    primary: { label: "Book a Demo", href: routes.contactForm },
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
    primary: { label: "Book a Demo", href: routes.contactForm },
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
    primary: { label: "Book a Demo", href: routes.contactForm },
  },
} satisfies Record<string, ProductPageContent>;

/**
 * From metamindsystem.com/about (2026-12-31), including the text behind its "Read More" buttons. The live page prints two
 * sentences of the mission twice; here they appear once. The hero line is the live page's search description, shortened.
 */
export const aboutPage = {
  seo: {
    title: "About Metamind Systems | IT & Software Company in Pune",
    description: "Metamind Systems Pvt. Ltd. is a technology company in Pune, India and Texas, USA delivering client-centric software and e-governance solutions.",
  },
  title: "About Metamind Systems",
  tagline: "Imagine, Inspire, Innovate",
  body: "A technology company in Pune, India and Texas, USA, delivering client-centric software and e-governance solutions.",
  actions: [
    { label: "Talk to Our Experts", href: routes.contactForm },
    { label: "Meet the team", href: routes.team },
  ],
  intro: {
    title: ["Catalysts for change,", "beyond a digital platform"],
    paragraphs: [
      "At Metamind Systems, we go beyond being just another digital platform company. We are catalysts for change, empowering businesses to transform, innovate and connect with their audience in meaningful ways.",
      "Metamind Systems Pvt. Ltd. is a dynamic software development company committed to driving digital transformation for businesses worldwide. With a focus on sustainable solutions, we empower organizations to thrive in the digital age. Our expertise extends to crafting innovative Software as a Product (SaaP) and Software as a Service (SaaS) solutions, particularly in the Healthcare, Education, and Fintech sectors.",
      "We pride ourselves on delivering cutting-edge technologies that enhance operational efficiency and foster growth. At Metamind Systems, we believe in harnessing the power of technology to create meaningful impact and transformative experiences for our clients.",
    ],
  },
  quote: {
    text: "Adapting to the ever-changing technological landscape requires us to continually navigate the waters, embracing both traditional and innovative approaches. It is essential to maintain a relentless pursuit of progress without losing sight of our goal: to strive for greater achievements.",
    by: "Co-founder & Director",
  },
  mission: {
    title: "Our Mission",
    lead: "To establish ourselves as trusted technology leaders by delivering innovative solutions that drive sustainable growth and digital excellence for our clients.",
    body: "At the core of our values is delivering client-centric solutions that optimize productivity while adhering to service excellence. Guided by our motto, “Imagine, Inspire, Innovate” we strive to implement result-oriented strategies to shape product design and development processes. Our team of dedicated professionals combines their expertise to achieve our ultimate mission of establishing ourselves as trusted technology leaders. By leveraging the best of their skills, we work towards building our identity as a credible force in the industry.",
  },
  vision: {
    title: "Our Vision",
    lead: "To be recognized globally as a premier software (technology) solutions provider, known for our innovative approaches and commitment to delivering exceptional value.",
  },
  values: {
    title: ["Our Core", "Values"],
    list: [
      { glyph: "bulb", title: "Innovation", body: "Embracing new technologies and creative solutions." },
      { glyph: "layers", title: "Transparency", body: "Building lasting relationships through transparency." },
      { glyph: "check", title: "Ownership", body: "Ensuring client success through dedicated service and on-time delivery." },
      { glyph: "heart", title: "Customer Satisfaction", body: "Always focused on ensuring customer satisfaction and long-term success." },
    ],
  },
  /** New heading; the addresses are `contact` in site.ts. */
  offices: { title: ["Our offices", "in India and the US"] },
};

/** Shown on both the About and the Team page. Names, titles and photos are from metamindsystem.com/about (2026-12-31). */
export const board = {
  title: ["Board", "of Directors"],
  people: [
    { name: "Hrishikesh Kinikar", role: "Founder & Chairman", photo: "/assets/team/hrishikesh-kinikar.jpg" },
    { name: "Shashank Patil", role: "Founder & Chairman", photo: "/assets/team/shashank-patil.jpg" },
  ],
};

/**
 * The SEO text, title and first line are from the content document. Everything else is from metamindsystem.com/team
 * (2026-12-31), with small punctuation fixes; it replaces the document's shorter biographies.
 */
export const teamPage = {
  seo: {
    title: "Our Team | Metamind Systems, Pune",
    description: "Meet the leadership of Metamind Systems, with decades of experience in software delivery, e-governance, operations and industrial technology.",
  },
  title: "The people behind Metamind Systems",
  body: "Our leadership brings decades of experience across software delivery, e-governance, industrial technology and operations, in India and the US.",
  strength: {
    title: ["Our Strength:", "A Skilled Team"],
    body: "At Metamind Systems Pvt. Ltd. we believe that our greatest asset is our talented and dedicated team of software developers. Our skilled professionals are the backbone of our success, driving innovation and delivering exceptional results for our clients.",
    images: [
      { src: "/assets/team/software-development.jpg", alt: "Illustration of a laptop surrounded by lines of code and programming languages" },
      { src: "/assets/team/programming-languages.jpg", alt: "Illustration of apps on a desktop screen and a phone, with the names of programming languages" },
    ],
  },
  /** `tags` here and in `expertise` are picked out of each card's own text or the live page, not extra claims. */
  members: {
    title: ["Our Skilled", "Expert Team"],
    list: [
      { name: "Vikram Dhruv", role: "Chief Executive Officer - US Division", experience: "20", bio: "With over 20 years of combined experience in IT systems integration, Engineering training, and Industrial services, Vikram leads our US operations with a focus on delivering exceptional technological solutions. His extensive network across North and Latin America bridges key partnerships with enterprises, driving digital transformation across multiple sectors.", tags: ["Industrial automation integration", "Cross-border technology solutions", "IT workforce development"] },
      { name: "Amol Shah", role: "AVP Operations & HR", experience: "22+", bio: "With an MBA in International Business and a Diploma in Human Resources, Amol leads operations and HR with over two decades of experience in strategic HR management, process optimization, and ISO standardization. His focus is on workforce efficiency, operational excellence, and fostering scalable frameworks that align with organizational goals. He is also the Point Of Contact for the organisation.", tags: ["MBA in International Business", "Diploma in HR"] },
      { name: "Sachin Jadhav", role: "Senior Web & UI/UX Designer", experience: "16+", bio: "With expertise in HTML, CSS, and modern design tools including Figma and Photoshop, Sachin creates visually stunning, user-centric digital experiences. His comprehensive experience spans WordPress, OpenCart, Shopify, and React JS development, ensuring seamless technical execution of every design vision. For 16 years, he has blended artistic creativity with technical precision to deliver designs that captivate users while driving business results.", tags: ["Figma", "Photoshop", "WordPress", "Shopify", "React JS"] },
      { name: "Tauseef Mallabadkar", role: "Tech Lead", experience: "14+", bio: "Experienced tech lead specializing in both backend and frontend development. Proven track record of designing scalable systems, leading cross-functional teams, and delivering high-impact digital solutions across diverse industries. Successfully contributed to e-Governance projects through on-site visits, client coordination, and meetings with senior government officials.", tags: ["Backend development", "Frontend development", "e-Governance projects"] },
    ],
  },
  expertise: {
    title: ["Expertise Across", "Diverse Technologies"],
    body: "Our team comprises experts in a wide range of technologies and programming languages, including but not limited to:",
    list: [
      { glyph: "code", title: "Frontend Development", body: "Proficient in HTML, CSS, JavaScript, and modern frameworks like React, our developers create intuitive and engaging user interfaces that enhance user experience.", tags: ["HTML", "CSS", "JavaScript", "React"] },
      { glyph: "server", title: "Backend Development", body: "With a strong command of languages such as Python, Java, and Node.js, our backend developers build robust and scalable server-side applications that power our solutions.", tags: ["Python", "Java", "Node.js"] },
      { glyph: "phone", title: "Mobile Development", body: "Our mobile app developers are skilled in both iOS and Android platforms, ensuring that we deliver seamless and high-performing applications to meet the needs of our users.", tags: ["iOS", "Android"] },
      { glyph: "cloud", title: "Cloud Solutions", body: "Our team is well-versed in cloud technologies, enabling us to design and implement scalable solutions that leverage the power of cloud computing.", tags: ["Cloud technologies", "Scalable solutions"] },
    ],
  },
  /** New heading for the three cards below. The page shows each first sentence larger than the rest. */
  cultureTitle: ["The way", "we work"],
  culture: [
    { glyph: "book", title: "Commitment to Continuous Learning", body: "In the fast-paced world of technology, staying ahead of the curve is essential. Our team is committed to continuous learning and professional development. We encourage our developers to pursue certifications and skill improvement programs. Training and knowledge sharing within the organization is highly encouraged and takes place frequently. This dedication to growth ensures that we remain at the forefront of technological advancements and best practices." },
    { glyph: "people", title: "Collaborative Culture", body: "Collaboration is key to our success. Our skilled team works closely together, fostering an environment where ideas can flourish. We believe that the best solutions come from diverse perspectives, and our collaborative culture encourages open communication and teamwork. This synergy not only enhances our problem-solving capabilities but also leads to innovative solutions that exceed our clients’ expectations." },
    { glyph: "check", title: "Proven Track Record", body: "Our skilled team has a proven track record of delivering high-quality software solutions on time and within budget. We take pride in our ability to understand our clients’ unique needs and translate them into effective software applications. Our commitment to excellence has earned us the trust of numerous clients across various industries." },
  ],
  join: {
    title: "Join Us on Our Journey",
    body: "At Metamind Systems Pvt. Ltd., we are proud of our skilled team and the exceptional work they do. As we continue to grow and evolve, we invite you to join us on our journey. Whether you are a potential client looking for a reliable software development partner or a talented individual seeking to be part of our dynamic team, we welcome you to connect with us.",
    closing: "Together, we can achieve great things!",
    /** New label; the roles are `careersPage.roles`. */
    roles: "Roles we hire for",
    careers: { label: "See Careers", href: routes.careers },
    contact: { label: "Contact Us", href: routes.contact },
  },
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

/** The SEO title and the map come from metamindsystem.com/contact (2026-12-31). The visible title and intro are new, built from the details in site.ts. */
export const contactPage = {
  seo: {
    title: "Contact Metamind Systems | Pune, India & Texas, USA",
    description: "Contact Metamind Systems about AI, custom software and e-governance projects. Offices in Kothrud, Pune and Texas, USA. Call +91 20 26059659.",
  },
  title: "Let’s talk about your project",
  body: "Call us, email us or send a message. Our offices are in Pune, India and Texas, USA.",
  map: {
    embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236.46196982419744!2d73.80053554935675!3d18.51120146169766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf00529e5193%3A0x7c8146d6f7d0e747!2sMetamind%20Systems%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin",
    link: "https://www.google.com/maps/search/?api=1&query=Metamind%20Systems%20Pvt.%20Ltd.%2C%20Kothrud%2C%20Pune%20411038",
  },
};

/** From metamindsystem.com/digital-mapping (2026-12-31). Changed: the announcement wording, promises are written as aims, and the text is split into cards. */
export const landRecordsPage = {
  seo: {
    title: "GIS Digital Mapping & Digitisation of Land Records | Metamind Systems",
    description: "GIS based digitisation of land records with the Government of Maharashtra, for accurate digital mapping, easier citizen access and transparent land administration.",
  },
  name: "Digitisation of Land Records",
  title: "GIS - Digitisation of Land Records",
  body: "A collaboration between Metamind Systems and the Government of Maharashtra to modernise and streamline land record management across the state.",
  photo: { src: "/assets/land-records/digital-mapping.jpg", alt: "Tablet showing a digital plot map, lying on printed land survey maps with a scale ruler" },
  goals: {
    title: ["One digital record", "for everyone involved"],
    body: "The project aims to make land records accurate, transparent and accessible for all stakeholders.",
    list: [
      { title: "Less paperwork", glyph: "layers", body: "A comprehensive, user-friendly database is meant to reduce paperwork and administrative delays." },
      { title: "Easy access for citizens", glyph: "people", body: "The aim is to give citizens easy access to their land information and so help to minimise disputes." },
      { title: "Trust in the system", glyph: "check", body: "Transparent records are meant to strengthen trust in the land administration system." },
    ],
  },
  gis: {
    title: ["Precise mapping", "with GIS"],
    body: "The project is designed to use geographic information systems (GIS) for precise mapping and data accuracy. It is meant to support:",
    points: ["Better decisions for government officials and landowners", "Sustainable urban planning and development", "Future growth in Maharashtra"],
    close: "Our commitment is to make land management more efficient, and governance more transparent and accountable, for the people of Maharashtra.",
  },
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
