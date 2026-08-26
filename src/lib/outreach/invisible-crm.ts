import axios from "axios";
import { OutreachLead, InboundIntent } from "./types";

/**
 * ==============================================================================
 * MODULE 3: THE "INVISIBLE CRM" PIPELINE SYNCHRONIZER
 * 100% Free Zero-Cost Visual CRM Automation (Make.com, Trello & Notion)
 * Automatically syncs WhatsApp intent state transitions without manual data entry.
 * ==============================================================================
 */

export interface CRMWebhookPayload {
  event: "LEAD_INGESTED" | "DEMO_DELIVERED" | "PAYMENT_INITIATED" | "HOT_LEAD_ESCALATED" | "CLOSED_WON";
  leadId: string;
  businessName: string;
  phone: string;
  city: string;
  niche: string;
  pipelineStage: "Cold Lead" | "Contacted" | "Hot Demo Active" | "Payment Pending" | "Closed Won";
  conversationSummary?: string;
  godModeScore?: number;
  timestamp: string;
}

export class InvisibleCRMSync {
  private static webhookEndpoint: string | null = process.env.MAKE_CRM_WEBHOOK_URL || null;

  /**
   * Configures the active Make.com / Zapier / Notion webhook URL
   */
  public static setWebhookUrl(url: string): void {
    this.webhookEndpoint = url;
  }

  /**
   * Fires a background webhook to Make.com / Trello / Notion
   */
  public static async dispatchCRMEvent(params: {
    event: CRMWebhookPayload["event"];
    lead: OutreachLead;
    conversationSummary?: string;
  }): Promise<{ success: boolean; dispatched: boolean }> {
    let pipelineStage: CRMWebhookPayload["pipelineStage"] = "Cold Lead";

    if (params.event === "DEMO_DELIVERED") pipelineStage = "Hot Demo Active";
    if (params.event === "PAYMENT_INITIATED") pipelineStage = "Payment Pending";
    if (params.event === "CLOSED_WON") pipelineStage = "Closed Won";
    if (params.event === "HOT_LEAD_ESCALATED") pipelineStage = "Hot Demo Active";

    const payload: CRMWebhookPayload = {
      event: params.event,
      leadId: params.lead.id,
      businessName: params.lead.businessName,
      phone: params.lead.phone,
      city: params.lead.city,
      niche: params.lead.nicheKey,
      pipelineStage,
      conversationSummary: params.conversationSummary || params.lead.lastReplyText,
      godModeScore: params.lead.enrichment?.godModeScore || params.lead.leadScore,
      timestamp: new Date().toISOString(),
    };

    if (!this.webhookEndpoint) {
      // Offline/simulation log (Zero-cloud fallback)
      console.log(`📡 [INVISIBLE CRM EVENT (0-Cloud Mode)]: Card -> [${pipelineStage}] for ${params.lead.businessName} (+${params.lead.phone})`);
      return { success: true, dispatched: false };
    }

    try {
      await axios.post(this.webhookEndpoint, payload, { timeout: 3000 });
      console.log(`✅ [INVISIBLE CRM SYNCED]: Dispatched to Make.com/Notion -> Stage: ${pipelineStage}`);
      return { success: true, dispatched: true };
    } catch {
      console.log(`⚠️ [INVISIBLE CRM]: Webhook delivery failed (proceeding safely in offline mode).`);
      return { success: false, dispatched: false };
    }
  }

  /**
   * Helper to map inbound intent to CRM pipeline stage update
   */
  public static async syncFromIntent(lead: OutreachLead, intent: InboundIntent, replyText?: string) {
    if (intent === "PAYMENT_INITIATED") {
      return this.dispatchCRMEvent({
        event: "PAYMENT_INITIATED",
        lead,
        conversationSummary: `Lead initiated payment setup. Reply: "${replyText}"`,
      });
    }

    if (intent === "DEMO_REQUESTED") {
      return this.dispatchCRMEvent({
        event: "DEMO_DELIVERED",
        lead,
        conversationSummary: `Demo delivered via WhatsApp. Reply: "${replyText}"`,
      });
    }

    if (intent === "NEEDS_HUMAN") {
      return this.dispatchCRMEvent({
        event: "HOT_LEAD_ESCALATED",
        lead,
        conversationSummary: `High-intent inquiry requires founder. Reply: "${replyText}"`,
      });
    }

    return null;
  }
}
