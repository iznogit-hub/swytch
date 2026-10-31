import sampleData from "@/data/festivals/festivals-sample.json";

export type FestivalTier = "T1" | "T2" | "T3" | "T4";

/** Every key on the research dossier. All values may be null. */
export interface FestivalDetails {
  accessibility: string | null;
  accommodation_notes: string | null;
  age_policy: string | null;
  audience_profile: string | null;
  author_participation: string | null;
  awards_given: string | null;
  contact_url: string | null;
  description: string | null;
  duration_days: number | null;
  exhibitor_or_table_info: string | null;
  fact_sources: Record<string, string[] | null> | null;
  format: string | null;
  founded_year: number | null;
  genres_focus_notes: string | null;
  image_credit: string | null;
  image_url: string | null;
  language_notes: string | null;
  last_verified: string | null;
  nearest_airport_and_transport: string | null;
  next_edition_dates: string | null;
  notable_past_guests: string[] | null;
  organizer: string | null;
  past_editions: Array<number | string> | null;
  programme_highlights: string | null;
  social_links: Record<string, string | null> | null;
  sources: string[] | null;
  submission_deadline: string | null;
  ticket_info: string | null;
  typical_attendance: number | string | null;
  venue: string | null;
}

/** Fields the globe and the list need. `details` stays off this shape. */
export interface FestivalListItem {
  id: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  dates: string;
  month: string | null;
  language: string;
  genres: string[];
  tier: FestivalTier;
  tier_label: string;
  url: string;
  description: string;
  format: string | null;
}

export interface Festival extends FestivalListItem {
  details?: FestivalDetails | null;
}

export interface FestivalFilters {
  tier?: FestivalTier[] | FestivalTier;
  country?: string;
  language?: string;
  genre?: string;
  month?: string;
  format?: string;
  q?: string;
  sort?: "date" | "tier" | "name" | "country";
}

export const FESTIVAL_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

const TIER_ORDER: Record<FestivalTier, number> = {
  T1: 1,
  T2: 2,
  T3: 3,
  T4: 4,
};

/** List payload: one format string, no nested dossier. */
export function toFestivalListItem(festival: Festival): FestivalListItem {
  return {
    id: festival.id,
    name: festival.name,
    city: festival.city,
    country: festival.country,
    lat: festival.lat,
    lng: festival.lng,
    dates: festival.dates,
    month: festival.month,
    language: festival.language,
    genres: festival.genres,
    tier: festival.tier,
    tier_label: festival.tier_label,
    url: festival.url,
    description: festival.description,
    format: festival.details?.format ?? festival.format ?? null,
  };
}

export function festivalFormat(festival: Festival): string | null {
  return festival.details?.format ?? festival.format ?? null;
}

/**
 * Normalized festival rows loaded from the JSON source.
 * In a future phase, this interface can swap to a Prisma DB query without changing callers.
 */
export async function loadAllFestivals(): Promise<Festival[]> {
  return sampleData as unknown as Festival[];
}

export async function loadFestivalById(id: string): Promise<Festival | null> {
  const festivals = await loadAllFestivals();
  return festivals.find((f) => f.id === id) ?? null;
}

export async function filterFestivals(filters: FestivalFilters = {}): Promise<Festival[]> {
  let list = await loadAllFestivals();

  if (filters.tier) {
    const tiers = Array.isArray(filters.tier) ? filters.tier : [filters.tier];
    if (tiers.length > 0) {
      list = list.filter((f) => tiers.includes(f.tier));
    }
  }

  if (filters.country && filters.country !== "all") {
    const target = filters.country.trim().toLowerCase();
    list = list.filter((f) => f.country.toLowerCase() === target);
  }

  if (filters.language && filters.language !== "all") {
    const target = filters.language.trim().toLowerCase();
    list = list.filter((f) => f.language.toLowerCase().includes(target));
  }

  if (filters.genre && filters.genre !== "all") {
    const target = filters.genre.trim().toLowerCase();
    list = list.filter((f) =>
      f.genres.some((g) => g.toLowerCase().includes(target))
    );
  }

  if (filters.month === "tba") {
    list = list.filter((f) => !f.month);
  } else if (filters.month && filters.month !== "all") {
    const target = filters.month.trim().toLowerCase();
    list = list.filter((f) => f.month?.toLowerCase() === target);
  }

  if (filters.format && filters.format !== "all") {
    const target = filters.format.trim().toLowerCase();
    list = list.filter((f) => (festivalFormat(f) ?? "").toLowerCase() === target);
  }

  if (filters.q && filters.q.trim().length > 0) {
    const q = filters.q.trim().toLowerCase();
    list = list.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.city.toLowerCase().includes(q) ||
        f.country.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        (festivalFormat(f) ?? "").toLowerCase().includes(q) ||
        f.genres.some((g) => g.toLowerCase().includes(q))
    );
  }

  const sort = filters.sort ?? "tier";
  list = [...list].sort((a, b) => {
    if (sort === "tier") {
      const diff = TIER_ORDER[a.tier] - TIER_ORDER[b.tier];
      return diff !== 0 ? diff : a.name.localeCompare(b.name);
    }
    if (sort === "name") {
      return a.name.localeCompare(b.name);
    }
    if (sort === "country") {
      const diff = a.country.localeCompare(b.country);
      return diff !== 0 ? diff : a.name.localeCompare(b.name);
    }
    if (sort === "date") {
      const mA = a.month ? FESTIVAL_MONTHS.indexOf(a.month as (typeof FESTIVAL_MONTHS)[number]) : 99;
      const mB = b.month ? FESTIVAL_MONTHS.indexOf(b.month as (typeof FESTIVAL_MONTHS)[number]) : 99;
      return mA - mB || a.name.localeCompare(b.name);
    }
    return 0;
  });

  return list;
}

export async function getFestivalMetadata() {
  const all = await loadAllFestivals();
  const countries = Array.from(new Set(all.map((f) => f.country))).sort();
  const languages = Array.from(new Set(all.map((f) => f.language))).sort();
  const genreSet = new Set<string>();
  all.forEach((f) => f.genres.forEach((g) => genreSet.add(g.trim())));
  const genres = Array.from(genreSet).sort();
  const formats = Array.from(
    new Set(all.map((f) => festivalFormat(f)).filter((value): value is string => Boolean(value)))
  ).sort();
  const months = FESTIVAL_MONTHS.filter((month) => all.some((f) => f.month === month));

  return {
    total: all.length,
    undated: all.filter((f) => !f.month).length,
    countries,
    languages,
    genres,
    formats,
    months,
  };
}
