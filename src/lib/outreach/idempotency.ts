import { OutreachLead } from "./types";

/**
 * ==============================================================================
 * AAA ENTERPRISE: IDEMPOTENCY, 30-DAY ANTI-DUPLICATE & DEAD LETTER QUEUE (DLQ)
 * Browser-safe and Node.js daemon compatible.
 * ==============================================================================
 */

export interface DLQItem {
  id: string;
  leadId: string;
  phone: string;
  businessName: string;
  nicheKey: string;
  draftMessage: string;
  failedReason: string;
  failedAt: string;
  retryCount: number;
  maxRetries: number;
  status: "PENDING_REVIEW" | "RETRY_QUEUED" | "DISCARDED";
}

// In-memory fallback for client-side execution
const inMemoryBlacklist = new Set<string>();
const inMemoryDLQ: DLQItem[] = [];
const inMemoryHistory: Record<string, { lastSentAt: string; leadId: string; businessName?: string }> = {};

// In-memory webhook message deduplication cache with TTL (24h)
const webhookMessageCache = new Map<string, { timestamp: number; platform: string }>();
const WEBHOOK_MESSAGE_TTL_MS = 24 * 60 * 60 * 1000;

function getNodeModules() {
  if (typeof window === "undefined") {
    try {
      const fs = eval('require("fs")');
      const path = eval('require("path")');
      return { fs, path };
    } catch {
      return { fs: null, path: null };
    }
  }
  return { fs: null, path: null };
}

export class IdempotencyEngine {
  private static getPaths() {
    const { path } = getNodeModules();
    if (!path) return { blacklist: "", dlq: "", history: "", dataDir: "" };
    const dataDir = path.resolve(process.cwd(), "data");
    return {
      dataDir,
      blacklist: path.resolve(dataDir, "blacklist.json"),
      dlq: path.resolve(dataDir, "dlq_queue.json"),
      history: path.resolve(dataDir, "dispatch_history.json"),
    };
  }

  /**
   * Initializes local storage files if they don't exist
   */
  private static ensureFilesExist(): void {
    const { fs } = getNodeModules();
    if (!fs) return;
    const paths = this.getPaths();
    if (!fs.existsSync(paths.dataDir)) fs.mkdirSync(paths.dataDir, { recursive: true });

    if (!fs.existsSync(paths.blacklist)) fs.writeFileSync(paths.blacklist, JSON.stringify([]));
    if (!fs.existsSync(paths.dlq)) fs.writeFileSync(paths.dlq, JSON.stringify([]));
    if (!fs.existsSync(paths.history)) fs.writeFileSync(paths.history, JSON.stringify({}));
  }

  /**
   * 1. Checks if a phone number is on the Global Blacklist / DNC list
   */
  public static isBlacklisted(phone: string): boolean {
    const cleanPhone = phone.replace(/\D/g, "");
    const { fs } = getNodeModules();
    if (!fs) {
      return inMemoryBlacklist.has(cleanPhone);
    }

    this.ensureFilesExist();
    try {
      const paths = this.getPaths();
      const list: string[] = JSON.parse(fs.readFileSync(paths.blacklist, "utf-8"));
      return list.includes(cleanPhone);
    } catch {
      return inMemoryBlacklist.has(cleanPhone);
    }
  }

  /**
   * Adds a phone number to the Global Blacklist (triggered on "STOP" / opt-out)
   */
  public static addToBlacklist(phone: string, reason = "USER_OPT_OUT_STOP"): void {
    const cleanPhone = phone.replace(/\D/g, "");
    inMemoryBlacklist.add(cleanPhone);

    const { fs } = getNodeModules();
    if (!fs) return;

    this.ensureFilesExist();
    try {
      const paths = this.getPaths();
      const list: string[] = JSON.parse(fs.readFileSync(paths.blacklist, "utf-8"));
      if (!list.includes(cleanPhone)) {
        list.push(cleanPhone);
        fs.writeFileSync(paths.blacklist, JSON.stringify(list, null, 2));
        console.log(`🚫 [BLACKLIST ADDED]: +${cleanPhone} added to DNC list (${reason})`);
      }
    } catch (e) {
      console.error("Failed to add to blacklist:", e);
    }
  }

  /**
   * 2. 30-Day Idempotency Guard: Verifies this lead/phone has not been contacted in the last 30 days
   */
  public static canDispatchLead(lead: OutreachLead): { allowed: boolean; reason?: string } {
    const cleanPhone = lead.phone.replace(/\D/g, "");

    // 1. Blacklist check
    if (this.isBlacklisted(cleanPhone)) {
      return { allowed: false, reason: "Phone number is on the Global Blacklist (DNC)." };
    }

    // 2. In-memory check
    const memRecord = inMemoryHistory[cleanPhone];
    if (memRecord) {
      const lastSentDate = new Date(memRecord.lastSentAt);
      const daysSince = (Date.now() - lastSentDate.getTime()) / (1000 * 60 * 60 * 24);
      if (daysSince < 30) {
        return { allowed: false, reason: `30-Day Idempotency Guard: Contacted ${daysSince.toFixed(1)} days ago.` };
      }
    }

    const { fs } = getNodeModules();
    if (!fs) return { allowed: true };

    this.ensureFilesExist();
    try {
      const paths = this.getPaths();
      const history: Record<string, { lastSentAt: string; leadId: string }> = JSON.parse(
        fs.readFileSync(paths.history, "utf-8")
      );

      const record = history[cleanPhone];
      if (record) {
        const lastSentDate = new Date(record.lastSentAt);
        const daysSinceLastSend = (Date.now() - lastSentDate.getTime()) / (1000 * 60 * 60 * 24);

        if (daysSinceLastSend < 30) {
          return {
            allowed: false,
            reason: `30-Day Idempotency Guard: Already contacted ${daysSinceLastSend.toFixed(1)} days ago.`,
          };
        }
      }
    } catch {
      // Allow if file unreadable
    }

    return { allowed: true };
  }

  /**
   * Records a confirmed delivery in the dispatch history
   */
  public static recordSuccessfulDispatch(lead: OutreachLead): void {
    const cleanPhone = lead.phone.replace(/\D/g, "");
    inMemoryHistory[cleanPhone] = {
      lastSentAt: new Date().toISOString(),
      leadId: lead.id,
      businessName: lead.businessName,
    };

    const { fs } = getNodeModules();
    if (!fs) return;

    this.ensureFilesExist();
    try {
      const paths = this.getPaths();
      const history: Record<string, { lastSentAt: string; leadId: string; businessName: string }> = JSON.parse(
        fs.readFileSync(paths.history, "utf-8")
      );

      history[cleanPhone] = {
        lastSentAt: new Date().toISOString(),
        leadId: lead.id,
        businessName: lead.businessName,
      };

      fs.writeFileSync(paths.history, JSON.stringify(history, null, 2));
    } catch (e) {
      console.error("Failed to record dispatch history:", e);
    }
  }

  /**
   * 3. Routes a failed dispatch into the Dead Letter Queue (DLQ)
   */
  public static routeToDLQ(lead: OutreachLead, failedReason: string): DLQItem {
    const dlqItem: DLQItem = {
      id: `dlq_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      leadId: lead.id,
      phone: lead.phone,
      businessName: lead.businessName,
      nicheKey: lead.nicheKey,
      draftMessage: lead.draftMessage,
      failedReason,
      failedAt: new Date().toISOString(),
      retryCount: 0,
      maxRetries: 3,
      status: "PENDING_REVIEW",
    };

    inMemoryDLQ.push(dlqItem);

    const { fs } = getNodeModules();
    if (!fs) return dlqItem;

    this.ensureFilesExist();
    try {
      const paths = this.getPaths();
      let dlqList: DLQItem[] = [];
      try {
        dlqList = JSON.parse(fs.readFileSync(paths.dlq, "utf-8"));
      } catch {
        dlqList = [];
      }

      dlqList.push(dlqItem);
      fs.writeFileSync(paths.dlq, JSON.stringify(dlqList, null, 2));
      console.log(`⚠️ [ROUTED TO DLQ]: Lead "${lead.businessName}" (${lead.phone}) -> Reason: ${failedReason}`);
    } catch (e) {
      console.error("Failed to write DLQ:", e);
    }

    return dlqItem;
  }

  /**
   * Retrieves all active Dead Letter Queue items
   */
  public static getDLQItems(): DLQItem[] {
    const { fs } = getNodeModules();
    if (!fs) return inMemoryDLQ;

    this.ensureFilesExist();
    try {
      const paths = this.getPaths();
      return JSON.parse(fs.readFileSync(paths.dlq, "utf-8"));
    } catch {
      return inMemoryDLQ;
    }
  }

  /**
   * 4. Webhook Ingress Idempotency: Checks if an incoming webhook message ID has already been seen
   */
  public static isWebhookDuplicate(messageId: string): boolean {
    if (!messageId) return false;
    this.pruneExpiredWebhookMessages();
    return webhookMessageCache.has(messageId);
  }

  /**
   * Records a processed webhook message ID with platform metadata and timestamp
   */
  public static recordWebhookMessage(messageId: string, platform: string = "unknown"): void {
    if (!messageId) return;
    this.pruneExpiredWebhookMessages();
    webhookMessageCache.set(messageId, {
      timestamp: Date.now(),
      platform,
    });
  }

  /**
   * Auto-evicts expired webhook records when cache exceeds boundary (preventing unbounded memory growth)
   */
  private static pruneExpiredWebhookMessages(): void {
    const now = Date.now();
    if (webhookMessageCache.size > 2000) {
      for (const [mid, meta] of webhookMessageCache.entries()) {
        if (now - meta.timestamp > WEBHOOK_MESSAGE_TTL_MS) {
          webhookMessageCache.delete(mid);
        }
      }
    }
  }

  /**
   * Resets the webhook deduplication cache (used for testing and isolated verification)
   */
  public static resetWebhookCache(): void {
    webhookMessageCache.clear();
  }
}
