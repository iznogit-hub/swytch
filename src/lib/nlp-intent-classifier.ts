/**
 * SWYTCH OS - Real-Time NLP Buying-Intent & Sentiment Classifier
 * Bharat-first, Hinglish-native, UPI-commerce ready classification engine.
 * Segments inbound audience comments/DMs into commercial intent tiers (including COD & Hinglish buying)
 * and generates dynamic 3-tier NPCI UPI payment deep-links.
 */

export type IntentCategory =
  | 'HIGH_BUYING_INTENT'
  | 'HINGLISH_BUYING_INTENT'
  | 'COD_QUERY'
  | 'SKEPTICAL_QUESTION'
  | 'SEEKING_TRANSIT_GUIDANCE'
  | 'GENERAL_APPRECIATION';

export interface UpiLinkDetails {
  upiUri: string; // e.g. upi://pay?pa=...
  webPayUrl: string;
  payeeVpa: string;
  payeeName: string;
  amount: number;
  transactionNote: string;
  formattedCurrency: string;
  qrPayload: string;
}

export interface ClassifiedIntent {
  rawText: string;
  category: IntentCategory;
  buyingIntentScore: number; // 0 to 100
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'SKEPTICAL' | 'COMMERCIAL';
  urgencyLevel: 'URGENT' | 'HIGH' | 'NORMAL';
  matchedKeywords: string[];
  detectedPainPoint?: string;
  upiPaymentLink?: UpiLinkDetails;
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
  hinglishRatio: number;
  items: ClassifiedIntent[];
}

const BUYING_PATTERNS = [
  /price/i, /cost/i, /how much/i, /buy/i, /purchase/i, /link/i, /where to get/i,
  /deck/i, /tarot cards/i, /shipping/i, /order/i, /upi/i, /available/i, /cod/i,
  /dm me/i, /book reading/i, /consultation fee/i, /want one/i, /interested/i
];

const HINGLISH_BUYING_PATTERNS = [
  /kitne ka/i, /kitne ka hai/i, /daam/i, /keemat/i, /kimat/i,
  /price kya/i, /price kya hai/i, /kitne me/i, /kitne mein/i,
  /chahiye/i, /chahiye mujhe/i, /bhejo/i, /bhej do/i, /bhejna/i,
  /lena hai/i, /order kaise/i, /kaise milega/i, /kahaan milega/i,
  /didi chahiye/i, /bhaiya chahiye/i, /de do/i, /dilwa do/i
];

const COD_PATTERNS = [
  /cod/i, /cash on delivery/i, /ghar pe paise/i, /delivery pe/i,
  /cod hai/i, /cod available/i, /cod hoga/i, /cod milega/i,
  /cash me milega/i, /ghar aake paise/i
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
 * Generates an official NPCI compliant UPI Intent URI and QR code payload with 3-tier Indian pricing
 */
export function generateUpiPaymentLink(params: {
  amount?: number;
  payeeVpa?: string;
  payeeName?: string;
  orderRef?: string;
  note?: string;
}): UpiLinkDetails {
  const {
    amount = 1499,
    payeeVpa = 'shiningtarot@upi',
    payeeName = 'Shining Tarot Studio',
    orderRef = `ST_${Date.now().toString().slice(-6)}`,
  } = params;

  // 3-Tier Indian Pricing Note logic
  let note = params.note;
  if (!note) {
    if (amount === 99) {
      note = 'Mini Tarot Reading (1 Question)';
    } else if (amount === 499) {
      note = 'Full Kundli PDF + Remedy';
    } else if (amount === 1499) {
      note = '78-Card Tarot Deck + Blueprint';
    } else {
      note = '78-Card Tarot Deck + Blueprint';
    }
  }

  const encodedName = encodeURIComponent(payeeName);
  const encodedNote = encodeURIComponent(note);

  const upiUri = `upi://pay?pa=${payeeVpa}&pn=${encodedName}&am=${amount}&tr=${orderRef}&tn=${encodedNote}&cu=INR`;
  const webPayUrl = `https://loyalties.space/vip/amber?orderRef=${orderRef}&amount=${amount}`;

  return {
    upiUri,
    webPayUrl,
    payeeVpa,
    payeeName,
    amount,
    transactionNote: note,
    formattedCurrency: `₹${amount.toLocaleString('en-IN')}`,
    qrPayload: upiUri,
  };
}

/**
 * Classifies a single comment or message with Bharat-first, Hinglish-native intent analysis
 */
export function classifyInboundMessage(text: string): ClassifiedIntent {
  // Step 0: Normalize text
  const clean = text.trim();
  const lower = clean.toLowerCase();
  const matchedKeywords: string[] = [];
  const orderRef = `ST_${Date.now().toString().slice(-6)}`;

  // Step 1: Check COD first (highest priority for India)
  let isCod = false;
  for (const pat of COD_PATTERNS) {
    const m = lower.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      isCod = true;
    }
  }

  if (isCod) {
    return {
      rawText: clean,
      category: 'COD_QUERY',
      buyingIntentScore: 70,
      sentiment: 'COMMERCIAL',
      urgencyLevel: 'HIGH',
      matchedKeywords,
      detectedPainPoint: 'Wants Cash on Delivery, hesitant for prepaid UPI',
      upiPaymentLink: undefined, // DO NOT send UPI for COD
      suggestedAction: {
        label: 'Route to WhatsApp COD Confirmation',
        autoReplyTemplate: `Haan ji COD available hai! 😊 Delivery ke time cash de sakte ho. WhatsApp pe address bhejo: https://wa.me/919368812047?text=Hi%20COD%20Order%20${orderRef} — https://loyalties.space/ugc link for reviews`,
        routeToWhatsAppPayment: false,
      },
    };
  }

  // Step 2: Check Hinglish Buying
  let isHinglishBuying = false;
  for (const pat of HINGLISH_BUYING_PATTERNS) {
    const m = lower.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      isHinglishBuying = true;
    }
  }

  if (isHinglishBuying) {
    const upiDetails = generateUpiPaymentLink({ amount: 1499 });
    return {
      rawText: clean,
      category: 'HINGLISH_BUYING_INTENT',
      buyingIntentScore: 85, // Higher than English because Hinglish = more serious buyer in India
      sentiment: 'COMMERCIAL',
      urgencyLevel: 'URGENT',
      matchedKeywords,
      detectedPainPoint: 'Hinglish buyer seeking direct price and delivery in Hindi/English mix',
      upiPaymentLink: upiDetails,
      suggestedAction: {
        label: 'Dispatch Instant Hinglish UPI Link & WhatsApp Order',
        autoReplyTemplate: `Haan ji bilkul! 😊 78-Card Tarot Deck ka price ₹1,499 hai. Direct 1-click UPI link aapke DM me bhej raha hoon. Ya WhatsApp pe bhi order kar sakte ho: ${upiDetails.webPayUrl}`,
        routeToWhatsAppPayment: true,
      },
    };
  }

  // Step 3 & 4: Check English Buying Intent
  let buyingScore = 15;
  for (const pat of BUYING_PATTERNS) {
    const m = lower.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      buyingScore += 25;
    }
  }

  for (const pat of HINGLISH_BUYING_PATTERNS) {
    const m = lower.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      buyingScore += 25;
    }
  }

  // Check Skeptical
  let skepticalScore = 0;
  for (const pat of SKEPTICAL_PATTERNS) {
    const m = lower.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      skepticalScore += 30;
    }
  }

  // Check Transit Guidance
  let guidanceScore = 0;
  for (const pat of TRANSIT_GUIDANCE_PATTERNS) {
    const m = lower.match(pat);
    if (m) {
      matchedKeywords.push(m[0].toLowerCase());
      guidanceScore += 20;
    }
  }

  buyingScore = Math.min(100, buyingScore);

  // Intent Decision 1: High Commercial Buying Intent (English)
  if (buyingScore >= 40) {
    const upiDetails = generateUpiPaymentLink({
      amount: 1499,
      note: '78-Card Tarot Deck VIP Order',
    });

    return {
      rawText: clean,
      category: 'HIGH_BUYING_INTENT',
      buyingIntentScore: buyingScore,
      sentiment: 'COMMERCIAL',
      urgencyLevel: 'URGENT',
      matchedKeywords,
      detectedPainPoint: 'Seeking direct purchase link, pricing, or instant checkout verification.',
      upiPaymentLink: upiDetails,
      suggestedAction: {
        label: 'Dispatch Instant UPI Deep-Link & WhatsApp Order',
        autoReplyTemplate: `Hey! ✨ Dropping the direct 1-click access link to the 78-Card Tarot Deck in your DMs now. You can also pay directly via instant UPI (${upiDetails.formattedCurrency}): ${upiDetails.webPayUrl}`,
        routeToWhatsAppPayment: true,
      },
    };
  }

  // Intent Decision 2: Skeptical Question
  if (skepticalScore >= 30) {
    return {
      rawText: clean,
      category: 'SKEPTICAL_QUESTION',
      buyingIntentScore: 30,
      sentiment: 'SKEPTICAL',
      urgencyLevel: 'HIGH',
      matchedKeywords,
      detectedPainPoint: 'Doubt regarding authenticity, accuracy, or delivery reliability.',
      suggestedAction: {
        label: 'Send Social Proof & UGC Review Wall',
        autoReplyTemplate: `Totally fair question! Check our pinned UGC Wall highlight with 450+ verified unboxings and client readings before deciding: https://loyalties.space/ugc`,
        routeToWhatsAppPayment: false,
      },
    };
  }

  // Intent Decision 3: Seeking Transit Guidance
  if (guidanceScore >= 20) {
    return {
      rawText: clean,
      category: 'SEEKING_TRANSIT_GUIDANCE',
      buyingIntentScore: 55,
      sentiment: 'NEUTRAL',
      urgencyLevel: 'HIGH',
      matchedKeywords,
      detectedPainPoint: 'Seeking remedy for a specific planetary transit, zodiac sign, or life dilemma.',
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
    detectedPainPoint: 'Positive alignment or affirmation comment boosting algorithmic velocity.',
    suggestedAction: {
      label: 'Send Algorithmic Engagement Booster',
      autoReplyTemplate: `Claimed! May this positive energy and clarity manifest in your life this week. 🙏✨`,
      routeToWhatsAppPayment: false,
    },
  };
}

/**
 * Evaluates a batch of comments or webhook events with Bharat commerce revenue projections
 */
export function classifyInboundBatch(messages: string[]): BatchClassificationSummary {
  const items = messages.map(classifyInboundMessage);
  const distribution: Record<IntentCategory, number> = {
    HIGH_BUYING_INTENT: 0,
    HINGLISH_BUYING_INTENT: 0,
    COD_QUERY: 0,
    SKEPTICAL_QUESTION: 0,
    SEEKING_TRANSIT_GUIDANCE: 0,
    GENERAL_APPRECIATION: 0,
  };

  let highIntentCount = 0;
  let hinglishCount = 0;
  let conversionOpportunityValueInr = 0;

  for (const item of items) {
    distribution[item.category] = (distribution[item.category] || 0) + 1;

    if (item.category === 'HIGH_BUYING_INTENT') {
      highIntentCount++;
      conversionOpportunityValueInr += 1499;
    } else if (item.category === 'HINGLISH_BUYING_INTENT') {
      highIntentCount++;
      hinglishCount++;
      conversionOpportunityValueInr += 1499;
    } else if (item.category === 'COD_QUERY') {
      highIntentCount++;
      conversionOpportunityValueInr += Math.round(1499 * 0.6); // 60% conversion for COD
      if (HINGLISH_BUYING_PATTERNS.some((pat) => pat.test(item.rawText))) {
        hinglishCount++;
      }
    } else {
      if (
        HINGLISH_BUYING_PATTERNS.some((pat) => pat.test(item.rawText)) ||
        COD_PATTERNS.some((pat) => pat.test(item.rawText))
      ) {
        hinglishCount++;
      }
    }
  }

  const hinglishRatio = messages.length > 0 ? Number((hinglishCount / messages.length).toFixed(2)) : 0;

  return {
    totalAnalyzed: messages.length,
    highIntentCount,
    conversionOpportunityValueInr,
    intentDistribution: distribution,
    hinglishRatio,
    items,
  };
}

/**
 * Returns language demographic split for audience comments
 */
export function getLanguageStats(items: ClassifiedIntent[]): { english: number; hinglish: number; hindi: number } {
  let english = 0;
  let hinglish = 0;
  let hindi = 0;

  for (const item of items) {
    if (/[\u0900-\u097F]/.test(item.rawText)) {
      hindi++;
    } else if (
      item.category === 'HINGLISH_BUYING_INTENT' ||
      item.category === 'COD_QUERY' ||
      HINGLISH_BUYING_PATTERNS.some((pat) => pat.test(item.rawText)) ||
      COD_PATTERNS.some((pat) => pat.test(item.rawText))
    ) {
      hinglish++;
    } else {
      english++;
    }
  }

  return { english, hinglish, hindi };
}
