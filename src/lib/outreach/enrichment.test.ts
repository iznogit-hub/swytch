import { describe, it, expect } from "vitest";
import { EnrichmentEngine } from "./enrichment";

describe("Pillar 1: God-Mode Enrichment Engine", () => {
  it("extracts recurring complaint vectors from 1-3 star reviews", () => {
    const reviews = [
      { text: "Loved the tattoo artists, amazing work!", rating: 5 },
      { text: "Great ambience and clean studio", rating: 5 },
      { text: "Nobody answered my phone call for appointment booking, had to wait 45 mins", rating: 2 },
    ];

    const snippets = EnrichmentEngine.extractReviewPainPoints(reviews);
    expect(snippets.length).toBe(1);
    expect(snippets[0]).toContain("appointment booking");
  });

  it("calculates God-Mode priority score and identifies leverage angles", async () => {
    const enriched = await EnrichmentEngine.enrichLead({
      businessName: "Dark Needle Tattoos",
      city: "Bandra, Mumbai",
      websiteUrl: "http://darkneedletattoos.in",
      mapsRating: 4.8,
      totalReviews: 120,
      reviewsSample: [
        { text: "Great work but difficult appointment booking", rating: 2 }
      ]
    });

    expect(enriched.godModeScore).toBeGreaterThanOrEqual(80);
    expect(enriched.leverageAngle).toBeDefined();
    expect(enriched.pageSpeedScore).toBeDefined();
  });

  it("handles leads with no website as high priority targets", async () => {
    const enriched = await EnrichmentEngine.enrichLead({
      businessName: "Iron & Ink Atelier",
      city: "South Delhi",
      websiteUrl: null,
      mapsRating: 4.9,
      totalReviews: 85,
    });

    expect(enriched.hasWebsite).toBe(false);
    expect(enriched.godModeScore).toBeGreaterThanOrEqual(90);
  });
});
