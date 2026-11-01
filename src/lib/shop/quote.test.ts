import { describe, expect, it } from "vitest";
import { majorToMinor, minorToMajor } from "./money";
import { quoteCart } from "./quote";
import { cashfreeSignatureValid, cashfreeTimestampFresh, cashfreeMode } from "./cashfree";
import { paypalMode, paypalVerifyBody, isPaypalHttpsHost } from "./paypal";
import { createHmac } from "crypto";

describe("bookstore quote", () => {
  it("prices a sale title from the shelf and ignores a client price", () => {
    const quote = quoteCart([{ slug: "salt-vow", quantity: 2, priceInr: 1 }], "USD");
    expect(quote.ok).toBe(true);
    if (!quote.ok) return;
    expect(quote.currency).toBe("USD");
    expect(quote.amountMinor).toBe(499 * 2);
    expect(quote.items[0]?.title).toBe("The Salt Vow");
  });

  it("quotes a founding seat in US cents, the Razorpay minor unit", () => {
    const quote = quoteCart([{ slug: "seat-initiate", quantity: 1 }], "USD");
    expect(quote.ok).toBe(true);
    if (!quote.ok) return;
    expect(quote.currency).toBe("USD");
    expect(quote.amountMinor).toBe(19900);
  });

  it("refuses the free book, an unknown slug, and a wild quantity", () => {
    expect(quoteCart([{ slug: "netherfiend", quantity: 1 }], "USD").ok).toBe(false);
    expect(quoteCart([{ slug: "not-a-book", quantity: 1 }], "USD").ok).toBe(false);
    expect(quoteCart([{ slug: "salt-vow", quantity: 10 }], "USD").ok).toBe(false);
    expect(quoteCart([], "USD").ok).toBe(false);
    const sample = quoteCart([{ slug: "bundle-triple-wire", quantity: 1 }], "USD");
    expect(sample.ok).toBe(false);
    if (!sample.ok) expect(sample.error).toMatch(/Sample boxset/);
  });
});

describe("payment helpers", () => {
  it("converts minor units without trusting a third decimal", () => {
    expect(minorToMajor(499)).toBe("4.99");
    expect(majorToMinor("4.99")).toBe(499);
    expect(majorToMinor("4.999")).toBeNull();
  });

  it("checks a Cashfree signature and a fresh timestamp", () => {
    const secret = "test-only-cashfree-secret";
    const body = "{\"data\":{\"order\":{\"order_id\":\"abc\"}}}";
    const timestamp = "1760000000";
    const signature = createHmac("sha256", secret).update(timestamp + body).digest("base64");
    expect(cashfreeSignatureValid(body, timestamp, signature, secret)).toBe(true);
    expect(cashfreeSignatureValid(body, timestamp, signature, "other-secret")).toBe(false);
    expect(cashfreeTimestampFresh(timestamp, 1760000000 * 1000)).toBe(true);
    expect(cashfreeTimestampFresh(timestamp, 1760000000 * 1000 + 11 * 60 * 1000)).toBe(false);
  });

  it("defaults both desks to sandbox and refuses a non-PayPal cert", () => {
    const previousCashfree = process.env.CASHFREE_ENV;
    const previousPaypal = process.env.PAYPAL_ENV;
    delete process.env.CASHFREE_ENV;
    delete process.env.PAYPAL_ENV;
    expect(cashfreeMode()).toBe("sandbox");
    expect(paypalMode()).toBe("sandbox");
    if (previousCashfree === undefined) delete process.env.CASHFREE_ENV;
    else process.env.CASHFREE_ENV = previousCashfree;
    if (previousPaypal === undefined) delete process.env.PAYPAL_ENV;
    else process.env.PAYPAL_ENV = previousPaypal;

    const headers = new Headers({
      "paypal-auth-algo": "SHA256withRSA",
      "paypal-cert-url": "https://example.com/cert.pem",
      "paypal-transmission-id": "id",
      "paypal-transmission-sig": "sig",
      "paypal-transmission-time": "time",
    });
    expect(paypalVerifyBody(headers, { id: "evt" }, "webhook-id")).toBeNull();
    expect(isPaypalHttpsHost("https://api.sandbox.paypal.com/cert")).toBe(true);
    expect(isPaypalHttpsHost("http://api.paypal.com/cert")).toBe(false);
  });
});
