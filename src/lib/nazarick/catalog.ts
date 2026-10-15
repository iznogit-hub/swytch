import matrix from "./feature-matrix.json";

export type TierId = "free" | "plus" | "pro";

export type MatrixTier =
  | "free"
  | "plus"
  | "pro"
  | "pro-cross-promo"
  | "plus-basic-pro-full"
  | "plus-monthly"
  | "plus-monthly-or-alacarte"
  | "alacarte"
  | "internal"
  | "excluded";

export interface MatrixFeature {
  n: number;
  name: string;
  sourcePath: string;
  kind: string;
  group: string;
  tierLabel: string;
  priceLabel: string;
  bot: string;
  compliance: string;
  tier: MatrixTier;
}

export interface TierPlan {
  id: TierId;
  name: string;
  monthlyUsd: number;
  annualMonthlyUsd: number;
  includedCredits: number;
  spendCapUsd: number | null;
  overageDiscount: number;
  books: number;
  website: string;
  magnetBooks: number;
  blurbPerMonth: number;
  newsletterPerMonth: number;
  seoPages: number | "all";
}

export interface CatalogModule {
  id: string;
  name: string;
  summary: string;
  priceUsd: number;
  cadence: "one-off" | "monthly" | "per-booking";
  credits: number | null;
  passThrough: boolean;
  /** Included without an extra charge on these tiers. */
  includedIn: TierId[];
  unlocksWebsite: boolean;
  compliance: string;
}

export interface CreditPack {
  id: string;
  label: string;
  paysUsd: number;
  credits: number;
  bonusLabel: string;
}

const TIER_MAP: Record<string, MatrixTier> = {
  Free: "free",
  Plus: "plus",
  Pro: "pro",
  "Pro (cross-promo only)": "pro-cross-promo",
  "Plus (basic) / Pro (full)": "plus-basic-pro-full",
  "Plus (1/mo)": "plus-monthly",
  "Plus (1/mo), else à la carte": "plus-monthly-or-alacarte",
  "à la carte": "alacarte",
  Internal: "internal",
  Excluded: "excluded",
};

export const FEATURE_MATRIX: MatrixFeature[] = (matrix as Omit<MatrixFeature, "tier">[]).map(
  (row) => ({
    ...row,
    tier: TIER_MAP[row.tierLabel] ?? "internal",
  }),
);

export const TIERS: TierPlan[] = [
  {
    id: "free",
    name: "Free",
    monthlyUsd: 0,
    annualMonthlyUsd: 0,
    includedCredits: 0,
    spendCapUsd: null,
    overageDiscount: 0,
    books: 1,
    website: "Preview only, until a paid unlock",
    magnetBooks: 0,
    blurbPerMonth: 0,
    newsletterPerMonth: 0,
    seoPages: 0,
  },
  {
    id: "plus",
    name: "Plus",
    monthlyUsd: 29,
    annualMonthlyUsd: 24,
    includedCredits: 30,
    spendCapUsd: 100,
    overageDiscount: 0,
    books: 3,
    website: "Unlocked. One template site",
    magnetBooks: 1,
    blurbPerMonth: 1,
    newsletterPerMonth: 1,
    seoPages: 1,
  },
  {
    id: "pro",
    name: "Pro",
    monthlyUsd: 99,
    annualMonthlyUsd: 84,
    includedCredits: 120,
    spendCapUsd: 300,
    overageDiscount: 0.1,
    books: 10,
    website: "Unlocked. Custom domain and multiple book pages",
    magnetBooks: 10,
    blurbPerMonth: 4,
    newsletterPerMonth: 4,
    seoPages: "all",
  },
];

/** Approved à-la-carte price book. 1 credit = $1. Pass-through fees are never credits. */
export const MODULES: CatalogModule[] = [
  {
    id: "A1",
    name: "Onboarding and brand profile",
    summary: "Pen name, books, consent, and the per-author config.",
    priceUsd: 0,
    cadence: "one-off",
    credits: 0,
    passThrough: false,
    includedIn: ["free", "plus", "pro"],
    unlocksWebsite: false,
    compliance: "Consent and a rights confirmation. Minimal personal data.",
  },
  {
    id: "A2",
    name: "Author website",
    summary: "One to three template pages. Preview on Free. Unlocks with Plus, Pro, or any module of $29 or more.",
    priceUsd: 0,
    cadence: "one-off",
    credits: 0,
    passThrough: false,
    includedIn: ["free", "plus", "pro"],
    unlocksWebsite: false,
    compliance: "Custom domain, when used, is billed at cost.",
  },
  {
    id: "A3",
    name: "Book SEO page",
    summary: "One curated page per book with Book JSON-LD. No mass page drip.",
    priceUsd: 29,
    cadence: "one-off",
    credits: 29,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "One page per book. Not a pSEO drip.",
  },
  {
    id: "A3+",
    name: "SEO upkeep",
    summary: "Monthly refresh of the curated book page.",
    priceUsd: 29,
    cadence: "monthly",
    credits: 29,
    passThrough: false,
    includedIn: [],
    unlocksWebsite: true,
    compliance: "Still one page per book.",
  },
  {
    id: "A4",
    name: "Approval log",
    summary: "Every send or schedule records a payload hash, approver, and timestamp.",
    priceUsd: 0,
    cadence: "one-off",
    credits: 0,
    passThrough: false,
    includedIn: ["free", "plus", "pro"],
    unlocksWebsite: false,
    compliance: "The gate stays on. Rules may auto-approve later. The log is not removed.",
  },
  {
    id: "B1",
    name: "Blurb optimization",
    summary: "Three variants and one revision. You approve the final copy.",
    priceUsd: 39,
    cadence: "one-off",
    credits: 39,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "Author approves the final blurb.",
  },
  {
    id: "B2",
    name: "A+ content copy",
    summary: "Copy pack for Amazon A+ modules.",
    priceUsd: 49,
    cadence: "one-off",
    credits: 49,
    passThrough: false,
    includedIn: [],
    unlocksWebsite: true,
    compliance: "Must follow Amazon A+ content rules.",
  },
  {
    id: "B3",
    name: "Book trailer",
    summary: "A trailer cut from assets you supply.",
    priceUsd: 99,
    cadence: "one-off",
    credits: 99,
    passThrough: false,
    includedIn: [],
    unlocksWebsite: true,
    compliance: "Licensed music and images only.",
  },
  {
    id: "B4",
    name: "Reader sentiment summary",
    summary: "A summary of review exports you upload.",
    priceUsd: 0,
    cadence: "one-off",
    credits: 0,
    passThrough: false,
    includedIn: ["pro"],
    unlocksWebsite: false,
    compliance: "Author-supplied text only. No retailer scraping. Star ratings are not a selection score.",
  },
  {
    id: "B6",
    name: "Social caption pack",
    summary: "Thirty captions and hashtags, with ad disclosure where it applies.",
    priceUsd: 29,
    cadence: "one-off",
    credits: 29,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "Disclose paid partnerships.",
  },
  {
    id: "C1",
    name: "MailerLite setup",
    summary: "Groups, tags, and double opt-in on the author's own MailerLite account.",
    priceUsd: 79,
    cadence: "one-off",
    credits: 79,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "The author owns the list. The MailerLite plan is not paid in credits.",
  },
  {
    id: "C2",
    name: "Welcome sequence",
    summary: "Four emails: deliver, story, question, soft next step. No review ask.",
    priceUsd: 99,
    cadence: "one-off",
    credits: 99,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "CAN-SPAM identity, postal address, and unsubscribe. Approval-gated.",
  },
  {
    id: "C3",
    name: "Monthly newsletter",
    summary: "A draft plus a schedule. Plus includes one a month. Pro includes four.",
    priceUsd: 39,
    cadence: "monthly",
    credits: 39,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "Approval before send.",
  },
  {
    id: "C5",
    name: "List hygiene",
    summary: "Engagement report and a sunset pass for inactive subscribers.",
    priceUsd: 15,
    cadence: "monthly",
    credits: 15,
    passThrough: false,
    includedIn: [],
    unlocksWebsite: false,
    compliance: "No bought or rented lists.",
  },
  {
    id: "C6",
    name: "Sender domain authentication",
    summary: "SPF, DKIM, and DMARC checklist before marketing mail goes out.",
    priceUsd: 49,
    cadence: "one-off",
    credits: 49,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "Marketing sends wait on a verified sender.",
  },
  {
    id: "D1",
    name: "Free-chapter landing",
    summary: "Email gate, double opt-in, watermarked PDF or EPUB, expiring link.",
    priceUsd: 9,
    cadence: "monthly",
    credits: 9,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: false,
    compliance: "Unticked consent. Watermark. No delivery before confirmation.",
  },
  {
    id: "D2",
    name: "ARC campaign",
    summary: "Applications, queued screening, day 7/14/21 reminders, review-link capture.",
    priceUsd: 99,
    cadence: "one-off",
    credits: 99,
    passThrough: true,
    includedIn: [],
    unlocksWebsite: true,
    compliance: "Honest review, not required. No incentives. Platform fees are passed through, never in credits.",
  },
  {
    id: "E1",
    name: "Telegram reader bot",
    summary: "Deep links, /chapter, /subscribe, and /arc. Opt-in only.",
    priceUsd: 79,
    cadence: "one-off",
    credits: 79,
    passThrough: false,
    includedIn: ["plus", "pro"],
    unlocksWebsite: true,
    compliance: "Broadcasts are approval-gated. No fake readers.",
  },
  {
    id: "E1+",
    name: "Telegram community upkeep",
    summary: "Scheduled posts, hype-bot copy, and challenges that are not tied to reviews.",
    priceUsd: 49,
    cadence: "monthly",
    credits: 49,
    passThrough: false,
    includedIn: ["pro"],
    unlocksWebsite: true,
    compliance: "Never tie a reward to a review.",
  },
  {
    id: "F1",
    name: "Instagram and Facebook scheduling",
    summary: "Reels and stories on the author's own accounts.",
    priceUsd: 49,
    cadence: "monthly",
    credits: 49,
    passThrough: false,
    includedIn: ["pro"],
    unlocksWebsite: true,
    compliance: "Unavailable until Meta business verification.",
  },
  {
    id: "F3",
    name: "Ads management",
    summary: "Meta or Amazon ads management. Ad spend is separate.",
    priceUsd: 149,
    cadence: "monthly",
    credits: 149,
    passThrough: true,
    includedIn: [],
    unlocksWebsite: true,
    compliance: "Author pays the ad spend. Two-month minimum when billing exists. Not sold per review.",
  },
  {
    id: "G1",
    name: "Press release",
    summary: "Writing only. Distribution is at cost.",
    priceUsd: 99,
    cadence: "one-off",
    credits: 99,
    passThrough: true,
    includedIn: [],
    unlocksWebsite: true,
    compliance: "Sponsored placements must be labelled. No unverified news-site claims.",
  },
  {
    id: "G2",
    name: "Cross-promo coordination",
    summary: "Newsletter swaps between opted-in partners. Lists are not shared.",
    priceUsd: 29,
    cadence: "monthly",
    credits: 29,
    passThrough: false,
    includedIn: ["pro"],
    unlocksWebsite: true,
    compliance: "Opt-in partners only. Approval-gated.",
  },
  {
    id: "PROMO",
    name: "Promo-site booking concierge",
    summary: "We place the booking. The vendor fee is passed through at cost.",
    priceUsd: 25,
    cadence: "per-booking",
    credits: null,
    passThrough: true,
    includedIn: [],
    unlocksWebsite: false,
    compliance: "Vendor fees are never paid in credits.",
  },
  {
    id: "G4",
    name: "Reddit advisory",
    summary: "A manual, rule-compliant note on how to show up. No automated posts.",
    priceUsd: 49,
    cadence: "one-off",
    credits: 49,
    passThrough: false,
    includedIn: [],
    unlocksWebsite: true,
    compliance: "Advisory only. No automated posting.",
  },
];

export const CREDIT_PACKS: CreditPack[] = [
  { id: "small", label: "Small", paysUsd: 25, credits: 25, bonusLabel: "0%" },
  { id: "medium", label: "Medium", paysUsd: 100, credits: 110, bonusLabel: "10%" },
  { id: "large", label: "Large", paysUsd: 300, credits: 345, bonusLabel: "15%" },
  { id: "launch", label: "Launch", paysUsd: 500, credits: 600, bonusLabel: "20%" },
];

export const CREDIT_FACE_VALUE_USD = 1;
export const WEBSITE_UNLOCK_MIN_USD = 29;

export function tierById(id: TierId): TierPlan {
  const tier = TIERS.find((item) => item.id === id);
  if (!tier) throw new Error(`Unknown tier ${id}`);
  return tier;
}

export function moduleById(id: string): CatalogModule | undefined {
  return MODULES.find((item) => item.id === id);
}

export function excludedFeatures(): MatrixFeature[] {
  return FEATURE_MATRIX.filter((feature) => feature.tier === "excluded");
}

export function internalFeatures(): MatrixFeature[] {
  return FEATURE_MATRIX.filter((feature) => feature.tier === "internal");
}

export function authorFacingFeatures(): MatrixFeature[] {
  return FEATURE_MATRIX.filter(
    (feature) => feature.tier !== "excluded" && feature.tier !== "internal",
  );
}

export type Cell = "yes" | "basic" | "addon" | "no";

export function comparisonCell(feature: MatrixFeature, tier: TierId): Cell {
  const tag = feature.tier;
  if (tag === "excluded" || tag === "internal") return "no";
  if (tag === "alacarte") return "addon";
  if (tag === "free") return "yes";
  if (
    tag === "plus" ||
    tag === "plus-monthly" ||
    tag === "plus-monthly-or-alacarte" ||
    tag === "plus-basic-pro-full"
  ) {
    if (tier === "free") return "no";
    if (tag === "plus-basic-pro-full" && tier === "plus") return "basic";
    return "yes";
  }
  if (tag === "pro" || tag === "pro-cross-promo") {
    return tier === "pro" ? "yes" : "no";
  }
  return "no";
}

export function moduleIncluded(tier: TierId, moduleId: string): boolean {
  const mod = moduleById(moduleId);
  if (!mod) return false;
  return mod.includedIn.includes(tier);
}

export function websiteUnlocked(input: { tier: TierId; moduleIds: string[] }): boolean {
  if (input.tier === "plus" || input.tier === "pro") return true;
  return input.moduleIds.some((id) => {
    const mod = moduleById(id);
    if (!mod || mod.includedIn.includes("free")) return false;
    return mod.priceUsd >= WEBSITE_UNLOCK_MIN_USD;
  });
}

export interface QuoteLine {
  id: string;
  label: string;
  usd: number;
  cadence: CatalogModule["cadence"] | "subscription";
  included: boolean;
  passThrough: boolean;
}

export interface Quote {
  tier: TierId;
  interval: "monthly" | "annual";
  recurringUsd: number;
  annualTotalUsd: number | null;
  extraMonthlyUsd: number;
  oneOffUsd: number;
  includedCredits: number;
  spendCapUsd: number | null;
  overageDiscount: number;
  website: "preview" | "unlocked";
  lines: QuoteLine[];
}

export function quoteSelection(input: {
  tier: TierId;
  interval: "monthly" | "annual";
  moduleIds: string[];
}): Quote {
  const tier = tierById(input.tier);
  const recurring = input.interval === "annual" ? tier.annualMonthlyUsd : tier.monthlyUsd;
  const lines: QuoteLine[] = [
    {
      id: `tier:${tier.id}`,
      label: `${tier.name} subscription`,
      usd: recurring,
      cadence: "subscription",
      included: false,
      passThrough: false,
    },
  ];

  let extraMonthly = 0;
  let oneOff = 0;
  const seen = new Set<string>();

  for (const id of input.moduleIds) {
    if (seen.has(id)) continue;
    seen.add(id);
    const mod = moduleById(id);
    if (!mod || mod.priceUsd === 0) continue;
    const included = mod.includedIn.includes(input.tier);
    const usd = included ? 0 : mod.priceUsd;
    lines.push({
      id: mod.id,
      label: mod.name,
      usd,
      cadence: mod.cadence,
      included,
      passThrough: mod.passThrough,
    });
    if (included) continue;
    if (mod.cadence === "monthly") extraMonthly += usd;
    else oneOff += usd;
  }

  return {
    tier: input.tier,
    interval: input.interval,
    recurringUsd: recurring,
    annualTotalUsd: input.interval === "annual" ? tier.annualMonthlyUsd * 12 : null,
    extraMonthlyUsd: extraMonthly,
    oneOffUsd: oneOff,
    includedCredits: tier.includedCredits,
    spendCapUsd: tier.spendCapUsd,
    overageDiscount: tier.overageDiscount,
    website: websiteUnlocked(input) ? "unlocked" : "preview",
    lines,
  };
}

export function bookLimit(tier: TierId): number {
  return tierById(tier).books;
}

export function magnetAllowance(tier: TierId, moduleIds: string[]): number {
  const tierAllowance = tierById(tier).magnetBooks;
  if (moduleIds.includes("D1")) return Math.max(tierAllowance, 1);
  return tierAllowance;
}

export function seoAllowance(tier: TierId, moduleIds: string[]): number | "all" {
  const base = tierById(tier).seoPages;
  if (base === "all") return "all";
  const extras = moduleIds.filter((id) => id === "A3" || id === "A3+").length;
  if (tier === "free") return extras;
  return Math.max(base, extras);
}

export function groupedAuthorFeatures(): { group: string; features: MatrixFeature[] }[] {
  const groups: { group: string; features: MatrixFeature[] }[] = [];
  for (const feature of authorFacingFeatures()) {
    const current = groups.find((group) => group.group === feature.group);
    if (current) current.features.push(feature);
    else groups.push({ group: feature.group, features: [feature] });
  }
  return groups;
}
