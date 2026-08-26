import * as fs from "fs";
import * as path from "path";
import { OutreachLead } from "./types";

/**
 * ==============================================================================
 * AAA ENTERPRISE: IDEMPOTENCY, 30-DAY ANTI-DUPLICATE & DEAD LETTER QUEUE (DLQ)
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

export class IdempotencyEngine {
  private static blacklistPath = path.resolve(process.cwd(), "data", "blacklist.json");
  private static dlqPath = path.resolve(process.cwd(), "data", "dlq_queue.json");
  private static dispatchHistoryPath = path.resolve(process.cwd(), "data", "dispatch_history.json");

  /**
   * Initializes local storage files if they don't exist
   */
  private static ensureFilesExist(): void {
    const dataDir = path.resolve(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

    if (!fs.existsSync(this.blacklistPath)) fs.writeFileSync(this.blacklistPath, JSON.stringify([]));
    if (!fs.existsSync(this.dlqPath)) fs.writeFileSync(this.dlqPath, JSON.stringify([]));
    if (!fs.existsSync(this.dispatchHistoryPath)) fs.writeFileSync(this.dispatchHistoryPath, JSON.stringify({}));
  }

  /**
   * 1. Checks if a phone number is on the Global Blacklist / DNC list
   */
  public static isBlacklisted(phone: string): boolean {
    this.ensureFilesExist();
    try {
      const cleanPhone = phone.replace(/\D/g, "");
      const list: string[] = JSON.parse(fs.readFileSync(this.blacklistPath, "utf-8"));
      return list.includes(cleanPhone);
    } catch {
      return false;
    }
  }

  /**
   * Adds a phone number to the Global Blacklist (triggered on "STOP" / opt-out)
   */
  public static addToBlacklist(phone: string, reason = "USER_OPT_OUT_STOP"): void {
    this.ensureFilesExist();
    try {
      const cleanPhone = phone.replace(/\D/g, "");
      const list: string[] = JSON.parse(fs.readFileSync(this.blacklistPath, "utf-8"));
      if (!list.includes(cleanPhone)) {
        list.push(cleanPhone);
        fs.writeFileSync(this.blacklistPath, JSON.stringify(list, null, 2));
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
    this.ensureFilesExist();
    const cleanPhone = lead.phone.replace(/\D/g, "");

    // 1. Blacklist check
    if (this.isBlacklisted(cleanPhone)) {
      return { allowed: false, reason: "Phone number is on the Global Blacklist (DNC)." };
    }

    // 2. 30-day send history check
    try {
      const history: Record<string, { lastSentAt: string; leadId: string }> = JSON.parse(
        fs.readFileSync(this.dispatchHistoryPath, "utf-8")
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
    this.ensureFilesExist();
    const cleanPhone = lead.phone.replace(/\D/g, "");
    try {
      const history: Record<string, { lastSentAt: string; leadId: string; businessName: string }> = JSON.parse(
        fs.readFileSync(this.dispatchHistoryPath, "utf-8")
      );

      history[cleanPhone] = {
        lastSentAt: new Date().toISOString(),
        leadId: lead.id,
        businessName: lead.businessName,
      };

      fs.writeFileSync(this.dispatchHistoryPath, JSON.stringify(history, null, 2));
    } catch (e) {
      console.error("Failed to record dispatch history:", e);
    }
  }

  /**
   * 3. Routes a failed dispatch into the Dead Letter Queue (DLQ)
   */
  public static routeToDLQ(lead: OutreachLead, failedReason: string): DLQItem {
    this.ensureFilesExist();
    let dlqList: DLQItem[] = [];
    try {
      dlqList = JSON.parse(fs.readFileSync(this.dlqPath, "utf-8"));
    } catch {
      dlqList = [];
    }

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

    dlqList.push(dlqItem);
    fs.writeFileSync(this.dlqPath, JSON.stringify(dlqList, null, 2));
    console.log(`⚠️ [ROUTED TO DLQ]: Lead "${lead.businessName}" (${lead.phone}) -> Reason: ${failedReason}`);

    return dlqItem;
  }

  /**
   * Retrieves all active Dead Letter Queue items
   */
  public static getDLQItems(): DLQItem[] {
    this.ensureFilesExist();
    try {
      return JSON.parse(fs.readFileSync(this.dlqPath, "utf-8"));
    } catch {
      return [];
    }
  }
}
