import type { FestivalListItem, FestivalTier } from "./load";

const TIER_RANK: Record<FestivalTier, number> = { T1: 1, T2: 2, T3: 3, T4: 4 };

export interface FestivalCluster {
  festival: FestivalListItem;
  count: number;
  lat: number;
  lng: number;
}

/**
 * Grid-cluster pins so a full roster does not paint hundreds of overlapping dots.
 * The representative pin is the highest tier in the cell.
 */
export function clusterFestivals(festivals: FestivalListItem[], cellDegrees = 8): FestivalCluster[] {
  const cells = new Map<string, FestivalListItem[]>();
  for (const festival of festivals) {
    if (!Number.isFinite(festival.lat) || !Number.isFinite(festival.lng)) continue;
    const key = `${Math.round(festival.lat / cellDegrees)}:${Math.round(festival.lng / cellDegrees)}`;
    const group = cells.get(key);
    if (group) group.push(festival);
    else cells.set(key, [festival]);
  }

  const clusters: FestivalCluster[] = [];
  for (const group of cells.values()) {
    const ranked = [...group].sort(
      (a, b) => TIER_RANK[a.tier] - TIER_RANK[b.tier] || a.name.localeCompare(b.name)
    );
    const representative = ranked[0];
    if (!representative) continue;
    const lat = group.reduce((sum, row) => sum + row.lat, 0) / group.length;
    const lng = group.reduce((sum, row) => sum + row.lng, 0) / group.length;
    clusters.push({ festival: representative, count: group.length, lat, lng });
  }
  return clusters;
}

export type GlobePinMode = "cluster" | "majors" | "all";

export function pinsForGlobe(festivals: FestivalListItem[], mode: GlobePinMode): FestivalCluster[] {
  const source = mode === "majors" ? festivals.filter((row) => row.tier === "T1" || row.tier === "T2") : festivals;
  if (mode === "cluster" && source.length > 80) return clusterFestivals(source);
  return source.map((festival) => ({ festival, count: 1, lat: festival.lat, lng: festival.lng }));
}
