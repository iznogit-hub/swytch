import { InboundIntent, OutreachLead } from "./types";
import { getNicheHook } from "./niche-hooks";

export interface IntentClassificationResult {
  intent: InboundIntent;
  confidence: number;
  suggestedAutoReply?: string;
  reason: string;
  shouldNotifyAdmin: boolean;
}

export class IntentClassifier {
  /**
   * Evaluates an incoming WhatsApp reply from a lead and determines intent.
   * Zero cloud, 100% deterministic & instant.
   */
  public static classify(
    text: string,
    lead: OutreachLead,
    baseUrl = "https://loyalties.space"
  ): IntentClassificationResult {
    const sanitized = text.toLowerCase().trim();
    const nicheHook = getNicheHook(lead.nicheKey);
    const demoUrl = `${baseUrl}${nicheHook.demoPath}?ref=${encodeURIComponent(lead.id)}&source=wa_inbound`;

    // 1. Check for Not Interested / Stop
    if (
      /\b(not interested|no thanks|stop|unsubscribe|nahi chahiye|spam|don'?t message|wrong number|mat bhejo)\b/i.test(
        sanitized
      )
    ) {
      return {
        intent: "NOT_INTERESTED",
        confidence: 0.95,
        reason: "Detected opt-out / negative intent keyword",
        shouldNotifyAdmin: false,
      };
    }

    // 2. Check for Demo / Positive Affirmation
    if (
      /\b(demo|link|sample|preview|show me|send|bhejo|bhej do|haan|ha|yes|sure|interested|dikhao|share|send details|pls share|please share|check|ok|okay)\b/i.test(
        sanitized
      ) ||
      sanitized === "yes" ||
      sanitized === "yup" ||
      sanitized === "ha" ||
      sanitized === "haan"
    ) {
      const autoReply = `Awesome! Here is the live interactive demo we configured for ${lead.businessName}:\n\n🔗 ${demoUrl}\n\nTake 60 seconds to tap through the booking flow and mobile layout. Let me know if you want us to customize the color palette or catalog for you!`.trim();

      return {
        intent: "DEMO_REQUESTED",
        confidence: 0.92,
        suggestedAutoReply: autoReply,
        reason: "Detected high-intent request for demo or link",
        shouldNotifyAdmin: true,
      };
    }

    // 3. Check for Pricing / Cost Inquiries
    if (
      /\b(price|pricing|cost|rate|kitna|charges|fees|package|how much|budget|kitne ka hai)\b/i.test(
        sanitized
      )
    ) {
      const autoReply = `Our Growth Pack is a one-time ₹9,999 flat setup with ZERO monthly platform commissions:\n\n• Multi-page modern showcase with booking catalog\n• Google Maps #1 local ranking setup\n• Direct 0% commission UPI checkout straight to your bank\n• Automated WhatsApp customer follow-up system\n\nCheck the live preview here: ${demoUrl}\n\nWould you like to schedule a 10-minute setup call?`.trim();

      return {
        intent: "PRICING_INQUIRY",
        confidence: 0.9,
        suggestedAutoReply: autoReply,
        reason: "Detected pricing inquiry",
        shouldNotifyAdmin: true,
      };
    }

    // 4. Default / Complex Inquiry -> Flag for Human Review
    return {
      intent: "NEEDS_HUMAN",
      confidence: 0.85,
      reason: "Custom inquiry or complex reply requiring founder attention",
      shouldNotifyAdmin: true,
    };
  }
}
