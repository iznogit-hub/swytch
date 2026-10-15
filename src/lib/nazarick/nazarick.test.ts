import { describe, expect, it } from "vitest";
import {
  CREDIT_PACKS,
  FEATURE_MATRIX,
  TIERS,
  WEBSITE_UNLOCK_MIN_USD,
  authorFacingFeatures,
  excludedFeatures,
  quoteSelection,
  websiteUnlocked,
} from "./catalog";
import { evaluateGate } from "./approvals";
import { arcCopyIsClean, arcEmail, scoreArcApplication } from "./arc";
import { maskEmail, verifyHs256, signHs256 } from "./crypto";
import { injectEpubMarkup } from "./watermark";
import { withUtm } from "./utm";
import { COMING_SOON_LINES, shelfState } from "./availability";
import { nazarickRole } from "./firebase-session";
import { signHandoffBody } from "./handoff";

describe("price book", () => {
  it("uses the approved Free, Plus, and Pro prices", () => {
    expect(TIERS.map((tier) => [tier.id, tier.monthlyUsd, tier.annualMonthlyUsd, tier.includedCredits, tier.spendCapUsd])).toEqual([
      ["free", 0, 0, 0, null],
      ["plus", 29, 24, 30, 100],
      ["pro", 99, 84, 120, 300],
    ]);
    expect(TIERS[2].overageDiscount).toBe(0.1);
  });

  it("keeps the 162-row matrix and withholds the 26 excluded items", () => {
    expect(FEATURE_MATRIX).toHaveLength(162);
    expect(excludedFeatures()).toHaveLength(26);
    expect(authorFacingFeatures().some((feature) => feature.tier === "excluded")).toBe(false);
    expect(excludedFeatures().map((feature) => feature.sourcePath)).toEqual(
      expect.arrayContaining([
        "scripts/python/stealth_collector.py",
        "src/app/facebook/group-domination/page.tsx",
        "src/lib/playbooks/app-review-hacker.ts",
      ]),
    );
  });

  it("unlocks the website only for Plus, Pro, or a module of $29 or more", () => {
    expect(WEBSITE_UNLOCK_MIN_USD).toBe(29);
    expect(websiteUnlocked({ tier: "free", moduleIds: [] })).toBe(false);
    expect(websiteUnlocked({ tier: "free", moduleIds: ["D1"] })).toBe(false);
    expect(websiteUnlocked({ tier: "free", moduleIds: ["PROMO"] })).toBe(false);
    expect(websiteUnlocked({ tier: "free", moduleIds: ["B6"] })).toBe(true);
    expect(websiteUnlocked({ tier: "plus", moduleIds: [] })).toBe(true);
    expect(websiteUnlocked({ tier: "pro", moduleIds: [] })).toBe(true);
  });

  it("prices credit packs from the approved book", () => {
    expect(CREDIT_PACKS.map((pack) => [pack.paysUsd, pack.credits])).toEqual([
      [25, 25],
      [100, 110],
      [300, 345],
      [500, 600],
    ]);
  });

  it("does not charge twice for a module the tier already includes", () => {
    const quote = quoteSelection({ tier: "plus", interval: "monthly", moduleIds: ["C2", "D2"] });
    expect(quote.recurringUsd).toBe(29);
    expect(quote.oneOffUsd).toBe(99);
    expect(quote.website).toBe("unlocked");
  });
});

describe("launch shelf", () => {
  it("keeps blurb and the SEO page available and labels the newsletter list as coming soon", () => {
    expect(shelfState("B1")).toBe("available");
    expect(shelfState("A3")).toBe("available");
    for (const id of ["A2", "D1", "D2", "E1", "E1+", "G2", "B4"]) {
      expect(shelfState(id)).toBe("coming-soon");
    }
    expect(COMING_SOON_LINES.join(" ")).toMatch(/website/i);
    expect(COMING_SOON_LINES.join(" ")).toMatch(/portal/i);
    expect(COMING_SOON_LINES.join(" ")).toMatch(/Telegram/);
    expect(COMING_SOON_LINES.join(" ")).toMatch(/ARC/);
    expect(COMING_SOON_LINES.join(" ")).toMatch(/Inbox/);
    expect(COMING_SOON_LINES.join(" ")).toMatch(/Cross-promo/);
    expect(COMING_SOON_LINES.join(" ")).toMatch(/sentiment/i);
  });

  it("reads the Nazarick role from Firebase claims and ignores a cookie-shaped field", () => {
    expect(nazarickRole({ role: "author" })).toBe("author");
    expect(nazarickRole({ nazarickRole: "owner" })).toBe("owner");
    expect(nazarickRole({ swytch_role: "owner" })).toBe("author");
  });

  it("signs the bot handoff body", () => {
    expect(signHandoffBody("{}", "secret")).toHaveLength(64);
  });
});

describe("approval gate", () => {
  const payload = { kind: "welcome", bookId: "b1" };

  it("holds marketing sends when the policy is on and no rule matches", () => {
    const decision = evaluateGate({ kind: "welcome", payload, existingApproved: false, policyRequired: true, rules: [] });
    expect(decision.allow).toBe(false);
    expect(decision.action).toBe("hold");
    expect(decision.payloadHash).toHaveLength(64);
  });

  it("auto-approves double opt-in by rule and still names the rule", () => {
    const decision = evaluateGate({ kind: "doi_email", payload, existingApproved: false, policyRequired: true });
    expect(decision.allow).toBe(true);
    expect(decision.approver).toBe("rule:transactional_doi");
  });

  it("logs a bypass approver when the policy is turned off", () => {
    const decision = evaluateGate({ kind: "welcome", payload, existingApproved: false, policyRequired: false, rules: [] });
    expect(decision.allow).toBe(true);
    expect(decision.approver).toBe("policy:disabled");
  });
});

describe("reader safety", () => {
  it("masks emails and refuses incentive language in ARC mail", () => {
    expect(maskEmail("reader@example.com")).toBe("r***@example.com");
    const mail = arcEmail({
      day: 14,
      bookTitle: "Example",
      firstName: "Ada",
      penName: "Iz",
      postalAddress: "PO Box 1",
      downloadLink: "https://loyalties.space/dl",
      resendLink: "https://loyalties.space/rs",
      reviewLink: "https://loyalties.space/rv",
      leaveLink: "https://loyalties.space/leave",
      stayLink: "https://loyalties.space/stay",
      dueDate: "21 days",
      launchDate: "later",
    });
    expect(arcCopyIsClean(mail.body)).toBe(true);
    expect(mail.body.toLowerCase()).not.toContain("five star");
  });

  it("does not score reviewers on sentiment", () => {
    const scored = scoreArcApplication({
      platforms: ["Amazon"],
      profileUrls: ["https://www.goodreads.com/user/show/1"],
      email: "reader@example.com",
    });
    expect(scored.score).toBe(1);
    expect(scored.flags).toContain("profile_unverified");
  });

  it("puts UTMs on web links and leaves Telegram start links alone", () => {
    expect(withUtm("https://example.com/book", { source: "nazarick", medium: "email", campaign: "c", content: "cta" })).toContain("utm_source=nazarick");
    expect(withUtm("https://t.me/bot?start=abc", { source: "nazarick", medium: "email", campaign: "c", content: "cta" })).toBe("https://t.me/bot?start=abc");
  });

  it("rotates HMAC kids and watermarks epub markup", () => {
    const token = signHs256({ exp: Math.floor(Date.now() / 1000) + 60, ok: true }, "secret", "current");
    expect(verifyHs256(token, [{ kid: "current", secret: "secret" }]).ok).toBe(true);
    expect(verifyHs256(token, [{ kid: "prev", secret: "old" }, { kid: "current", secret: "secret" }]).ok).toBe(true);
    const marked = injectEpubMarkup("<html><head></head><body><p>Hi</p></body></html>", "Prepared for r***@e.com", "g1");
    expect(marked).toContain("bf-wm");
    expect(marked).toContain("Hi");
  });
});
