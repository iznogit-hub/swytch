import { describe, it, expect } from "vitest";
import { MultiTenantEngine } from "./multi-tenancy";

describe("Pillar 3: Multi-Tenant SaaS Architecture", () => {
  it("provisions a new tenant with quota allocation for ₹2,999/mo tier", () => {
    const tenant = MultiTenantEngine.createOrganization({
      name: "Indira Nagar Boba Studio",
      ownerEmail: "owner@indiraboba.com",
      phone: "+919811223344",
      tier: "growth_saas_2999",
    });

    expect(tenant.id).toBeDefined();
    expect(tenant.monthlyQuota).toBe(1000);
    expect(tenant.usedQuotaThisMonth).toBe(0);
    expect(tenant.whatsappSession.status).toBe("SCAN_QR");
  });

  it("verifies dispatch permissions and enforces quota limits", () => {
    const tenant = MultiTenantEngine.createOrganization({
      name: "Test Quota Org",
      ownerEmail: "test@quota.com",
      phone: "+919811223355",
      tier: "starter_trial",
    });

    const check1 = MultiTenantEngine.canDispatch(tenant.id);
    expect(check1.allowed).toBe(true);

    // Simulate exhausting quota
    MultiTenantEngine.recordUsage(tenant.id, 150);
    const check2 = MultiTenantEngine.canDispatch(tenant.id);
    expect(check2.allowed).toBe(false);
    expect(check2.reason).toContain("quota exceeded");
  });

  it("updates WhatsApp session state after QR pairing", () => {
    const tenant = MultiTenantEngine.createOrganization({
      name: "QR Test Org",
      ownerEmail: "qr@test.com",
      phone: "+919811223366",
      tier: "growth_saas_2999",
    });

    MultiTenantEngine.updateSessionStatus(tenant.id, "ONLINE", "+919811223366");
    const updated = MultiTenantEngine.getOrganization(tenant.id);

    expect(updated?.whatsappSession.status).toBe("ONLINE");
    expect(updated?.whatsappSession.connectedPhone).toBe("+919811223366");
  });
});
