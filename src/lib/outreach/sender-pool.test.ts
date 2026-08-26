import { describe, it, expect } from "vitest";
import { SenderPoolManager } from "./sender-pool";

describe("AAA Enterprise: Multi-Sender Pool & Warmup Engine", () => {
  it("enforces dynamic warmup ramp based on account age", () => {
    expect(SenderPoolManager.calculateWarmupCap(1)).toBe(5); // Day 1: 5 msgs
    expect(SenderPoolManager.calculateWarmupCap(2)).toBe(10); // Day 2: 10 msgs
    expect(SenderPoolManager.calculateWarmupCap(3)).toBe(15); // Day 3: 15 msgs
    expect(SenderPoolManager.calculateWarmupCap(7)).toBe(35); // Day 7: 35 msgs
    expect(SenderPoolManager.calculateWarmupCap(30)).toBe(50); // Mature: 50 msgs max cap
  });

  it("selects least-utilized sender node via round-robin", () => {
    const sender = SenderPoolManager.pickNextAvailableSender();
    expect(sender).toBeDefined();
    expect(sender?.phone).toBeDefined();
    expect(sender?.dailyCap).toBeGreaterThanOrEqual(5);
  });

  it("registers new WhatsApp sender node with Day 1 warmup cap", () => {
    const newSender = SenderPoolManager.registerNewSender("+919988776655", "Node-04 (Fresh Client)");
    expect(newSender.accountAgeDays).toBe(1);
    expect(newSender.dailyCap).toBe(5);
    expect(newSender.status).toBe("WARMING_UP");
  });
});
