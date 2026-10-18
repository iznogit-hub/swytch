/**
 * Audit of existing Swytch routes as of this branch.
 * Status is about the route that already ships, not a new stub.
 * withheld = code stays, Netherfiend does not sell it to authors.
 */
export type ModuleAuditStatus = "working" | "needs-keys" | "broken" | "withheld";

export interface ModuleAudit {
  name: string;
  route: string;
  status: ModuleAuditStatus;
  keys: string;
  shelf: "offered" | "hidden";
  note: string;
}

export const MODULE_AUDIT: ModuleAudit[] = [
  {
    name: "Blurb optimizer",
    route: "POST /api/bookclicker/blurb",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "offered",
    note: "Live Groq call. Author synopsis in, HTML blurb out. Fails closed without the key.",
  },
  {
    name: "Caption alchemist",
    route: "POST /api/instagram/caption-generator",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "offered",
    note: "Live Groq call. Three captions from a book-scene description.",
  },
  {
    name: "Newsletter draft",
    route: "POST /api/mailerlite/generate-newsletter",
    status: "needs-keys",
    keys: "XAI_API_KEY",
    shelf: "offered",
    note: "Live xAI draft. Does not send mail. Hero image is optional and off in the hall.",
  },
  {
    name: "A+ content",
    route: "POST /api/bookclicker/aplus-generator",
    status: "needs-keys",
    keys: "XAI_API_KEY",
    shelf: "offered",
    note: "Live xAI layout plus image generation. Open the existing studio for the full run.",
  },
  {
    name: "Trailer studio",
    route: "POST /api/bookclicker/trailer-studio",
    status: "needs-keys",
    keys: "XAI_API_KEY",
    shelf: "offered",
    note: "Live xAI script and video prompt. Existing page left unchanged.",
  },
  {
    name: "Press release",
    route: "POST /api/pr-distribution/ap-writer",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "offered",
    note: "Live Groq AP-style draft from author-supplied facts.",
  },
  {
    name: "SEO planner",
    route: "POST /api/pr-distribution/seo-planner",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "offered",
    note: "Live Groq four-week plan for one book niche. Not a page drip.",
  },
  {
    name: "Sentiment, pasted reviews",
    route: "POST /api/bookclicker/sentiment-matrix",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "offered",
    note: "Live Groq read of text the author pastes. No retailer scrape.",
  },
  {
    name: "Ads notes",
    route: "POST /api/facebook/ads-optimizer",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "offered",
    note: "Live Groq read of metrics the author pastes. Ad spend stays outside credits.",
  },
  {
    name: "WhatsApp templates",
    route: "POST /api/whatsapp/template-generator",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "offered",
    note: "Live Groq drafts. Sending still needs the existing WhatsApp connection.",
  },
  {
    name: "Faceless reel",
    route: "POST /api/instagram/faceless-reels",
    status: "needs-keys",
    keys: "XAI_API_KEY",
    shelf: "offered",
    note: "Live xAI script, speech, and video. Long request. Existing page left unchanged.",
  },
  {
    name: "MailerLite group and subscriber",
    route: "POST /api/bookclicker/funnel-bridge",
    status: "needs-keys",
    keys: "MAILERLITE_API_KEY",
    shelf: "offered",
    note: "Live MailerLite Connect call on the author's account.",
  },
  {
    name: "MailerLite stats, fields, campaigns",
    route: "GET/POST /api/mailerlite/*",
    status: "needs-keys",
    keys: "MAILERLITE_API_KEY",
    shelf: "offered",
    note: "stats, dynamic-content, ab-test, export-scoring, sync-crm, and promo-blast call Connect. They fail closed without the key.",
  },
  {
    name: "Instagram and Facebook Graph",
    route: "/api/instagram/* and /api/facebook/* except group-spinner",
    status: "needs-keys",
    keys: "META_APP_ID, META_APP_SECRET, PAGE_ACCESS_TOKEN",
    shelf: "offered",
    note: "Existing Graph routes stay mounted. Publishing needs a real page token. Netherfiend does not replace them.",
  },
  {
    name: "MailerLite auto-responder",
    route: "POST /api/mailerlite/auto-responder",
    status: "broken",
    keys: "none",
    shelf: "hidden",
    note: "Returns a hardcoded tarot reply after a timeout. Not an author tool and not offered.",
  },
  {
    name: "In-memory AI approval queue",
    route: "POST /api/ai-approval",
    status: "broken",
    keys: "none",
    shelf: "hidden",
    note: "Unauthenticated process memory. Left in place. Netherfiend does not use it.",
  },
  {
    name: "Telegram hype copy",
    route: "POST /api/telegram/hype-bot",
    status: "needs-keys",
    keys: "GROQ_API_KEY",
    shelf: "hidden",
    note: "The route works, and the prompt is crypto-hype slang. Hidden from the author shelf. Code unchanged.",
  },
  {
    name: "Reddit reply engine",
    route: "POST /api/growth/reddit-engine",
    status: "withheld",
    keys: "GROQ_API_KEY",
    shelf: "hidden",
    note: "Cold-reply generator. Code kept. Not sold to authors.",
  },
  {
    name: "Facebook group spinner",
    route: "POST /api/facebook/group-spinner",
    status: "withheld",
    keys: "varies",
    shelf: "hidden",
    note: "Group automation. Code kept. Not sold to authors.",
  },
  {
    name: "Scrapers and pSEO collectors",
    route: "scripts/python/stealth_collector.py and related workers",
    status: "withheld",
    keys: "varies",
    shelf: "hidden",
    note: "Amazon, Goodreads, and lookalike collection stay in the repo and off the author shelf.",
  },
  {
    name: "Outreach and cold DM",
    route: "/outreach and /api/outreach/*",
    status: "withheld",
    keys: "varies",
    shelf: "hidden",
    note: "Cold contact tools stay mounted for the existing OS. Netherfiend does not offer them.",
  },
];

export function offeredModules(): ModuleAudit[] {
  return MODULE_AUDIT.filter((item) => item.shelf === "offered");
}

export function withheldModules(): ModuleAudit[] {
  return MODULE_AUDIT.filter((item) => item.shelf === "hidden");
}
