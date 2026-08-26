import { describe, it, expect } from "vitest";
import { SpintaxEngine } from "./spintax-engine";
import { DraftGenerator } from "./draft-generator";
import { IntentClassifier } from "./intent-classifier";
import { OutreachLead } from "./types";
import { transformRawMapsLead, generateSyntheticBatch } from "../../../scripts/ingest-leads";

describe("Outreach AI Engine & Spintax", () => {
  it("should evaluate flat and nested spintax correctly", () => {
    const template = "{Hey|Hi|Hello} {there|friend}, {how are you|hope you are well}!";
    const result = SpintaxEngine.spin(template);
    expect(result).toMatch(/^(Hey|Hi|Hello) (there|friend), (how are you|hope you are well)!$/);
  });

  it("should hydrate token placeholders accurately", () => {
    const template = "Hello {{BUSINESS_NAME}} in {{CITY}}!";
    const tokens = { BUSINESS_NAME: "Inksmith", CITY: "South Delhi" };
    const result = SpintaxEngine.hydrateTokens(template, tokens);
    expect(result).toBe("Hello Inksmith in South Delhi!");
  });

  it("should calculate correct number of permutations", () => {
    const template = "{A|B|C} {1|2} {X|Y|Z|W}";
    const count = SpintaxEngine.calculatePermutations(template);
    expect(count).toBe(3 * 2 * 4); // 24 permutations
  });

  it("should generate niche-specific personalized drafts with Growth Pack hooks", () => {
    const sampleLead: OutreachLead = {
      id: "lead_123",
      businessName: "Iron Needle Tattoo",
      nicheKey: "tattoo",
      city: "Bandra, Mumbai",
      phone: "919876543210",
      mapsRating: 4.9,
      reviewCount: 180,
      websiteQuality: "missing",
      status: "drafted",
      leadScore: 95,
      draftMessage: "",
      intentStatus: "NONE",
      createdAt: new Date().toISOString(),
      source: "google_maps",
    };

    const draft = DraftGenerator.generateDraft(sampleLead, { variant: "growth_pack", seed: 42 });
    expect(draft.message).toBeDefined();
    expect(draft.message.length).toBeGreaterThan(50);
    expect(draft.demoUrl).toContain("/niche/tattoo");
    expect(draft.message).toMatch(/Bandra|Tattoo|₹9,999|Iron Needle/i);
  });

  it("should classify inbound demo intent correctly", () => {
    const sampleLead: OutreachLead = {
      id: "lead_456",
      businessName: "Studio Forma Interiors",
      nicheKey: "interior_design",
      city: "South Delhi",
      phone: "919876543211",
      status: "sent",
      leadScore: 90,
      draftMessage: "Test",
      intentStatus: "NONE",
      createdAt: new Date().toISOString(),
      source: "google_maps",
    };

    const reply1 = IntentClassifier.classify("Haan live demo link bhejo", sampleLead);
    expect(reply1.intent).toBe("DEMO_REQUESTED");
    expect(reply1.suggestedAutoReply).toContain("/niche/interior_design");

    const reply2 = IntentClassifier.classify("What is the cost?", sampleLead);
    expect(reply2.intent).toBe("PRICING_INQUIRY");
    expect(reply2.suggestedAutoReply).toContain("₹9,999");

    const reply3 = IntentClassifier.classify("Not interested stop messaging", sampleLead);
    expect(reply3.intent).toBe("NOT_INTERESTED");
    expect(reply3.shouldNotifyAdmin).toBe(false);
  });

  it("should ingest and score Google Maps leads accurately", () => {
    const rawData = {
      name: "Velvet Reel Cinema",
      phone: "+91 98765 43210",
      city: "Bandra",
      rating: "4.9",
      reviews: "150",
      website: null,
    };

    const transformed = transformRawMapsLead(rawData, "film_camera");
    expect(transformed.businessName).toBe("Velvet Reel Cinema");
    expect(transformed.phone).toBe("919876543210");
    expect(transformed.leadScore).toBeGreaterThanOrEqual(90);
    expect(transformed.draftMessage.length).toBeGreaterThan(30);
  });

  it("should generate synthetic lead batches for instant testing", () => {
    const batch = generateSyntheticBatch("interior_design", "South Delhi", 3);
    expect(batch.length).toBe(3);
    expect(batch[0].nicheKey).toBe("interior_design");
    expect(batch[0].city).toBe("South Delhi");
    expect(batch[0].phone.startsWith("91")).toBe(true);
  });
});
