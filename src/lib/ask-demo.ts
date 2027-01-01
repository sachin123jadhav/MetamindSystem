/**
 * Answers for the Ask AI demo. There is no AI here: a question is matched by its words against the site's own content,
 * and the reply is that content, word for word where possible. Loaded only when the chat is opened.
 * Never answers prices, integrations or anything else the site does not state; it points to the team instead.
 */
import { industriesOverview, industryPages } from "@/content/industries";
import { aboutPage, board, careersPage, kumbhPage, landRecordsPage, productPages, servicePages, teamPage } from "@/content/pages";
import { contact, customers, faqs, hero, industries, partnership, products, routes, services, tiers, trackRecord } from "@/content/site";
import { workfusion } from "@/content/workfusion";
import { mainMenu, type Option } from "./ask-menu";

export type Reply = { title?: string; text: string; points?: readonly string[]; links?: readonly { label: string; href: string }[]; options?: readonly Option[]; next?: readonly string[]; topic?: string };
/** `keys`: the words people use for it. `topic`: lets "does it have an app?" follow a question about WorkFusion. */
type Entry = Reply & { title: string; keys: string; topic: string };

const talk = { label: "Contact our team", href: routes.contactForm };
const call = { label: `Call ${contact.phone.label}`, href: contact.phone.href };
const mail = { label: `Email ${contact.email.label}`, href: contact.email.href };
const hrms = { label: "WorkFusion HRMS page", href: "/products/workfusion-hrms" };

/** Buttons for the answers with these titles. */
const choose = (...titles: readonly string[]): Option[] => titles.map((t) => ({ label: t, open: t }));

const starters = ["What services do you offer?", "Tell me about your products", "Which industries do you serve?", "Where are your offices?"] as const;

/** Words for each service, industry and product beyond those in its own name. */
const serviceKeys = ["ai artificial intelligence machine learning ml predictive forecasting computer vision model", "llm rag chatbot assistant agent gpt language model", "automation workflow rpa process document extraction", "software custom web website mobile app application saas development develop build ecommerce", "digital transformation legacy migration cloud modernise", "cyber security cybersecurity threat phishing siem", "egovernance governance citizen portal"];
const industryKeys: Record<(typeof industries)[number]["slug"], string> = {
  healthcare: "healthcare health hospital doctor clinic medical patient",
  fintech: "fintech bfsi bank banking finance financial insurance kyc fraud",
  cybersecurity: "cybersecurity security threat phishing industry",
  manufacturing: "manufacturing factory engineering industrial plant maintenance quality",
  agritech: "agritech agriculture farm farmer farming crop",
  government: "government public sector citizen municipal",
  retail: "retail shop ecommerce shopping",
  logistics: "logistics supply chain warehouse transport delivery route inventory",
  education: "education edtech school college university student learning tutor",
};
const productKeys = { vaarta: "vaarta video audio call calling chat messaging communication meeting", dms: "dms document file management storage tagging", miniErp: "mini erp suite project" };

const entries: Entry[] = [
  { title: "About the company", keys: "about company metamind", topic: "company", text: `${aboutPage.body} ${hero.body}`, links: [{ label: "About us", href: routes.about }], next: ["Who leads the company?", "Who are your customers?", "Where are your offices?"] },
  { title: "Mission and vision", keys: "mission vision motto goal", topic: "company", text: aboutPage.mission.lead, points: [`Our vision: ${aboutPage.vision.lead}`], links: [{ label: "About us", href: routes.about }], next: ["What are your core values?"] },
  { title: "Core values", keys: "core value values", topic: "company", text: "Our core values are:", points: aboutPage.values.list.map((v) => `${v.title}: ${v.body}`), links: [{ label: "About us", href: routes.about }] },
  { title: "Leadership", keys: `company founder chairman director board owner leader leadership lead ceo management ${[...board.people, ...teamPage.members.list].map((p) => p.name).join(" ")}`, topic: "company", text: "Our Board of Directors and leadership team:", points: [...board.people, ...teamPage.members.list].map((p) => `${p.name}, ${p.role}`), links: [{ label: "Meet the team", href: routes.team }] },
  { title: "Team and technologies", keys: "team people developer staff employee technology technologies programming react python java", topic: "company", text: teamPage.body, points: teamPage.expertise.list.map((e) => `${e.title}: ${e.tags.join(", ")}`), links: [{ label: "Meet the team", href: routes.team }], next: ["Who leads the company?", "Are you hiring?"] },
  { title: "Offices", keys: "office address location located where map visit pune texas", topic: "company", text: "We have offices in Pune, India and Texas, USA.", points: [`India: ${contact.india}`, `USA: ${contact.usa}`], links: [{ label: "Contact page and map", href: routes.contact }] },
  { title: "Contact", keys: "contact phone call number email mail reach talk touch", topic: "company", text: `You can call us on ${contact.phone.label}, email ${contact.email.label} or send a message from our contact page.`, links: [call, mail, talk], options: choose("Offices", "Book a demo", "Prices", "Careers") },
  { title: "Careers", keys: "career careers job jobs hiring vacancy vacancies internship apply work join resume", topic: "company", text: "We look for people in these roles:", points: careersPage.roles, links: [{ label: "Careers page", href: routes.careers }] },
  { title: "Customers", keys: "customer client customers clients worked association", topic: "company", text: "Some of our customers and associations:", points: customers.list.map((c) => c.name), links: [{ label: "About us", href: routes.about }], next: ["What did you do for Kumbh 2025?", "Tell me about the BEL MoU"] },
  { title: "BEL and Persistent MoU", keys: "bel bharat electronics persistent mou partnership partner defence", topic: "company", text: partnership.body, links: [{ label: "About us", href: routes.about }] },
  { title: "Maha Kumbh 2025", keys: "kumbh mahakumbh prayagraj lost found sanitation pilgrim", topic: "company", text: trackRecord.cards.find((c) => c.key === "kumbh")!.body, points: ["Cyber threat mitigation", kumbhPage.sanitation.title.join(" "), kumbhPage.lostFound.title.join(" ")], links: [{ label: "Kumbh 2025 page", href: routes.kumbh }] },
  { title: "Digitisation of Land Records", keys: "land record mahabhoomi emahabhoomi maharashtra gis", topic: "company", text: landRecordsPage.body, points: landRecordsPage.goals.list.map((g) => `${g.title}: ${g.body}`), links: [{ label: "Land records page", href: routes.landRecords }] },
  { title: "Past projects", keys: "project projects portfolio case study track record experience", topic: "company", text: "Highlights of our work:", points: trackRecord.cards.map((c) => `${c.title}: ${c.body}`), options: choose("Maha Kumbh 2025", "Digitisation of Land Records", "BEL and Persistent MoU", "Customers") },
  { title: "Prices", keys: "price", topic: "price", text: "Prices aren’t listed on our website. Our team can give you a quote for what you need.", links: [talk, call, mail] },
  { title: "Book a demo", keys: "demo trial book presentation", topic: "contact", text: "You can book a product demo with our team from the contact page.", links: [{ label: "Book a demo", href: routes.contactForm }, call] },
  { title: "Brochure and video", keys: "brochure pdf video download", topic: "hrms", text: "The WorkFusion HRMS page has a product video and a brochure to download.", links: [{ label: "Watch the video", href: "/products/workfusion-hrms#demo" }] },
  { title: "AI models", keys: "tier tiers sovereign model models anthropic openai bharatgen sarvam", topic: "ai", text: "We choose a model for each task from three tiers:", points: tiers.map((t) => `${t.title}: ${t.body}`), next: ["How do you keep our data secure?"] },

  { title: "All services", keys: "service offer", topic: "services", text: "We offer seven services:", options: choose(...services.map((s) => s.label)), links: [{ label: "All services", href: routes.services }], next: ["How do we start a project?"] },
  ...services.map((s, i): Entry => {
    const page = Object.values(servicePages)[i];
    return { title: s.label, keys: `${s.label} ${serviceKeys[i]}`, topic: "services", text: page.body, points: "solutions" in page ? page.solutions.list.map((x) => x.title) : page.deliver, links: [{ label: `${s.label} page`, href: s.href }], next: ["How do we start a project?", "What other services do you offer?"] };
  }),

  { title: "All industries", keys: "industry sector serve", topic: "industries", text: "We serve nine industries:", options: choose(...industries.map((x) => x.title)), links: [{ label: industriesOverview.seo.title.split(" | ")[0], href: routes.industries }], next: ["How do we start a project?"] },
  ...industries.map((x): Entry => ({ title: x.title, keys: `${x.title} ${industryKeys[x.slug]}`, topic: "industries", text: x.body, points: industryPages[x.slug].useCases.map((u) => u.title), links: [{ label: `${x.title} page`, href: routes.industry(x.slug) }], next: ["Which other industries do you serve?", "How do we start a project?"] })),

  { title: "All products", keys: "product", topic: "products", text: "We have four products:", options: products.map((p) => ({ label: p.name, open: p.name, note: p.body })), links: [{ label: "All products", href: routes.products }], next: ["How can I book a demo?"] },
  { title: "WorkFusion HRMS", keys: "workfusion hrms hr human resource", topic: "hrms", text: workfusion.body, points: workfusion.features.map((f) => f.title), links: [hrms, { label: "Watch the video", href: "/products/workfusion-hrms#demo" }], options: choose(...workfusion.modules.slice(1).map((m) => m.title), "WorkFusion reports", "Brochure and video", "WorkFusion HRMS questions"), next: ["Is there a mobile app?", "How does face recognition work?"] },
  ...(["vaarta", "dms", "miniErp"] as const).map((k): Entry => ({ title: productPages[k].name, keys: `${productPages[k].name} ${productKeys[k]}`, topic: k, text: products.find((p) => p.key === k)!.body, points: productPages[k].features, links: [{ label: `${productPages[k].name} page`, href: products.find((p) => p.key === k)!.href }], next: ["How can I book a demo?", "What other products do you have?"] })),
  ...workfusion.features.map((f): Entry => ({ title: f.title, keys: `${f.key === "roles" ? "custom role permission" : f.tag} ${f.key === "geofence" ? "gps radius location" : ""} ${f.key === "time" ? "timesheet timer" : ""}`, topic: "hrms", text: f.body, points: f.points, links: [hrms] })),
  ...workfusion.modules.slice(1).map((m): Entry => ({ title: m.title, keys: `${m.title} management ${m.title === "Payroll" ? "salary payslip slip" : ""} ${m.title === "Leaves" ? "holiday balance" : ""}`, topic: "hrms", text: m.line, points: m.points, links: [hrms] })),
  { title: "WorkFusion reports", keys: "report reports export csv", topic: "hrms", text: "WorkFusion HRMS has these reports and exports:", points: workfusion.reports.map((r) => `${r.name}: ${r.formats}`), links: [hrms] },
  ...workfusion.faqs.map((f): Entry => ({ title: f.q, keys: f.q.replace("offices", "branches"), topic: "hrms", text: f.a, links: [hrms], next: ["What can WorkFusion HRMS do?", "How can I book a demo?"] })),
  // The industries question is answered by the full list above.
  ...faqs.filter((f) => !f.q.startsWith("Which industries")).map((f): Entry => ({ title: f.q, keys: f.q.includes("secure") ? `${f.q} security privacy` : f.q, topic: "ai", text: f.a, links: [talk] })),
];

/** Lists of choices. Reached by a button or by name only, so they never compete with a real answer in the word matching.
 * Menu and FAQs carry no topic: "does it have an app?" after them is still about the product discussed before. */
const menus: readonly (Reply & { title: string })[] = [
  { title: "Menu", text: "Choose a topic, or type your own question.", options: mainMenu },
  { title: "Company", topic: "company", text: "What would you like to know about Metamind Systems?", options: choose("About the company", "Mission and vision", "Core values", "Leadership", "Team and technologies", "Offices", "Customers", "Past projects", "BEL and Persistent MoU", "AI models", "Careers", "Contact") },
  { title: "FAQs", text: "Questions we are often asked:", options: choose(...faqs.map((f) => f.q).filter((q) => entries.some((e) => e.title === q))) },
  { title: "WorkFusion HRMS questions", topic: "hrms", text: "Questions about WorkFusion HRMS:", options: choose(...workfusion.faqs.map((f) => f.q)) },
];

const stopWords = new Set("a an and any are as at be by can could d did do does for from help get give have has how i if id in is it its know like ll m me more much my need of on or other our please s some tell than that the their them there they this to us want was we were what when which who will with would you your yours re ve about also hai ka ki ke".split(" "));
/** Different words for the same thing. */
const same: Record<string, string> = { pricing: "price", cost: "price", costing: "price", charge: "price", fee: "price", rate: "price", quotation: "price", quote: "price", budget: "price", free: "price", cheap: "price", expensive: "price", discount: "price", subscription: "price", license: "price", licence: "price", store: "secure", founded: "established", mobile: "app", phone: "phone", telephone: "phone", mail: "email", contacts: "contact", geofencing: "geofence", fencing: "geofence", facial: "face", salary: "payroll", payslip: "payroll", agri: "agritech", hospital: "healthcare", make: "develop", making: "develop", create: "develop", build: "develop", offline: "internet", stored: "secure", safe: "secure", governance: "egovernance", artificial: "ai", ml: "machine", android: "app", ios: "app" };

const stem = (w: string) => (w.length > 4 ? w.replace(/ies$/, "y").replace(/(?<=[^s])s$/, "") : w.replace(/(?<=[a-z]{2}[^s])s$/, ""));
const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/\be[- ](governance|commerce|mahabhoomi)/g, "e$1")
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !stopWords.has(w))
    .map((w) => same[w] ?? same[stem(w)] ?? stem(w));

/** Only the "All …" lists are searched by their buttons; elsewhere the buttons lead to other answers. */
const listed = (e: Entry) => (e.title.startsWith("All ") ? (e.options ?? []).map((o) => `${o.label} ${o.note ?? ""}`).join(" ") : "");
const index = entries.map((entry) => ({ entry, keys: new Set(words(entry.keys)), body: new Set(words(`${entry.title} ${entry.text} ${entry.points?.join(" ") ?? ""} ${listed(entry)}`)) }));
const vocabulary = new Set(index.flatMap(({ keys, body }) => [...keys, ...body]));
const rarity = new Map([...vocabulary].map((w) => [w, Math.log(1 + index.length / index.filter((x) => x.keys.has(w) || x.body.has(w)).length)]));

/** Short words are left alone: "prime" is not a misspelt "price". */
const spell = (w: string) => (vocabulary.has(w) || w.length < 6 ? w : ([...vocabulary].find((v) => v.length > 4 && nearly(w, v)) ?? w));

/** True when one letter is missing, extra, wrong or swapped with its neighbour. */
function nearly(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

const menu = menus[0];
const unknown: Reply = { text: "I couldn’t find that on our website. Our team can help you directly.", links: [talk, call, mail], options: [{ label: "See all topics", open: "Menu" }], next: starters };

/** What the site calls each product that can be asked about by name or with "it". */
const productTopics = ["hrms", "vaarta", "dms", "miniErp"];
const productEntry = (topic: string) => entries.find((e) => e.topic === topic && e.links?.length && ["WorkFusion HRMS", "Vaarta", "DMS", "Mini ERP"].includes(e.title))!;
const askTeam = (text: string, topic?: string): Reply => ({ text, links: [talk, call, mail], topic });

/** The answer behind a button. */
export const open = (title: string): Reply => menus.find((m) => m.title === title) ?? entries.find((e) => e.title === title) ?? unknown;

export function ask(question: string, topic?: string): Reply {
  // A greeting or thanks in front of a question is dropped; on its own it gets a short reply.
  const said = question.toLowerCase().trim();
  const polite = /^((ok(ay)?|thanks?|thank you|thx|great|nice|good|bye|cool)\b(\s+(you|a lot|so much|very much|work))*[\s,.!]*)+/;
  const hello = /^(hi+|hello|hey|namaste|namaskar|good (morning|afternoon|evening))\b(\s+(there|team))?[\s,.!]*/;
  const q = said.replace(hello, "").replace(polite, "").replace(/online stores?/g, "shop").trim();
  if (!q && hello.test(said)) return { text: "Hello! Ask me about our services, industries, products or company.", options: mainMenu };
  if (!q && said) return { text: "You’re welcome! Ask me anything else, or talk to our team.", links: [talk] };
  if (/^help\b[\s!.?]*(me)?[\s!.?]*$/.test(q)) return menu;
  if (/^((show|see|give|list|view|open)\s+)?(me\s+)?((the|all|your|main)\s+)*(menu|options?|topics?|everything)[\s!.?]*$/.test(q)) return menu;
  if (/^(the |your )?company[\s!.?]*$/.test(q)) return open("Company");
  if (/^(faqs?|frequently asked questions|(common )?questions)[\s!.?]*$/.test(q)) return open("FAQs");
  if (/\b(are you|is this) (an? )?(real|ai|bot|chatbot|human|robot|person)\b/.test(q)) return { text: "I’m a demo. I match your question with text from this website; no AI is connected yet.", next: starters };
  if (/\b(i|we) (type|write|ask|say)\b|\b(chats?|conversations?|messages?)\b.*\b(saved?|stored?|recorded|private|safe)\b|\b(save|store|record)\b.*\b(chats?|conversations?|messages?)\b/.test(q)) return { text: "Nothing you type in this demo is sent or saved. The answers are found inside your browser.", next: ["How do you keep our data secure?"] };

  if (/\b(metamind|you|company)\b/.test(q) && /\b(fraud|fake|scam|genuine|legit|trust(ed|worthy)?)\b/.test(q)) return entries[0];

  const raw = words(q).map(spell);
  let asked = [...new Set(raw)].filter((w) => w !== "feature" && w !== "benefit");
  const named = asked.includes("vaarta") ? "vaarta" : asked.includes("dms") ? "dms" : asked.some((w) => w === "workfusion" || w === "hrms") ? "hrms" : null;
  // The site makes no settled statement about connecting to other systems (docs/owner-decisions.md, 26).
  if (asked.some((w) => /^(tally|sap|slack|salesforce|quickbook|zoho|biometric)/.test(w)) || (!asked.includes("llm") && asked.some((w) => w.startsWith("integrat"))))
    return askTeam("Please ask our team about connecting with other systems and devices, so you get an answer for your exact setup.", named ?? topic);
  if (asked.includes("price") || /\bhow much\b/.test(q)) return { ...entries.find((e) => e.title === "Prices")!, topic: named ?? topic };

  // "Is there an app?" right after Vaarta is about Vaarta: never answer it with another product's text.
  const following = !named && topic && productTopics.includes(topic) ? topic : null;
  const contactWords = asked.some((w) => ["demo", "book", "contact", "phone", "email", "office"].includes(w));
  const pointing = following && !contactWords && (/\b(it|its|this|that|there)\b/.test(q) || !asked.length);
  const product = named ?? (pointing ? following : null);
  // The product is settled, so its name (and "how does it work") no longer says anything about which text fits.
  if (product) asked = asked.filter((w) => !["workfusion", "hrms", "vaarta", "dms", "work"].includes(w));
  if (!asked.length) return product ? productEntry(product) : raw.length ? entries.find((e) => e.title === "All products")! : /\b(you|about|metamind)\b/.test(q) ? entries[0] : unknown;

  // A word the site never uses weighs more than any it does, so "sign an NDA" is not answered with how to sign in.
  const total = asked.reduce((sum, w) => sum + (rarity.get(w) ?? 6), 0);
  const own = product ?? following;
  if (own && own !== "hrms") {
    const about = index.find((x) => x.entry === productEntry(own))!;
    const known = asked.reduce((sum, w) => sum + (about.body.has(w) || about.keys.has(w) ? rarity.get(w)! : 0), 0);
    if (known / total >= 0.5) return about.entry;
  }
  const [best] = index
    .filter(({ entry }) => !product || entry.topic === product)
    .map(({ entry, keys, body }) => {
      let hit = 0;
      let key = 0;
      for (const w of asked) {
        const r = rarity.get(w) ?? 0;
        if (keys.has(w)) key += r;
        else if (body.has(w)) hit += r;
      }
      // Of two entries that name the same words, the one with fewer other words is the closer match.
      const focus = key ? asked.filter((w) => keys.has(w)).length / keys.size : 0;
      return { entry, key, score: (key + hit * 0.4) / total + focus * 0.1 + (topic && entry.topic === topic ? 0.15 : 0) };
    })
    .sort((a, b) => b.score - a.score);
  if (best?.key && best.score >= 0.5) return best.entry;
  // The product's own page may still say something about it; let the visitor look rather than guess.
  return product ? { ...askTeam("I couldn’t find that in our text about this product. Its page has the full details, and our team can help.", product), title: productEntry(product).title, links: [productEntry(product).links![0], talk] } : unknown;
}
