/**
 * Draft content: Figma sections whose content is not yet approved for publication
 * (testimonial placeholders, unconfirmed blog posts, the search control).
 * They render only when NEXT_PUBLIC_SHOW_DRAFT_CONTENT=1, e.g. on a design-review preview deploy.
 * Leave it unset in production until the owner approves the content (docs/owner-decisions.md).
 */
export const showDraftContent = process.env.NEXT_PUBLIC_SHOW_DRAFT_CONTENT === "1";

/**
 * Ask AI demo: prepared answers from the site's own text, with no AI behind it. It is labelled as a demo and shows only
 * while developing, in draft preview, or on a preview deploy with NEXT_PUBLIC_SHOW_ASK_AI_DEMO=1. Never set it on the live site.
 */
export const showAskAiDemo = showDraftContent || process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_SHOW_ASK_AI_DEMO === "1";

/**
 * Contact form delivery endpoint (POST, JSON). Until it is set, the form never reports success;
 * it tells the visitor to use email or phone instead.
 */
export const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";
