import { OutreachLead } from "./types";
import { SpintaxEngine } from "./spintax-engine";
import { getNicheHook } from "./niche-hooks";
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";

export type DraftVariant = "direct_hook" | "growth_pack" | "conversational" | "god_mode_ads" | "god_mode_speed";

export interface DraftOptions {
  variant?: DraftVariant;
  baseUrl?: string;
  seed?: number;
  includePricing?: boolean;
}

export interface GeneratedDraftResult {
  message: string;
  variant: DraftVariant;
  characterCount: number;
  demoUrl: string;
  estimatedVariations: number;
}

// --- HIGH CONVERTING SPINTAX TEMPLATES ---

/**
 * Variant 1: Direct Hook & Pain Point Resolution
 */
const TEMPLATE_DIRECT_HOOK = `
{Hey|Hi|Hello|Namaste} {{GREETING_TARGET}}, {came across|saw} {{BUSINESS_NAME}} {on Google Maps|while looking up top studios in {{CITY}}|online}. {Loved your {{RATING}}★ rating|Noticed your great reviews|Super clean work}.

{Quick question:|Reaching out because} {we noticed you're currently|we saw you might be} {{PAIN_POINT}}.

We just launched a {dedicated|custom high-speed} {{NICHE_LABEL}} {framework|portal} with {{GROWTH_FEATURE}} {that connects directly to your WhatsApp|with zero commission UPI booking}.

{Would you like to check out the live demo we built for your niche?|Can I share the live interactive demo link with you?|Mind if I send over the live preview?}
`.trim();

/**
 * Variant 2: The ₹9,999 Growth Pack Value Proposition
 */
const TEMPLATE_GROWTH_PACK = `
{Hey|Hi|Hello} {{GREETING_TARGET}} — {quick note from the Loyalties Space team|hope you're having a productive week}. {Saw your {{RATING}}★ profile on Google Maps in {{CITY}}|Checked out {{BUSINESS_NAME}} in {{CITY}}}.

We {designed|built} a complete {₹9,999 Growth Setup|growth framework} for {{NICHE_LABEL}} businesses:
• {{GROWTH_FEATURE_1}}
• {{GROWTH_FEATURE_2}}
• {{GROWTH_FEATURE_3}}
• Direct 0% commission UPI checkout

{We have a live preview ready for {{CITY}} studios.|Already helped {{SOCIAL_PROOF}}.}

{Open to seeing the 60-second interactive demo?|Should I drop the live demo link here?|Want to see how it looks for {{BUSINESS_NAME}}?}
`.trim();

/**
 * Variant 3: Soft Conversational & Local Footfall
 */
const TEMPLATE_CONVERSATIONAL = `
{Hey|Hi|Hello} {{GREETING_TARGET}}! {Are you guys currently taking on new clients in {{CITY}} this month?|Quick question regarding {{BUSINESS_NAME}}.}

{Noticed you have {{REVIEWS_COUNT}}+ reviews on Google Maps with a solid {{RATING}} rating|Was looking at top rated {{NICHE_LABEL}} spots in {{CITY}}}. 

We built an {interactive system|instant booking & showcase setup} specifically to help {{NICHE_LABEL}} teams {{OFFER_ANGLE}}.

{Let me know if I can drop the live demo link for you to test.|Would love to send over the live link if you have 30 seconds.|Can I share the quick preview link?}
`.trim();

/**
 * Variant 4: God-Mode Meta Ads & Leaking Spend Hook
 */
const TEMPLATE_GOD_MODE_ADS = `
{Hey|Hi} {{GREETING_TARGET}}! {Saw your active creative ads on Instagram|Noticed you guys are running Meta Ads for {{BUSINESS_NAME}} in {{CITY}}}. 

{Quick heads up:|Audit observation:} Your ad traffic lands on a page with a {page speed of {{SPEED}}/100|{{LOAD_TIME}}s mobile load time}, which typically loses {50%+|over half} of clicks before the catalog even opens.

We built a {sub-second Next.js 16 setup|high-converting mobile portal} with direct 0% commission UPI booking and 15-second missed call rescue under our ₹9,999 Growth Pack.

{Want to see the live mobile demo we configured for {{CITY}} studios?|Can I share the 30-second live preview?}
`.trim();

/**
 * Variant 5: God-Mode Mobile Speed & Google Audit
 */
const TEMPLATE_GOD_MODE_SPEED = `
{Hey|Hi|Hello} {{GREETING_TARGET}}! {Ran a quick Google Lighthouse audit on top {{NICHE_LABEL}} businesses in {{CITY}}|Checked out {{BUSINESS_NAME}} on Google}.

{Noticed your mobile speed is currently {{LOAD_TIME}}s|Saw your site is taking {{LOAD_TIME}}s to load on smartphones}, which hurts your Google Maps local SEO ranking.

We engineered a {blazing-fast framework|multi-page showcase} that loads in 0.4s with built-in 5-Star Review Shielding and instant WhatsApp booking.

{Should I drop the live interactive preview link here?|Mind if I send over the live demo?}
`.trim();

export class DraftGenerator {
  /**
   * Generates a fully spun and personalized draft for a lead.
   */
  public static generateDraft(
    lead: OutreachLead,
    options: DraftOptions = {}
  ): GeneratedDraftResult {
    let variant = options.variant;
    
    // Auto-select God-Mode variant if enrichment signals are present and no explicit variant passed
    if (!variant) {
      if (lead.enrichment?.leverageAngle === "RUNNING_ADS_SLOW_SITE") {
        variant = "god_mode_ads";
      } else if (lead.enrichment?.leverageAngle === "HIGH_RATING_NO_SITE") {
        variant = "growth_pack";
      } else if (lead.enrichment?.pageSpeedScore && lead.enrichment.pageSpeedScore < 60) {
        variant = "god_mode_speed";
      } else {
        variant = "growth_pack";
      }
    }

    const baseUrl = options.baseUrl || "https://loyalties.space";
    const nicheHook = getNicheHook(lead.nicheKey);
    const rawNicheData = NICHE_DATA[lead.nicheKey] || {};

    const demoUrl = `${baseUrl}${nicheHook.demoPath}?ref=${encodeURIComponent(lead.id || lead.businessName)}&source=wa_outreach`;

    // Pick pain points and growth features
    const painPoint = nicheHook.painPoints[
      Math.floor(Math.random() * nicheHook.painPoints.length)
    ];
    const feat1 = nicheHook.growthPackFeatures[0] || "Google Maps #1 Local SEO";
    const feat2 = nicheHook.growthPackFeatures[1] || "Direct 0% UPI Booking";
    const feat3 = nicheHook.growthPackFeatures[2] || "Multi-page High-Speed Showcase";

    // Clean greeting target
    const cleanBusinessName = lead.businessName
      .replace(/^(the|studio|dr\.|m\/s)\s+/i, "")
      .trim();
    const greetingTarget = `{${lead.businessName} team|${cleanBusinessName}|there}`;

    // Token dictionary
    const tokens = {
      BUSINESS_NAME: lead.businessName,
      GREETING_TARGET: greetingTarget,
      CITY: lead.city || "your area",
      RATING: lead.mapsRating ? `${lead.mapsRating}` : "4.9",
      REVIEWS_COUNT: lead.reviewCount ? `${lead.reviewCount}` : "50+",
      NICHE_LABEL: nicheHook.label || rawNicheData.label || "your business",
      PAIN_POINT: painPoint,
      GROWTH_FEATURE: feat1,
      GROWTH_FEATURE_1: feat1,
      GROWTH_FEATURE_2: feat2,
      GROWTH_FEATURE_3: feat3,
      SOCIAL_PROOF: nicheHook.socialProofSnippet,
      OFFER_ANGLE: nicheHook.offerAngle,
      DEMO_URL: demoUrl,
      PRICE: "₹9,999",
      SPEED: lead.enrichment?.pageSpeedScore ? `${lead.enrichment.pageSpeedScore}` : "38",
      LOAD_TIME: lead.enrichment?.mobileLoadTimeSeconds ? `${lead.enrichment.mobileLoadTimeSeconds}` : "4.2",
      EXTRACTED_PAIN: lead.enrichment?.extractedPainPoint || "delayed booking responses",
    };

    let templateToUse = TEMPLATE_DIRECT_HOOK;
    if (variant === "growth_pack") templateToUse = TEMPLATE_GROWTH_PACK;
    if (variant === "conversational") templateToUse = TEMPLATE_CONVERSATIONAL;
    if (variant === "god_mode_ads") templateToUse = TEMPLATE_GOD_MODE_ADS;
    if (variant === "god_mode_speed") templateToUse = TEMPLATE_GOD_MODE_SPEED;

    const estimatedVariations = SpintaxEngine.calculatePermutations(templateToUse);
    const message = SpintaxEngine.render(templateToUse, tokens, options.seed);

    return {
      message,
      variant,
      characterCount: message.length,
      demoUrl,
      estimatedVariations,
    };
  }

  /**
   * Generates all copy variants at once for approval comparison in Cockpit.
   */
  public static generateAllVariants(
    lead: OutreachLead,
    options: Omit<DraftOptions, "variant"> = {}
  ): Record<DraftVariant, GeneratedDraftResult> {
    return {
      direct_hook: this.generateDraft(lead, { ...options, variant: "direct_hook" }),
      growth_pack: this.generateDraft(lead, { ...options, variant: "growth_pack" }),
      conversational: this.generateDraft(lead, { ...options, variant: "conversational" }),
      god_mode_ads: this.generateDraft(lead, { ...options, variant: "god_mode_ads" }),
      god_mode_speed: this.generateDraft(lead, { ...options, variant: "god_mode_speed" }),
    };
  }
}
