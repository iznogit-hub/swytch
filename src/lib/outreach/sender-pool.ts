/**
 * ==============================================================================
 * AAA ENTERPRISE: MULTI-SENDER WHATSAPP POOL & ACCOUNT WARM-UP ENGINE
 * Dynamic ramp-up schedules and round-robin load distribution across phone pool
 * ==============================================================================
 */

export interface SenderNode {
  phone: string;
  label: string;
  accountAgeDays: number;
  dailyCap: number;
  sentToday: number;
  status: "WARMING_UP" | "READY" | "COOLDOWN" | "RESTRICTED";
  proxyEndpoint?: string;
  lastUsedAt?: string;
}

export class SenderPoolManager {
  private static pool: SenderNode[] = [
    {
      phone: "+919638812047",
      label: "Node-01 (Primary Founder Node)",
      accountAgeDays: 45,
      dailyCap: 50,
      sentToday: 0,
      status: "READY",
      proxyEndpoint: "socks5://delhi.mesh.io:1080",
    },
    {
      phone: "+919876543210",
      label: "Node-02 (Client Pool Node A)",
      accountAgeDays: 3,
      dailyCap: 15, // In warmup ramp (Day 3)
      sentToday: 0,
      status: "WARMING_UP",
      proxyEndpoint: "socks5://mumbai.mesh.io:1080",
    },
    {
      phone: "+919811223344",
      label: "Node-03 (Client Pool Node B)",
      accountAgeDays: 1,
      dailyCap: 5, // In warmup ramp (Day 1)
      sentToday: 0,
      status: "WARMING_UP",
      proxyEndpoint: "socks5://bangalore.mesh.io:1080",
    },
  ];

  /**
   * 1. Calculates safe daily quota based on account warmup curve (Days 1 to 14)
   */
  public static calculateWarmupCap(accountAgeDays: number): number {
    if (accountAgeDays <= 1) return 5;
    if (accountAgeDays === 2) return 10;
    if (accountAgeDays === 3) return 15;
    if (accountAgeDays <= 5) return 25;
    if (accountAgeDays <= 7) return 35;
    if (accountAgeDays <= 14) return 45;
    return 50; // Hard max anti-ban ceiling
  }

  /**
   * 2. Retrieves all sender nodes in the pool
   */
  public static getPoolStatus(): SenderNode[] {
    return this.pool.map(node => ({
      ...node,
      dailyCap: this.calculateWarmupCap(node.accountAgeDays),
    }));
  }

  /**
   * 3. Selects the best sender node via round-robin least-utilized load balancing
   */
  public static pickNextAvailableSender(): SenderNode | null {
    const available = this.pool.filter(node => {
      const cap = this.calculateWarmupCap(node.accountAgeDays);
      return node.status !== "RESTRICTED" && node.sentToday < cap;
    });

    if (available.length === 0) return null;

    // Pick least sent today
    available.sort((a, b) => a.sentToday - b.sentToday);
    return available[0];
  }

  /**
   * 4. Increments usage counter for a sender node
   */
  public static recordSenderDispatch(phone: string): void {
    const node = this.pool.find(n => n.phone === phone);
    if (node) {
      node.sentToday++;
      node.lastUsedAt = new Date().toISOString();
      const cap = this.calculateWarmupCap(node.accountAgeDays);
      if (node.sentToday >= cap) {
        node.status = "COOLDOWN";
      }
    }
  }

  /**
   * 5. Registers a newly paired WhatsApp number into the sender pool
   */
  public static registerNewSender(phone: string, label: string): SenderNode {
    const existing = this.pool.find(n => n.phone === phone);
    if (existing) return existing;

    const newNode: SenderNode = {
      phone,
      label,
      accountAgeDays: 1, // Starts at Day 1 warmup
      dailyCap: 5,
      sentToday: 0,
      status: "WARMING_UP",
    };

    this.pool.push(newNode);
    return newNode;
  }
}
