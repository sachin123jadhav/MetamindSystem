/** The topics offered when the Ask AI demo opens. Kept apart from ask-demo.ts so the welcome shows before the answers have loaded. */

/** A button in the chat. `open`: the title of the prepared answer it shows, so a button never depends on word matching. */
export type Option = { label: string; open: string; note?: string };

export const mainMenu: readonly Option[] = [
  { label: "Services", open: "All services", note: "AI, software, cyber security" },
  { label: "Industries", open: "All industries", note: "The sectors we serve" },
  { label: "Products", open: "All products", note: "HRMS, Vaarta, DMS, Mini ERP" },
  { label: "Company", open: "Company", note: "About, team and offices" },
  { label: "Our work", open: "Past projects", note: "Kumbh 2025, land records" },
  { label: "Careers", open: "Careers", note: "Roles we look for" },
  { label: "Contact", open: "Contact", note: "Call, email or book a demo" },
  { label: "FAQs", open: "FAQs", note: "Common questions" },
];

/** Always within reach above the text field once the conversation has started. */
export const shortcuts: readonly Option[] = [{ label: "Menu", open: "Menu" }, ...mainMenu.slice(0, 4)];
