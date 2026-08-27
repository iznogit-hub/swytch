import { TenantOrganization, SaaSTier } from "./types";

/**
 * ==============================================================================
 * MULTI-TENANT SAAS ENGINE & ORGANIZATION ISOLATION (₹2,999/MO ARCHITECTURE)
 * ==============================================================================
 */

export class MultiTenantEngine {
  private static mockTenants: Map<string, TenantOrganization> = new Map([
    [
      "org_default_founder",
      {
        id: "org_default_founder",
        name: "Loyalties Space HQ (Founder Node)",
        ownerEmail: "founder@loyalties.space",
        phone: "+919638812047",
        tier: "founder_override",
        status: "active",
        monthlyQuota: 10000,
        usedQuotaThisMonth: 142,
        whatsappSession: {
          status: "ONLINE",
          connectedPhone: "+919638812047",
          lastPing: new Date().toISOString(),
        },
        createdAt: "2026-01-01T00:00:00.000Z",
      },
    ],
    [
      "org_bandra_ink",
      {
        id: "org_bandra_ink",
        name: "Bandra Ink Studios (Client)",
        ownerEmail: "info@bandraink.in",
        phone: "+919876543210",
        tier: "growth_saas_2999",
        status: "active",
        monthlyQuota: 1000,
        usedQuotaThisMonth: 218,
        whatsappSession: {
          status: "ONLINE",
          connectedPhone: "+919876543210",
          lastPing: new Date().toISOString(),
        },
        createdAt: "2026-02-15T00:00:00.000Z",
      },
    ],
  ]);

  /**
   * Provisions a new SaaS client organization after checkout.
   */
  public static createOrganization(params: {
    name: string;
    ownerEmail: string;
    phone: string;
    tier: SaaSTier;
  }): TenantOrganization {
    const orgId = `org_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const quota = params.tier === "growth_saas_2999" ? 1000 : params.tier === "scale_agency_9999" ? 5000 : 100;

    const org: TenantOrganization = {
      id: orgId,
      name: params.name,
      ownerEmail: params.ownerEmail,
      phone: params.phone,
      tier: params.tier,
      status: "active",
      monthlyQuota: quota,
      usedQuotaThisMonth: 0,
      whatsappSession: {
        status: "SCAN_QR",
      },
      createdAt: new Date().toISOString(),
    };

    this.mockTenants.set(orgId, org);
    return org;
  }

  /**
   * Retrieves an organization by ID.
   */
  public static getOrganization(orgId: string): TenantOrganization | null {
    return this.mockTenants.get(orgId) || null;
  }

  /**
   * Lists all active SaaS tenant organizations.
   */
  public static listOrganizations(): TenantOrganization[] {
    return Array.from(this.mockTenants.values());
  }

  /**
   * Verifies if a tenant has remaining quota and active subscription.
   */
  public static canDispatch(orgId: string): { allowed: boolean; reason?: string } {
    const org = this.getOrganization(orgId);
    if (!org) return { allowed: false, reason: "Organization not found." };
    if (org.status !== "active") return { allowed: false, reason: "Subscription past due or cancelled." };
    if (org.usedQuotaThisMonth >= org.monthlyQuota) return { allowed: false, reason: "Monthly message quota exceeded." };
    return { allowed: true };
  }

  /**
   * Increments the monthly quota usage for a tenant.
   */
  public static recordUsage(orgId: string, count = 1): void {
    const org = this.getOrganization(orgId);
    if (org) {
      org.usedQuotaThisMonth += count;
    }
  }

  /**
   * Updates a tenant's WhatsApp session state (e.g. after scanning QR code).
   */
  public static updateSessionStatus(
    orgId: string,
    status: TenantOrganization["whatsappSession"]["status"],
    phone?: string
  ): void {
    const org = this.getOrganization(orgId);
    if (org) {
      org.whatsappSession.status = status;
      if (phone) org.whatsappSession.connectedPhone = phone;
      org.whatsappSession.lastPing = new Date().toISOString();
    }
  }
}
