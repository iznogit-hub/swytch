import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";
import { InboundIntent, OutreachLead } from "./types";
import { getNicheHook } from "./niche-hooks";
import { InvisibleCRMSync } from "./invisible-crm";

export interface ConversationTurn {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface CloserActionResponse {
  intent: InboundIntent;
  replyText: string;
  toolCalled?: "send_live_demo" | "generate_payment_link" | "escalate_to_founder" | "faq_answered";
  paymentUrl?: string;
  demoUrl?: string;
  requiresFounderAttention: boolean;
  confidence: number;
}

export class AutonomousLLMCloser {
  /**
   * Evaluates inbound messages and autonomously negotiates, answers objections,
   * delivers demo links, or generates ₹9,999 payment checkout URLs.
   */
  public static async evaluateAndReply(params: {
    incomingMessage: string;
    lead: OutreachLead;
    conversationHistory?: ConversationTurn[];
    baseUrl?: string;
  }): Promise<CloserActionResponse> {
    const baseUrl = params.baseUrl || "https://loyalties.space";
    const nicheHook = getNicheHook(params.lead.nicheKey);
    const demoUrl = `${baseUrl}${nicheHook.demoPath}?ref=${encodeURIComponent(params.lead.id)}&source=llm_closer`;
    const paymentUrl = `https://rzp.io/l/loyalties-growth-${encodeURIComponent(params.lead.businessName.replace(/\s+/g, "-").toLowerCase())}`;

    const text = params.incomingMessage.toLowerCase().trim();

    // ─── 1. CHECK FOR BUYING / PAYMENT INTENT ───
    if (
      /\b(payment link|how to pay|start|book now|let'?s do it|ready|send link|bhej do link|upi|qr|invoice|account details)\b/i.test(text)
    ) {
      const reply = `Awesome! You can secure the ₹9,999 Growth Pack setup for ${params.lead.businessName} directly here:\n\n💳 Instant UPI / Razorpay: ${paymentUrl}\n\nOnce completed, our engineering pipeline begins provisioning your live containers and Google Maps SEO setup immediately!`.trim();

      await InvisibleCRMSync.syncFromIntent(params.lead, "PAYMENT_INITIATED", params.incomingMessage);

      return {
        intent: "PAYMENT_INITIATED",
        replyText: reply,
        toolCalled: "generate_payment_link",
        paymentUrl,
        requiresFounderAttention: true,
        confidence: 0.96,
      };
    }

    // ─── 2. CHECK FOR DEMO / PREVIEW INTENT ───
    if (
      /\b(demo|link|sample|preview|show me|bhejo|dikhao|portfolio|examples?|case study)\b/i.test(text) ||
      text === "yes" || text === "sure" || text === "haan"
    ) {
      const reply = `Here is the live interactive framework we configured for ${params.lead.businessName}:\n\n🔗 ${demoUrl}\n\nTake 60 seconds to test the mobile layout, 5-Star Review Shield, and 15s Missed Call Rescue. Let me know if you want us to customize anything!`.trim();

      await InvisibleCRMSync.syncFromIntent(params.lead, "DEMO_REQUESTED", params.incomingMessage);

      return {
        intent: "DEMO_REQUESTED",
        replyText: reply,
        toolCalled: "send_live_demo",
        demoUrl,
        requiresFounderAttention: false,
        confidence: 0.94,
      };
    }

    // ─── 3. CHECK FOR MONTHLY FEES & PRICING OBJECTIONS ───
    if (
      /\b(monthly|recurring|hidden|charges|fees|yearly|renewal|kitna lagega|har mahine|extra)\b/i.test(text)
    ) {
      const reply = `Zero monthly platform fees! The Growth Pack is a flat one-time ₹9,999 setup:\n\n• Multi-page showcase & booking catalog\n• Google Maps #1 SEO rank\n• 5-Star Review Shield & 15s Missed Call Rescue\n• Direct 0% commission UPI checkout straight to your bank\n\nLive preview: ${demoUrl}\n\nShould I send the setup payment link?`.trim();

      return {
        intent: "PRICING_INQUIRY",
        replyText: reply,
        toolCalled: "faq_answered",
        demoUrl,
        requiresFounderAttention: false,
        confidence: 0.91,
      };
    }

    // ─── 4. CHECK FOR TIMELINE / TURNAROUND OBJECTIONS ───
    if (
      /\b(time|how long|kitna time|when will it be ready|duration|delivery|days)\b/i.test(text)
    ) {
      const reply = `Your complete digital setup goes live in 24 to 48 hours! We handle domain mapping, DNS certificates, and Google Maps local SEO indexing directly for you. Check live preview: ${demoUrl}`.trim();

      return {
        intent: "PRICING_INQUIRY",
        replyText: reply,
        toolCalled: "faq_answered",
        demoUrl,
        requiresFounderAttention: false,
        confidence: 0.9,
      };
    }

    // ─── 5. CHECK FOR NOT INTERESTED / OPT-OUT ───
    if (
      /\b(not interested|no thanks|stop|unsubscribe|nahi chahiye|don'?t message)\b/i.test(text)
    ) {
      return {
        intent: "NOT_INTERESTED",
        replyText: "Understood! We won't ping you again. Have a great week ahead!",
        requiresFounderAttention: false,
        confidence: 0.95,
      };
    }

    // ─── 6. COMPLEX / CUSTOM INQUIRY -> ESCALATE TO FOUNDER ───
    const escalateReply = `Got it! I've flagged your note directly for our lead technical founder who will review and reply within a few minutes. You can also explore the framework here in the meantime: ${demoUrl}`;

    return {
      intent: "NEEDS_HUMAN",
      replyText: escalateReply,
      toolCalled: "escalate_to_founder",
      demoUrl,
      requiresFounderAttention: true,
      confidence: 0.88,
    };
  }
}
