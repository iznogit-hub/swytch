import { describe, it, expect } from "vitest";
import { CommunityRadarEngine, CommunityGroup } from "./community-radar";

describe("Community Node & Inquiry Radar Engine", () => {
  const sampleGroup: CommunityGroup = {
    id: "group_noida_res",
    name: "Noida Sector 75 Residents",
    platform: "whatsapp",
    inviteUrl: "https://chat.whatsapp.com/test",
    city: "Noida",
    nicheCategory: "interior_design",
    memberCount: 450,
    extractedMembersCount: 120,
    activeSignalsCount: 5,
    status: "monitoring",
    addedAt: new Date().toISOString(),
    isPublicNode: false,
  };

  it("detects high-intent interior design inquiry in group chat", () => {
    const message = "Guys, can someone recommend a good interior designer for a 3BHK renovation in Noida?";
    const signal = CommunityRadarEngine.analyzeGroupMessage(message, sampleGroup, "Rahul Sharma", "+919876543210");

    expect(signal).not.toBeNull();
    expect(signal?.matchedNicheKey).toBe("interior_design");
    expect(signal?.intentConfidence).toBeGreaterThanOrEqual(0.7);
    expect(signal?.suggestedQuickResponse).toContain("Rahul Sharma");
    expect(signal?.suggestedQuickResponse).toContain("/niche/interior_design");
  });

  it("detects wedding photography recommendation requests", () => {
    const message = "Need suggestions for a pre-wedding photographer for December shoot!";
    const signal = CommunityRadarEngine.analyzeGroupMessage(message, sampleGroup, "Simran");

    expect(signal).not.toBeNull();
    expect(signal?.matchedNicheKey).toBe("film_camera");
    expect(signal?.suggestedQuickResponse).toContain("/niche/film_camera");
  });

  it("safely ignores casual, non-intent chatter in groups", () => {
    const casual = "Good morning everyone! Have a great Sunday!";
    const signal = CommunityRadarEngine.analyzeGroupMessage(casual, sampleGroup);
    expect(signal).toBeNull();
  });

  it("generates structured Value Drop campaigns with safety stagger delay", () => {
    const campaign = CommunityRadarEngine.generateValueDrop("interior_design", "Studio Forma", "South Delhi");
    expect(campaign.title).toContain("Costly Mistakes");
    expect(campaign.staggerDelayMinutes).toBe(45);
    expect(campaign.content).toContain("Studio Forma");
  });

  it("returns curated community nodes library", () => {
    const nodes = CommunityRadarEngine.getCuratedCommunityNodes();
    expect(nodes.length).toBeGreaterThanOrEqual(4);
    expect(nodes[0].city).toBeDefined();
    expect(nodes[0].inviteUrl).toBeDefined();
  });
});
