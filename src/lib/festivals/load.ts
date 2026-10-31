import sampleData from "@/data/festivals/festivals-sample.json";

export type FestivalTier = "T1" | "T2" | "T3" | "T4";

export interface Festival {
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
}

export interface FestivalFilters {
  tier?: FestivalTier[] | FestivalTier;
  country?: string;
  language?: string;
  genre?: string;
  month?: string;
  q?: string;
  sort?: "date" | "tier" | "name" | "country";
}

const TIER_ORDER: Record<FestivalTier, number> = {
  T1: 1,
  T2: 2,
  T3: 3,
  T4: 4,
};

/**
 * Normalized festival rows loaded from the JSON source.
 * In a future phase, this interface can swap to a Prisma DB query without changing callers.
 */
export async function loadAllFestivals(): Promise<Festival[]> {
  return sampleData as Festival[];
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

  if (filters.month && filters.month !== "all") {
    const target = filters.month.trim().toLowerCase();
    list = list.filter((f) => f.month?.toLowerCase() === target);
  }

  if (filters.q && filters.q.trim().length > 0) {
    const q = filters.q.trim().toLowerCase();
    list = list.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.city.toLowerCase().includes(q) ||
        f.country.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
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
      // Month-based sort
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const mA = a.month ? months.indexOf(a.month) : 99;
      const mB = b.month ? months.indexOf(b.month) : 99;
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

  return {
    total: all.length,
    countries,
    languages,
    genres,
  };
}
