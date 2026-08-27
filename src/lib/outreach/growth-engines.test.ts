import { describe, it, expect } from "vitest";
import { 
  ReviewShieldEngine, 
  MissedCallRescueEngine, 
  ReactivatorEngine, 
  LoyaltyPassEngine, 
  ReferralEngine 
} from "./growth-engines";

describe("The 5 Growth Multiplier Engines", () => {
  it("Engine 1: Review Shield redirects 5 stars to Google Maps and 1-3 stars to private box", () => {
    const googleUrl = "https://g.page/r/test/review";
    const privateUrl = "https://loyalties.space/feedback/123";

    const pos = ReviewShieldEngine.resolveRedirect(5, googleUrl, privateUrl);
    expect(pos.isPublicBooster).toBe(true);
    expect(pos.targetUrl).toBe(googleUrl);
    expect(pos.alertOwner).toBe(false);

    const neg = ReviewShieldEngine.resolveRedirect(2, googleUrl, privateUrl);
    expect(neg.isPublicBooster).toBe(false);
    expect(neg.targetUrl).toBe(privateUrl);
    expect(neg.alertOwner).toBe(true);
  });

  it("Engine 2: Missed Call Rescue generates 15-second auto-responder", () => {
    const daytime = MissedCallRescueEngine.generateRescueMessage("Inksmith Tattoo", "https://inksmith.in");
    expect(daytime).toContain("Inksmith Tattoo");
    expect(daytime).toContain("https://inksmith.in");

    const afterHours = MissedCallRescueEngine.generateRescueMessage("Studio Forma", "https://forma.in", true);
    expect(afterHours).toContain("Studio Forma");
    expect(afterHours).toContain("https://forma.in");
  });

  it("Engine 3: Reactivator generates time-decay booking nudges", () => {
    const nudge = ReactivatorEngine.generateReactivationNudge(
      "Aarav",
      "Iron Barbell Gym",
      "PT Session",
      "https://ironbarbell.in/renew",
      20,
      45
    );
    expect(nudge).toContain("Aarav");
    expect(nudge).toContain("Iron Barbell Gym");
    expect(nudge).toContain("20%");
    expect(nudge).toContain("https://ironbarbell.in/renew");
  });

  it("Engine 4: Digital Loyalty Pass generates stamp progress and reward coupon", () => {
    const stamp1 = LoyaltyPassEngine.generateVisitStampMessage("Pooja", "Velvet Boba", 2, 5, "Free Boba Tea");
    expect(stamp1).toContain("2/5");
    expect(stamp1).toContain("3 more visit");

    const unlocked = LoyaltyPassEngine.generateVisitStampMessage("Pooja", "Velvet Boba", 5, 5, "Free Boba Tea", "BOBA-FREE-55");
    expect(unlocked).toContain("BOBA-FREE-55");
    expect(unlocked).toContain("UNLOCKED");
  });

  it("Engine 5: Referral Engine generates viral invite with preformatted WhatsApp link", () => {
    const invite = ReferralEngine.generateReferralInvite(
      "Karan",
      "Lumiere Wedding Tales",
      500,
      "https://lumiere.in/ref/karan"
    );
    expect(invite).toContain("Karan");
    expect(invite).toContain("500");
    expect(invite).toContain("https://lumiere.in/ref/karan");

    const shareLink = ReferralEngine.generateWhatsAppShareLink(500, "Lumiere Wedding Tales", "https://lumiere.in/ref/karan");
    expect(shareLink.startsWith("https://wa.me/?text=")).toBe(true);
  });
});
