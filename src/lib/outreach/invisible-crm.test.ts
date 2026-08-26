import { describe, it, expect } from "vitest";
import { InvisibleCRMSync } from "./invisible-crm";
import { OutreachLead } from "./types";

describe("Module 3: Invisible CRM Stack", () => {
  const sampleLead: OutreachLead = {
    id: "lead_crm_test",
    businessName: "Dark Needle Tattoos",
    nicheKey: "tattoo",
    city: "Bandra, Mumbai",
    phone: "919876543210",
    status: "sent",
    leadScore: 98,
    draftMessage: "Test",
    intentStatus: "NONE",
    createdAt: new Date().toISOString(),
    source: "google_maps",
  };

  it("handles offline zero-cloud CRM sync gracefully without throwing", async () => {
    const result = await InvisibleCRMSync.dispatchCRMEvent({
      event: "DEMO_DELIVERED",
      lead: sampleLead,
      conversationSummary: "Demo preview link delivered via WhatsApp",
    });

    expect(result.success).toBe(true);
    expect(result.dispatched).toBe(false); // Offline fallback
  });

  it("syncs from inbound intent state transitions", async () => {
    const syncRes = await InvisibleCRMSync.syncFromIntent(sampleLead, "PAYMENT_INITIATED", "Send payment link");
    expect(syncRes).toBeDefined();
    expect(syncRes?.success).toBe(true);
  });
});
