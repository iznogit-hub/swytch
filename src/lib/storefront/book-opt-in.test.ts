import { describe, expect, it } from "vitest";
import { parseBookOptIn } from "./book-opt-in";

describe("book opt-in", () => {
  it("keeps the name, email, and campaign fields", () => {
    const parsed = parseBookOptIn({
      name: "Izno",
      email: "Reader@Example.com",
      src: "letter",
      utm_source: "mailerlite",
      utm_medium: "email",
      utm_campaign: "founding",
    });
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.value.email).toBe("reader@example.com");
    expect(parsed.value.utm_campaign).toBe("founding");
  });

  it("refuses a missing name or a broken email", () => {
    expect(parseBookOptIn({ name: "", email: "reader@example.com" }).ok).toBe(false);
    expect(parseBookOptIn({ name: "Izno", email: "not-an-email" }).ok).toBe(false);
  });
});
