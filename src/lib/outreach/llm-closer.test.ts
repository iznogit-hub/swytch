import { describe, it, expect } from "vitest";
import { AutonomousLLMCloser } from "./llm-closer";
import { OutreachLead } from "./types";

describe("Pillar 2: Autonomous LLM Closer Engine", () => {
  const sampleLead: OutreachLead = {
    id: "lead_test_tattoo",
    businessName: "Inksmith Tattoo",
    nicheKey: "tattoo",
    city: "South Delhi",
    phone: "919876543210",
    status: "sent",
    leadScore: 95,
    draftMessage: "Test",
    intentStatus: "NONE",
    createdAt: new Date().toISOString(),
    source: "google_maps",
  };

  it("autonomously generates direct Razorpay payment link when buying intent is unlocked", async () => {
    const res = await AutonomousLLMCloser.evaluateAndReply({
      incomingMessage: "Sounds good, send payment link to start setup",
      lead: sampleLead,
    });

    expect(res.intent).toBe("PAYMENT_INITIATED");
    expect(res.toolCalled).toBe("generate_payment_link");
    expect(res.paymentUrl).toContain("rzp.io");
    expect(res.replyText).toContain("₹9,999");
    expect(res.requiresFounderAttention).toBe(true);
  });

  it("autonomously answers monthly fee objections with flat ₹9,999 grounding", async () => {
    const res = await AutonomousLLMCloser.evaluateAndReply({
      incomingMessage: "Are there any monthly charges or recurring fees?",
      lead: sampleLead,
    });

    expect(res.intent).toBe("PRICING_INQUIRY");
    expect(res.toolCalled).toBe("faq_answered");
    expect(res.replyText).toContain("Zero monthly");
    expect(res.replyText).toContain("₹9,999");
  });

  it("autonomously sends niche demo link for preview inquiries", async () => {
    const res = await AutonomousLLMCloser.evaluateAndReply({
      incomingMessage: "Can you show me the live demo for tattoo studios?",
      lead: sampleLead,
    });

    expect(res.intent).toBe("DEMO_REQUESTED");
    expect(res.toolCalled).toBe("send_live_demo");
    expect(res.demoUrl).toContain("/niche/tattoo");
    expect(res.replyText).toContain("/niche/tattoo");
  });

  it("escalates complex custom requests to founder", async () => {
    const res = await AutonomousLLMCloser.evaluateAndReply({
      incomingMessage: "We have 4 branches across Delhi and want a custom ERP built with our in-house servers",
      lead: sampleLead,
    });

    expect(res.intent).toBe("NEEDS_HUMAN");
    expect(res.toolCalled).toBe("escalate_to_founder");
    expect(res.requiresFounderAttention).toBe(true);
  });
});
