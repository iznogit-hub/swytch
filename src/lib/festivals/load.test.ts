import { describe, expect, it } from "vitest";
import { clusterFestivals } from "./cluster";
import { filterFestivals, loadAllFestivals, toFestivalListItem, type FestivalListItem } from "./load";

describe("festival dossier projection", () => {
  it("keeps undated rows and strips nested details from the list shape", async () => {
    const all = await loadAllFestivals();
    const undated = all.filter((row) => !row.month);
    expect(undated.length).toBeGreaterThan(0);

    const tba = await filterFestivals({ month: "tba" });
    expect(tba).toHaveLength(undated.length);

    const listed = all.map(toFestivalListItem);
    expect(listed).toHaveLength(all.length);
    expect(listed[0]).not.toHaveProperty("details");
    expect(listed.every((row) => "format" in row)).toBe(true);
  });

  it("clusters a crowded map without dropping the roster", () => {
    const rows: FestivalListItem[] = Array.from({ length: 120 }, (_, index) => ({
      id: `f-${index}`,
      name: `Fest ${index}`,
      city: "City",
      country: "Country",
      lat: (index % 12) * 3,
      lng: (index % 10) * 3,
      dates: "see notes",
      month: index % 5 === 0 ? null : "Jun",
      language: "English",
      genres: ["horror"],
      tier: index % 4 === 0 ? "T1" : "T4",
      tier_label: "T4 Seed",
      url: "https://example.com",
      description: "",
      format: "in-person",
    }));
    const clusters = clusterFestivals(rows, 8);
    expect(clusters.length).toBeLessThan(rows.length);
    expect(clusters.reduce((sum, cluster) => sum + cluster.count, 0)).toBe(rows.length);
  });
});
