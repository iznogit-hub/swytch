import { SpintaxEngine } from "./spintax-engine";
import { getNicheHook } from "./niche-hooks";
import { NICHE_DATA } from "@/lib/niche-data";

/**
 * ==============================================================================
 * COMMUNITY NODE & INQUIRY RADAR ENGINE
 * Real-Time Group Social Listening, Member Sync & Warm CRM Architecture
 * ==============================================================================
 */

export interface CommunityGroup {
  id: string;
  name: string;
  platform: "whatsapp" | "telegram";
  inviteUrl: string;
  city: string;
  nicheCategory: string; // e.g. "tattoo", "interior_design", "boba", "general", "residents"
  memberCount: number;
  extractedMembersCount: number;
  activeSignalsCount: number;
  status: "monitoring" | "paused" | "archived";
  addedAt: string;
  isPublicNode: boolean;
}

export interface InquiryRadarSignal {
  id: string;
  groupId: string;
  groupName: string;
  platform: "whatsapp" | "telegram";
  senderName: string;
  senderPhoneOrHandle?: string;
  messageText: string;
  detectedKeywords: string[];
  matchedNicheKey: string;
  intentConfidence: number; // 0.0 - 1.0
  suggestedQuickResponse: string;
  status: "pending_review" | "sent" | "dismissed";
  timestamp: string;
}

export interface WarmGroupMember {
  id: string;
  groupId: string;
  groupName: string;
  platform: "whatsapp" | "telegram";
  displayName: string;
  phone?: string;
  username?: string;
  city: string;
  nicheKey: string;
  leadScore: number;
  sourceGroup: string;
  status: "fresh" | "contacted" | "converted" | "archived";
  addedAt: string;
}

export interface ValueDropCampaign {
  id: string;
  nicheKey: string;
  title: string;
  content: string;
  callToAction: string;
  demoUrl: string;
  staggerDelayMinutes: number; // e.g. 45 min
  targetGroupIds: string[];
  status: "draft" | "approved" | "completed";
}

// ─── RADAR INTENT TRIGGER DICTIONARY ───
export const RADAR_INTENT_PATTERNS = [
  {
    regex: /\b(recommend|recommendation|suggestions?|suggest|looking for|need|hire|require|kisi ko pata hai|batao|wanted|searching for)\b/i,
    weight: 0.4,
  },
  {
    regex: /\b(photographer|cinematographer|pre-wedding|wedding shoot|shoot|camera)\b/i,
    niche: "film_camera",
    weight: 0.5,
  },
  {
    regex: /\b(interior|designer|architect|renovation|renovate|3bhk|2bhk|modular kitchen|decor|civil work)\b/i,
    niche: "interior_design",
    weight: 0.5,
  },
  {
    regex: /\b(tattoo|tattoo artist|ink|piercing|flash sheet|tattoo studio)\b/i,
    niche: "tattoo",
    weight: 0.5,
  },
  {
    regex: /\b(cafe|boba|matcha|coffee spot|good cafe|restaurant|cloud kitchen)\b/i,
    niche: "boba",
    weight: 0.5,
  },
  {
    regex: /\b(gym|fitness|trainer|personal training|dietician|workout)\b/i,
    niche: "fitness_gym",
    weight: 0.5,
  },
  {
    regex: /\b(streetwear|vintage|thrift|custom sneakers|sneaker care|sneaker cleaning)\b/i,
    niche: "streetwear",
    weight: 0.5,
  },
  {
    regex: /\b(budget|rates|charges|cost|price|fees|quote)\b/i,
    weight: 0.2,
  },
];

export class CommunityRadarEngine {
  /**
   * Evaluates an incoming group chat message for live buyer intent.
   */
  public static analyzeGroupMessage(
    text: string,
    group: CommunityGroup,
    senderName = "Group Member",
    senderContact?: string,
    baseUrl = "https://loyalties.space"
  ): InquiryRadarSignal | null {
    let score = 0;
    const detectedKeywords: string[] = [];
    let matchedNiche = group.nicheCategory !== "general" && group.nicheCategory !== "residents" 
      ? group.nicheCategory 
      : "interior_design";

    for (const pattern of RADAR_INTENT_PATTERNS) {
      if (pattern.regex.test(text)) {
        score += pattern.weight;
        const matches = text.match(pattern.regex);
        if (matches && matches[0]) detectedKeywords.push(matches[0].toLowerCase());
        if (pattern.niche) matchedNiche = pattern.niche;
      }
    }

    if (score < 0.5) return null; // Not enough intent to trigger alert

    const nicheHook = getNicheHook(matchedNiche);
    const demoUrl = `${baseUrl}${nicheHook.demoPath}?ref=radar_${group.id}&source=community_radar`;

    // Generate tailored, non-spammy, highly helpful quick response drop
    const responseTemplate = `
{Hey|Hi} {{SENDER_NAME}}! 👋 Saw your inquiry about {{NICHE_LABEL}} in {{GROUP_NAME}}.

{We specialize in this across {{CITY}}.|Our studio handles this locally.} {You can check our live portfolio, past projects, and instant rates here:|Take a quick look at our live client showcase & instant pricing:}

🔗 {{DEMO_URL}}

{Feel free to DM me directly or ask any questions!|Happy to share more details if you're exploring options!}
`.trim();

    const quickResponse = SpintaxEngine.render(responseTemplate, {
      SENDER_NAME: senderName,
      NICHE_LABEL: nicheHook.label,
      GROUP_NAME: group.name,
      CITY: group.city || "your area",
      DEMO_URL: demoUrl,
    });

    return {
      id: `signal_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      groupId: group.id,
      groupName: group.name,
      platform: group.platform,
      senderName,
      senderPhoneOrHandle: senderContact,
      messageText: text,
      detectedKeywords,
      matchedNicheKey: matchedNiche,
      intentConfidence: Math.min(1.0, +score.toFixed(2)),
      suggestedQuickResponse: quickResponse,
      status: "pending_review",
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Generates a scheduled "Value Drop" educational / perk broadcast for groups.
   */
  public static generateValueDrop(
    nicheKey: string,
    businessName: string,
    city: string,
    baseUrl = "https://loyalties.space"
  ): ValueDropCampaign {
    const nicheHook = getNicheHook(nicheKey);
    const demoUrl = `${baseUrl}${nicheHook.demoPath}?ref=valdrop_${nicheKey}`;

    const valueSnippets: Record<string, { title: string; body: string }> = {
      interior_design: {
        title: "3 Costly Mistakes to Avoid When Renovating Your 2BHK/3BHK",
        body: "1. Not planning electrical points before civil work.\n2. Choosing high-gloss laminate in heavy sunlight areas.\n3. Skipping 3D renders before placing carpenter orders.\n\nWe put together an interactive Before/After planning slider for local homeowners:",
      },
      tattoo: {
        title: "Tattoo Aftercare: The Golden 48-Hour Protocol",
        body: "1. Keep the second-skin bandage on for 24 hours minimum.\n2. Wash only with fragrance-free antibacterial soap.\n3. Never pick scabs — moisturize with light ointment.\n\nBrowse our fresh seasonal flash sheet catalog and book consultation:",
      },
      film_camera: {
        title: "Golden Hour Lighting Guide for Pre-Wedding Shoots",
        body: "The best light hits exactly 45 minutes before sunset. We compiled our top 10 scenic outdoor spots in the city with live date availability:",
      },
      boba: {
        title: "Weekend Community Perk ☕ 20% Pass",
        body: "Exclusive weekend pass for our local community group members! Grab a direct table or order direct with zero delivery markups:",
      },
      fitness_gym: {
        title: "The 30-Day Strength & Mobility Checklist",
        body: "Struggling with lower back stiffness after long desk hours? Here are the 3 daily mobility stretches that fix posture fast. Check our trainer transformation gallery:",
      },
    };

    const picked = valueSnippets[nicheKey] || {
      title: `Local ${nicheHook.label} Community Guide`,
      body: `Here are 3 tips to get the most value for your ${nicheHook.label} projects in ${city}. Check our live framework:`,
    };

    const fullContent = `📢 *${picked.title}*\n\n${picked.body}\n\n👉 Live Portfolio & Booking: ${demoUrl}\n\n_Shared by ${businessName} team_`;

    return {
      id: `valdrop_${Date.now()}`,
      nicheKey,
      title: picked.title,
      content: fullContent,
      callToAction: "View Interactive Showcase",
      demoUrl,
      staggerDelayMinutes: 45,
      targetGroupIds: [],
      status: "draft",
    };
  }

  /**
   * Curated default Community Nodes across key metropolitan territories.
   */
  public static getCuratedCommunityNodes(): CommunityGroup[] {
    return [
      {
        id: "node_delhi_creatives",
        name: "Delhi NCR Creatives & Freelancers Hub",
        platform: "telegram",
        inviteUrl: "https://t.me/delhicreativeshub",
        city: "Delhi NCR",
        nicheCategory: "interior_design",
        memberCount: 1420,
        extractedMembersCount: 380,
        activeSignalsCount: 14,
        status: "monitoring",
        addedAt: new Date().toISOString(),
        isPublicNode: true,
      },
      {
        id: "node_bandra_community",
        name: "Bandra & Khar Residents Guild",
        platform: "whatsapp",
        inviteUrl: "https://chat.whatsapp.com/sample_bandra_guild",
        city: "Bandra, Mumbai",
        nicheCategory: "tattoo",
        memberCount: 680,
        extractedMembersCount: 210,
        activeSignalsCount: 8,
        status: "monitoring",
        addedAt: new Date().toISOString(),
        isPublicNode: true,
      },
      {
        id: "node_bangalore_foodies",
        name: "Indiranagar & Koramangala Foodies",
        platform: "whatsapp",
        inviteUrl: "https://chat.whatsapp.com/sample_blr_foodies",
        city: "Bengaluru",
        nicheCategory: "boba",
        memberCount: 950,
        extractedMembersCount: 340,
        activeSignalsCount: 19,
        status: "monitoring",
        addedAt: new Date().toISOString(),
        isPublicNode: true,
      },
      {
        id: "node_south_delhi_home",
        name: "South Delhi Homeowners & Architects",
        platform: "whatsapp",
        inviteUrl: "https://chat.whatsapp.com/sample_s_delhi_home",
        city: "South Delhi",
        nicheCategory: "interior_design",
        memberCount: 520,
        extractedMembersCount: 160,
        activeSignalsCount: 11,
        status: "monitoring",
        addedAt: new Date().toISOString(),
        isPublicNode: true,
      },
      {
        id: "node_goa_weddings",
        name: "Goa Wedding & Event Network",
        platform: "telegram",
        inviteUrl: "https://t.me/goaweddingnetwork",
        city: "Goa",
        nicheCategory: "film_camera",
        memberCount: 1180,
        extractedMembersCount: 290,
        activeSignalsCount: 16,
        status: "monitoring",
        addedAt: new Date().toISOString(),
        isPublicNode: true,
      },
    ];
  }
}
