import { describe, it, expect } from "vitest";
import { VIPBroadcasterEngine } from "./vip-broadcaster";

describe("VIPBroadcasterEngine", () => {
  it("generates natural Spintax drops with influencer handle and VIP link", () => {
    const handle = "naina_growth";
    const vipLink = "https://loyalties.network/vip/naina_growth";

    const dropCasual = VIPBroadcasterEngine.generateGroupPRDrop(handle, vipLink, "casual");
    expect(dropCasual).toContain("naina_growth");
    expect(dropCasual).toContain(vipLink);

    const dropInsider = VIPBroadcasterEngine.generateGroupPRDrop(handle, vipLink, "insider");
    expect(dropInsider).toContain("naina_growth");
    expect(dropInsider).toContain(vipLink);

    const dropTactical = VIPBroadcasterEngine.generateGroupPRDrop(handle, vipLink, "tactical");
    expect(dropTactical).toContain("naina_growth");
    expect(dropTactical).toContain(vipLink);
  });

  it("calculates safe group jitter between 3 and 12 minutes", () => {
    const jitter = VIPBroadcasterEngine.getSafeGroupJitterMs(3, 12);
    expect(jitter).toBeGreaterThanOrEqual(180 * 1000);
    expect(jitter).toBeLessThanOrEqual(720 * 1000);
  });

  it("executes safe group dispatch across multiple communities", async () => {
    const logs = await VIPBroadcasterEngine.dispatchToGroupsSafely({
      influencerName: "Naina",
      influencerHandle: "@naina",
      vipLink: "https://loyalties.network/vip/naina",
      targetGroups: [
        { id: "grp_delhi_founders", name: "Delhi NCR Startup Hub", platform: "whatsapp" },
        { id: "grp_blr_d2c", name: "Bengaluru D2C Founders", platform: "telegram" },
      ],
    });

    expect(logs.length).toBe(2);
    expect(logs[0].status).toBe("SENT");
    expect(logs[1].status).toBe("SENT");
    expect(logs[0].platform).toBe("whatsapp");
    expect(logs[1].platform).toBe("telegram");
  });
});
