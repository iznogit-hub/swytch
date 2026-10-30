import { describe, expect, it } from "vitest";
import { ajGhostNewsletterChosen } from "./campaign/opt-in";
import { FOUNDING_COHORT_LIMIT, HALLOWEEN_END_MS, HALLOWEEN_START_MS, halloweenPhase } from "./campaign/halloween";
import { adminEmails, isAdminEmail } from "./admin-auth";
import { allowedGutenbergUrl, isPublicDomainRecord, plainTextUrl, stripGutenbergBoilerplate } from "./library/gutendex";
import { redisConfigured } from "./redis";
import { razorpayCheckoutSignature, razorpayWebhookSignature, razorpayWebhookValid, signaturesMatch } from "./shop/razorpay";

describe("founding launch guards", () => {
  it("treats an empty admin allowlist as nobody", () => {
    const previous = process.env.ADMIN_EMAILS;
    delete process.env.ADMIN_EMAILS;
    expect(adminEmails()).toEqual([]);
    expect(isAdminEmail("owner@loyalties.space")).toBe(false);
    process.env.ADMIN_EMAILS = " Owner@loyalties.space , not-an-email ";
    expect(isAdminEmail("owner@loyalties.space")).toBe(true);
    expect(isAdminEmail("other@loyalties.space")).toBe(false);
    if (previous === undefined) delete process.env.ADMIN_EMAILS;
    else process.env.ADMIN_EMAILS = previous;
  });

  it("refuses Redis until a real https pair is set", () => {
    const previousUrl = process.env.UPSTASH_REDIS_REST_URL;
    const previousToken = process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    expect(redisConfigured()).toBe(false);
    process.env.UPSTASH_REDIS_REST_URL = "https://upstash-placeholder.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "prod_token_vault_key";
    expect(redisConfigured()).toBe(false);
    process.env.UPSTASH_REDIS_REST_URL = "http://example.test";
    process.env.UPSTASH_REDIS_REST_TOKEN = "real-token";
    expect(redisConfigured()).toBe(false);
    process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "real-token";
    expect(redisConfigured()).toBe(true);
    if (previousUrl === undefined) delete process.env.UPSTASH_REDIS_REST_URL;
    else process.env.UPSTASH_REDIS_REST_URL = previousUrl;
    if (previousToken === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN;
    else process.env.UPSTASH_REDIS_REST_TOKEN = previousToken;
  });

  it("keeps the Halloween window on US Eastern time and the cohort at 10", () => {
    expect(FOUNDING_COHORT_LIMIT).toBe(10);
    expect(halloweenPhase(HALLOWEEN_START_MS - 1)).toBe("before");
    expect(halloweenPhase(HALLOWEEN_START_MS)).toBe("open");
    expect(halloweenPhase(Date.parse("2026-10-21T12:00:00-04:00"))).toBe("open");
    expect(halloweenPhase(HALLOWEEN_END_MS)).toBe("open");
    expect(halloweenPhase(HALLOWEEN_END_MS + 1)).toBe("closed");
  });

  it("accepts only a Gutendex record marked public domain, from Gutenberg https", () => {
    expect(isPublicDomainRecord({ copyright: false })).toBe(true);
    expect(isPublicDomainRecord({ copyright: true })).toBe(false);
    expect(isPublicDomainRecord({ copyright: null })).toBe(false);
    expect(isPublicDomainRecord({})).toBe(false);
    expect(allowedGutenbergUrl("https://www.gutenberg.org/files/1342/1342-0.txt")).toBe(true);
    expect(allowedGutenbergUrl("http://www.gutenberg.org/files/1342/1342-0.txt")).toBe(false);
    expect(allowedGutenbergUrl("https://example.com/1342-0.txt")).toBe(false);
    expect(
      plainTextUrl({
        "text/html": "https://www.gutenberg.org/ebooks/1342.html.images",
        "text/plain; charset=utf-8": "https://www.gutenberg.org/files/1342/1342-0.txt",
      }),
    ).toBe("https://www.gutenberg.org/files/1342/1342-0.txt");
    const stripped = stripGutenbergBoilerplate("header\n*** START OF THE PROJECT GUTENBERG EBOOK PRIDE ***\nChapter 1\n*** END OF THE PROJECT GUTENBERG EBOOK PRIDE ***\nfooter");
    expect(stripped).toBe("Chapter 1");
  });

  it("checks Razorpay signatures without accepting a different length", () => {
    const checkout = razorpayCheckoutSignature("order_1", "pay_1", "secret");
    expect(signaturesMatch(checkout, razorpayCheckoutSignature("order_1", "pay_1", "secret"))).toBe(true);
    expect(signaturesMatch(checkout, razorpayCheckoutSignature("order_1", "pay_2", "secret"))).toBe(false);
    expect(signaturesMatch("abc", "abcd")).toBe(false);
    const body = '{"event":"payment.captured"}';
    const header = razorpayWebhookSignature(body, "whsec");
    expect(razorpayWebhookValid(body, header, "whsec")).toBe(true);
    expect(razorpayWebhookValid(body, header, "other")).toBe(false);
    expect(razorpayWebhookValid(body, null, "whsec")).toBe(false);
  });

  it("leaves the AJ Ghost newsletter off unless the box is checked", () => {
    expect(ajGhostNewsletterChosen(null)).toBe(false);
    expect(ajGhostNewsletterChosen("")).toBe(false);
    expect(ajGhostNewsletterChosen("off")).toBe(false);
    expect(ajGhostNewsletterChosen("on")).toBe(true);
  });
});
