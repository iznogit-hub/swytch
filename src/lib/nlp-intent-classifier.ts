/**
 * SWYTCH OS - Real-Time NLP Buying-Intent & Sentiment Classifier
 * High-speed classification engine for incoming Instagram, Facebook, and WhatsApp comments & DMs.
 * Segments inbound audience interactions into commercial intent tiers with sub-50ms latency.
 */

export type IntentCategory =
  | 'HIGH_BUYING_INTENT'
  | 'SKEPTICAL_QUESTION'
  | 'SEEKING_TRANSIT_GUIDANCE'
  | 'GENERAL_APPRECIATION';

export interface ClassifiedIntent {
  rawText: string;
  category: IntentCategory;
  buyingIntentScore: number; // 0 to 100
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'SKEPTICAL' | 'COMMERCIAL';
  urgencyLevel: 'URGENT' | 'HIGH' | 'NORMAL';
  matchedKeywords: string[];
  suggestedAction: {
    label: string;
    autoReplyTemplate: string;
    routeToWhatsAppPayment: boolean;
  };
}

export interface BatchClassificationSummary {
  totalAnalyzed: number;
  highIntentCount: number;
  conversionOpportunityValueInr: number;
  intentDistribution: Record<IntentCategory, number>;
  items: ClassifiedIntent[];
}

const BUYING_PATTERNS = [
  /price/i, /cost/i, /how much/i, /buy/i, /purchase/i, /link/i, /where to get/i,
  /deck/i, /tarot cards/i, /shipping/i, /order/i, /upi/i, /available/i, /cod/i,
  /dm me/i, /book reading/i, /consultation fee/i, /want one/i, /interested/i
];

const SKEPTICAL_PATTERNS = [
  /fake/i, /scam/i, /proof/i, /really work/i, /guarantee/i, /how do you know/i,
  /superstition/i, /scientific/i, /does it work/i, /how accurate/i, /reviews/i
];

const TRANSIT_GUIDANCE_PATTERNS = [
  /scorpio/i, /aries/i, /taurus/i, /gemini/i, /cancer/i, /leo/i, /virgo/i,
  /libra/i, /sagittarius/i, /capricorn/i, /aquarius/i, /pisces/i,
  /retrograde/i, /sade sati/i, /shani/i, /rahu/i, /ketu/i, /remedy/i,
  /relationship/i, /marriage/i, /career/i, /breakup/i, /ex/i, /when will/i,
  /dob/i, /date of birth/i, /kundli/i
];

/**
 * Classifies a single comment or message
 */
export function classifyInboundMessage(text: string): ClassifiedIntent {
  const clean = text.trim();
  const matchedKeywords: string[] = [];

  // Check 1: Buying Intent
  let buyingScore = 15;
  for (const pat of BUYING_PATTERNS) {
    const m = clean.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      buyingScore += 25;
    }
  }

  // Check 2: Skeptical
  let skepticalScore = 0;
  for (const pat of SKEPTICAL_PATTERNS) {
    const m = clean.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      skepticalScore += 30;
    }
  }

  // Check 3: Transit Guidance
  let guidanceScore = 0;
  for (const pat of TRANSIT_GUIDANCE_PATTERNS) {
    const m = clean.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      guidanceScore += 20;
    }
  }

  buyingScore = Math.min(100, buyingScore);

  // Intent Decision
  if (buyingScore >= 40) {
    return {
      rawText: clean,
      category: 'HIGH_BUYING_INTENT',
      buyingIntentScore: buyingScore,
      sentiment: 'COMMERCIAL',
      urgencyLevel: 'URGENT',
      matchedKeywords,
      suggestedAction: {
        label: 'Dispatch Instant WhatsApp VIP Link',
        autoReplyTemplate: `Hey! ✨ Dropping the direct access link to the 78-Card Tarot Deck & VIP booking in your DMs now. You can also claim instantly via WhatsApp: https://loyalties.space/vip/amber`,
        routeToWhatsAppPayment: true,
      },
    };
  }

  if (skepticalScore >= 30) {
    return {
      rawText: clean,
      category: 'SKEPTICAL_QUESTION',
      buyingIntentScore: 30,
      sentiment: 'SKEPTICAL',
      urgencyLevel: 'HIGH',
      matchedKeywords,
      suggestedAction: {
        label: 'Send Social Proof & UGC Review Video',
        autoReplyTemplate: `Totally fair question! Check our pinned UGC Wall highlight with 450+ verified unboxings and client readings before deciding: https://loyalties.space/ugc`,
        routeToWhatsAppPayment: false,
      },
    };
  }

  if (guidanceScore >= 20) {
    return {
      rawText: clean,
      category: 'SEEKING_TRANSIT_GUIDANCE',
      buyingIntentScore: 55,
      sentiment: 'NEUTRAL',
      urgencyLevel: 'HIGH',
      matchedKeywords,
      suggestedAction: {
        label: 'Send Personalized Transit Card Link',
        autoReplyTemplate: `The celestial transit affects this house heavily right now. DM us your exact Moon Sign or DOB to pull your specific remedy card! 🌙`,
        routeToWhatsAppPayment: false,
      },
    };
  }

  // Fallback: General Appreciation / Affirmation
  return {
    rawText: clean,
    category: 'GENERAL_APPRECIATION',
    buyingIntentScore: 20,
    sentiment: 'POSITIVE',
    urgencyLevel: 'NORMAL',
    matchedKeywords: ['appreciation'],
    suggestedAction: {
      label: 'Send Algorithmic Engagement Booster',
      autoReplyTemplate: `Claimed! May this positive energy and clarity manifest in your life this week. 🙏✨`,
      routeToWhatsAppPayment: false,
    },
  };
}

/**
 * Evaluates a batch of comments or webhook events
 */
export function classifyInboundBatch(messages: string[]): BatchClassificationSummary {
  const items = messages.map(classifyInboundMessage);
  const distribution: Record<IntentCategory, number> = {
    HIGH_BUYING_INTENT: 0,
    SKEPTICAL_QUESTION: 0,
    SEEKING_TRANSIT_GUIDANCE: 0,
    GENERAL_APPRECIATION: 0,
  };

  let highIntentCount = 0;

  for (const item of items) {
    distribution[item.category] = (distribution[item.category] || 0) + 1;
    if (item.category === 'HIGH_BUYING_INTENT') {
      highIntentCount++;
    }
  }

  // Estimated gross merchandise value (78-Card Tarot Deck: ₹1,499)
  const estValueInr = highIntentCount * 1499;

  return {
    totalAnalyzed: messages.length,
    highIntentCount,
    conversionOpportunityValueInr: estValueInr,
    intentDistribution: distribution,
    items,
  };
}
