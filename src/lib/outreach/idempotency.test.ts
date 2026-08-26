import { describe, it, expect } from "vitest";
import { IdempotencyEngine } from "./idempotency";
import { OutreachLead } from "./types";

describe("AAA Enterprise: Idempotency & DLQ Engine", () => {
  const testLead: OutreachLead = {
    id: "lead_test_idemp_1",
    businessName: "Iron & Ink Atelier",
    nicheKey: "tattoo",
    city: "South Delhi",
    phone: "919911223344",
    status: "approved",
    leadScore: 92,
    draftMessage: "Test draft",
    intentStatus: "NONE",
    createdAt: new Date().toISOString(),
    source: "google_maps",
  };

  it("checks blacklist and prevents duplicate sends to opt-out numbers", () => {
    IdempotencyEngine.addToBlacklist("919911223344", "USER_OPT_OUT_STOP");
    expect(IdempotencyEngine.isBlacklisted("919911223344")).toBe(true);

    const check = IdempotencyEngine.canDispatchLead(testLead);
    expect(check.allowed).toBe(false);
    expect(check.reason).toContain("Global Blacklist");
  });

  it("routes failed dispatches into the Dead Letter Queue (DLQ)", () => {
    const dlqItem = IdempotencyEngine.routeToDLQ(testLead, "Baileys WebSocket SocketTimeout (5000ms)");
    
    expect(dlqItem.id).toBeDefined();
    expect(dlqItem.failedReason).toContain("SocketTimeout");
    expect(dlqItem.status).toBe("PENDING_REVIEW");

    const allDlq = IdempotencyEngine.getDLQItems();
    expect(allDlq.length).toBeGreaterThanOrEqual(1);
  });
});
