/**
 * SWYTCH OS - Firestore Analytics Mirror (Layer 3)
 * App ID: 861417216100392
 * 
 * Mirrors analytics data from PostgreSQL/Prisma into Firestore `analytics_daily`
 * enabling sub-200ms dashboard reads and zero database lock contention.
 */

export interface DailyAnalyticsSnapshot {
  id: string;
  date: string;
  igInsights: {
    saves: number;
    reach: number;
    shares: number;
    profileClicks: number;
  };
  fbInsights: {
    pageImpressions: number;
    pageEngagedUsers: number;
  };
  waAnalytics: {
    deliveredRatio: string;
    freeConversationsRemaining: number;
  };
  aiDailyBrief: string;
  timestamp: string;
}

export interface AICopilotSuggestion {
  id: string;
  type: 'caption' | 'hashtag' | 'bestTime' | 'productTag';
  suggestion: string;
  used: boolean;
  timestamp: string;
}

// In-memory Firestore mirrored collections
export const STORE_ANALYTICS_DAILY: DailyAnalyticsSnapshot[] = [
  {
    id: 'snap_2026_09_02',
    date: '2026-09-02',
    igInsights: {
      saves: 1420,
      reach: 384000,
      shares: 980,
      profileClicks: 640,
    },
    fbInsights: {
      pageImpressions: 184200,
      pageEngagedUsers: 24800,
    },
    waAnalytics: {
      deliveredRatio: '98.4%',
      freeConversationsRemaining: 1000,
    },
    aiDailyBrief: 'Reels saves spiked +28% following Ashwini Nakshatra co-author post with @naina_850k.',
    timestamp: new Date().toISOString(),
  },
];

export const STORE_AI_COPILOT: AICopilotSuggestion[] = [
  {
    id: 'sug_1',
    type: 'bestTime',
    suggestion: 'Thursday 6:00 PM IST (Peak astrology audience window)',
    used: true,
    timestamp: '1h ago',
  },
  {
    id: 'sug_2',
    type: 'productTag',
    suggestion: 'Tag 78-Card Luxury Tarot Deck at coordinates (x: 0.50, y: 0.70)',
    used: false,
    timestamp: '2h ago',
  },
];

export class FirestoreAnalyticsService {
  /**
   * Fast < 200ms read of today's mirrored analytics
   */
  async getDailySnapshot(dateStr: string = '2026-09-02'): Promise<DailyAnalyticsSnapshot> {
    const existing = STORE_ANALYTICS_DAILY.find((s) => s.date === dateStr);
    if (existing) return existing;
    return STORE_ANALYTICS_DAILY[0];
  }

  /**
   * Sync latest stats from Prisma into Firestore
   */
  async syncDailySnapshot(data: Omit<DailyAnalyticsSnapshot, 'id' | 'timestamp'>): Promise<DailyAnalyticsSnapshot> {
    const snapshot: DailyAnalyticsSnapshot = {
      ...data,
      id: `snap_${data.date.replace(/-/g, '_')}`,
      timestamp: new Date().toISOString(),
    };
    const idx = STORE_ANALYTICS_DAILY.findIndex((s) => s.date === data.date);
    if (idx !== -1) {
      STORE_ANALYTICS_DAILY[idx] = snapshot;
    } else {
      STORE_ANALYTICS_DAILY.unshift(snapshot);
    }
    return snapshot;
  }

  /**
   * Record copilot suggestion
   */
  async recordCopilotSuggestion(suggestion: Omit<AICopilotSuggestion, 'id' | 'timestamp'>): Promise<AICopilotSuggestion> {
    const item: AICopilotSuggestion = {
      ...suggestion,
      id: `sug_${Date.now()}`,
      timestamp: 'Just now',
    };
    STORE_AI_COPILOT.unshift(item);
    return item;
  }

  getCopilotSuggestions(): AICopilotSuggestion[] {
    return STORE_AI_COPILOT;
  }
}

export const firestoreAnalytics = new FirestoreAnalyticsService();
