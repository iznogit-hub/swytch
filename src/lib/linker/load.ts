import linkerData from "@/data/linker/syndicates-sample.json";

export interface SyndicateAuthorSummary {
  penName: string;
  slug: string;
  tagline: string;
  avatarUrl: string;
  subscriberCount: string;
}

export interface SyndicateBundle {
  id: string;
  title: string;
  description: string;
  books: string[];
  retailPriceUsd: number;
  syndicatePriceUsd: number;
  discountPercent: number;
  perk: string;
}

export interface SyndicateStore {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  genre: string;
  bannerColor: string;
  accentColor: string;
  authorSlugs: string[];
  authors: SyndicateAuthorSummary[];
  combinedSubscribers: string;
  manifesto: string;
  bundles: SyndicateBundle[];
}

export interface SyndicatePing {
  id: string;
  authorSlug: string;
  authorName: string;
  avatarUrl: string;
  type: "arc_drop" | "launch_countdown" | "box_set_call" | "swap_request" | "festival_meet";
  typeLabel: string;
  badgeColor: string;
  title: string;
  detail: string;
  timeAgo: string;
  actionLabel: string;
  actionTarget: string;
}

export interface AIMatchRecommendation {
  id: string;
  author1: string;
  author2: string;
  compatibilityScore: number;
  mutualTropes: string[];
  audienceSynergy: string;
  recommendation: string;
}

export async function loadAllSyndicates(): Promise<SyndicateStore[]> {
  return linkerData.syndicates as SyndicateStore[];
}

export async function getSyndicateBySlug(slug: string): Promise<SyndicateStore | null> {
  const syndicates = await loadAllSyndicates();
  return syndicates.find((s) => s.slug.toLowerCase() === slug.toLowerCase()) ?? null;
}

export async function loadAllPings(): Promise<SyndicatePing[]> {
  return linkerData.pings as SyndicatePing[];
}

export async function loadAIMatches(): Promise<AIMatchRecommendation[]> {
  return linkerData.aiMatchRecommendations as AIMatchRecommendation[];
}

const SAMPLE_BOXSET_SLUGS = new Set(
  (linkerData.syndicates as SyndicateStore[]).flatMap((store) => store.bundles.map((bundle) => bundle.id))
);

/** Sample syndicate bundles must never reach a payment desk. */
export function isSampleBoxsetSlug(slug: string): boolean {
  return SAMPLE_BOXSET_SLUGS.has(slug);
}
