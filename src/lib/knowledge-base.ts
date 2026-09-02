/**
 * SWYTCH OS - Knowledge Base Versioning & Human Escalation (Survival Guard 5)
 * App ID: 861417216100392
 * 
 * Manages versioned reference documents (v12, v13...) for Llama 3 context
 * and immediate human takeover when users request human agents.
 */

export interface KnowledgeBaseVersion {
  id: string;
  version: string;
  content: string;
  sourceUrl: string;
  lastUpdated: string;
  active: boolean;
}

export interface HumanEscalationItem {
  id: string;
  userId: string;
  platform: 'INSTAGRAM' | 'FACEBOOK' | 'WHATSAPP';
  lastUserMessage: string;
  lastAIMessage: string;
  status: 'NEEDS_HUMAN' | 'TAKEN_OVER' | 'RESOLVED';
  escalatedAt: string;
  aiSuppressedUntil?: string;
}

// In-memory knowledge base versioning store
export const KNOWLEDGE_BASE_VERSIONS: KnowledgeBaseVersion[] = [
  {
    id: 'kb_v13',
    version: 'v13',
    content: `Official Shining Tarot 2026 Catalog & Vedic Guidelines:
- Product 1: 78-Card Rider-Waite Luxury Tarot Deck (Price: ₹1,499 INR). Includes gold foil edges and guidebook.
- Product 2: Custom 45-Page Kundli & Planetary Report (Price: ₹999 INR). Generated in 24 hours.
- Product 3: Personalized Daily Panchang PDF (Price: ₹51 INR). Instant WhatsApp delivery.
- Shipping: Free across India. Dispatched in 24 hours.
- Refund Policy: 7-day unconditional replacement for damaged cards.
- Business Hours: 8:00 AM - 10:00 PM IST.`,
    sourceUrl: 'https://shiningtarot.com/docs',
    lastUpdated: '2026-09-02T10:00:00Z',
    active: true,
  },
  {
    id: 'kb_v12',
    version: 'v12',
    content: `Legacy Shining Tarot Catalog (August 2026 Edition): Tarot Deck ₹1,299, Panchang ₹51.`,
    sourceUrl: 'https://shiningtarot.com/docs/archive',
    lastUpdated: '2026-08-15T12:00:00Z',
    active: false,
  },
];

// In-memory human escalations queue
export const HUMAN_ESCALATIONS: HumanEscalationItem[] = [
  {
    id: 'esc_1',
    userId: 'rohit_kundli_delhi',
    platform: 'INSTAGRAM',
    lastUserMessage: 'bhaiya se baat karwa do urgent',
    lastAIMessage: 'Here is your daily panchang reading: https://shiningtarot.com/vip',
    status: 'NEEDS_HUMAN',
    escalatedAt: '5m ago',
  },
  {
    id: 'esc_2',
    userId: 'ananya_tarot_mumbai',
    platform: 'WHATSAPP',
    lastUserMessage: 'HUMAN please, my order #99182 is delayed',
    lastAIMessage: 'Thank you for your message! Our products ship in 24h.',
    status: 'NEEDS_HUMAN',
    escalatedAt: '18m ago',
  },
];

export class KnowledgeBaseService {
  getActiveVersion(): KnowledgeBaseVersion {
    return KNOWLEDGE_BASE_VERSIONS.find((v) => v.active) || KNOWLEDGE_BASE_VERSIONS[0];
  }

  updateKnowledgeBase(newContent: string, sourceUrl: string = 'https://shiningtarot.com/docs'): KnowledgeBaseVersion {
    const nextVersionNum = KNOWLEDGE_BASE_VERSIONS.length + 12;
    const newVersion: KnowledgeBaseVersion = {
      id: `kb_v${nextVersionNum}`,
      version: `v${nextVersionNum}`,
      content: newContent,
      sourceUrl,
      lastUpdated: new Date().toISOString(),
      active: true,
    };

    KNOWLEDGE_BASE_VERSIONS.forEach((v) => (v.active = false));
    KNOWLEDGE_BASE_VERSIONS.unshift(newVersion);
    return newVersion;
  }

  /**
   * Check if a message triggers human escalation ("HUMAN", "bhaiya se baat", etc.)
   */
  checkHumanEscalation(message: string, userId: string, platform: 'INSTAGRAM' | 'FACEBOOK' | 'WHATSAPP' = 'INSTAGRAM'): { shouldEscalate: boolean; item?: HumanEscalationItem } {
    const lower = message.toLowerCase().trim();
    const humanTriggers = ['human', 'bhaiya se baat', 'talk to human', 'agent', 'call me', 'talk to bhaiya', 'asli insaan'];

    if (humanTriggers.some((t) => lower.includes(t))) {
      const existing = HUMAN_ESCALATIONS.find((e) => e.userId === userId && e.status === 'NEEDS_HUMAN');
      if (existing) return { shouldEscalate: true, item: existing };

      const escalation: HumanEscalationItem = {
        id: `esc_${Date.now()}`,
        userId,
        platform,
        lastUserMessage: message,
        lastAIMessage: 'AI paused for this thread.',
        status: 'NEEDS_HUMAN',
        escalatedAt: 'Just now',
      };
      HUMAN_ESCALATIONS.unshift(escalation);
      return { shouldEscalate: true, item: escalation };
    }

    return { shouldEscalate: false };
  }

  takeOverEscalation(id: string): boolean {
    const item = HUMAN_ESCALATIONS.find((e) => e.id === id);
    if (item) {
      item.status = 'TAKEN_OVER';
      item.aiSuppressedUntil = '24h from now';
      return true;
    }
    return false;
  }
}

export const knowledgeBase = new KnowledgeBaseService();
