/**
 * Draft content: Figma sections whose content is not yet approved for publication
 * (testimonial placeholders, unconfirmed blog posts, the Ask AI widget, the search control).
 * They render only when NEXT_PUBLIC_SHOW_DRAFT_CONTENT=1, e.g. on a design-review preview deploy.
 * Leave it unset in production until the owner approves the content (docs/owner-decisions.md).
 */
export const showDraftContent = process.env.NEXT_PUBLIC_SHOW_DRAFT_CONTENT === "1";

/**
 * Contact form delivery endpoint (POST, JSON). Until it is set, the form never reports success;
 * it tells the visitor to use email or phone instead.
 */
export const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";
