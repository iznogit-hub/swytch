import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import {
  calculateViralRatio,
  calculateShelfLifeScore,
  calculateMSIScore,
  calculateNonFollowerReachPercent,
  aggregateContributors,
  RawInteractionRecord,
  GET,
} from '../app/api/analytics/algo-matrix/route';

describe('Tri-Platform Algorithmic Intelligence Engine & Aggregator Suite', () => {
  // =========================================================================
  // 1. Mathematical Formula Validations
  // =========================================================================
  describe('Mathematical Metrics', () => {
    it('accurately calculates viralRatio = (shares / reach) * 100', () => {
      // 3,500 shares out of 100,000 reach = 3.50%
      expect(calculateViralRatio(3500, 100000)).toBe(3.5);

      // Edge case: 0 reach returns 0 rather than NaN / Infinity
      expect(calculateViralRatio(500, 0)).toBe(0);
      expect(calculateViralRatio(0, 100000)).toBe(0);
    });

    it('accurately calculates shelfLifeScore = (saved / reach) * 100', () => {
      // 8,750 saves out of 100,000 reach = 8.75%
      expect(calculateShelfLifeScore(8750, 100000)).toBe(8.75);

      // Edge case: 0 reach returns 0
      expect(calculateShelfLifeScore(8750, 0)).toBe(0);
    });

    it('accurately computes Facebook Meaningful Social Interaction (MSI) Score', () => {
      // Formula: (comments * 4) + (shares * 3) + (reactions * 1)
      const comments = 100; // 400
      const shares = 50;    // 150
      const reactions = 200;// 200
      // Total: 750
      expect(calculateMSIScore(comments, shares, reactions)).toBe(750);

      // Zero values
      expect(calculateMSIScore(0, 0, 0)).toBe(0);
    });

    it('accurately computes nonFollowerReachPercent', () => {
      // 100,000 reach, 25,000 follower reach => 75,000 non-follower reach => 75%
      expect(calculateNonFollowerReachPercent(100000, 25000)).toBe(75);

      // When reach is 0
      expect(calculateNonFollowerReachPercent(0, 100)).toBe(0);
    });
  });

  // =========================================================================
  // 2. Contributor Scoring Engine & Multi-Platform Aggregation
  // =========================================================================
  describe('Superfan Contributor Aggregator', () => {
    it('properly groups multi-platform interactions under unique participant handles and ranks them', () => {
      const sampleInteractions: RawInteractionRecord[] = [
        {
          senderId: 'usr_1',
          handle: '@mystic_fan',
          platform: 'instagram',
          type: 'comment',
          topic: '78-Card Tarot Predictions',
        },
        {
          senderId: 'usr_1',
          handle: '@mystic_fan',
          platform: 'instagram',
          type: 'dm',
          topic: '78-Card Tarot Predictions',
        },
        {
          senderId: 'usr_1',
          handle: '@mystic_fan',
          platform: 'whatsapp',
          type: 'message',
          topic: '78-Card Tarot Predictions',
        },
        {
          senderId: 'usr_2',
          handle: '@vedic_seeker',
          platform: 'facebook',
          type: 'comment',
          topic: 'Vedic Remedies & Gemstones',
        },
      ];

      const leaderboard = aggregateContributors(sampleInteractions);

      expect(leaderboard.length).toBe(2);

      // Top contributor should be @mystic_fan with 3 interactions
      const top = leaderboard[0];
      expect(top.rank).toBe(1);
      expect(top.handle).toBe('@mystic_fan');
      expect(top.totalInteractions).toBe(3);
      expect(top.primaryTopic).toBe('78-Card Tarot Predictions');
      expect(top.fastResponder).toBe(true);

      // Second contributor
      const second = leaderboard[1];
      expect(second.rank).toBe(2);
      expect(second.handle).toBe('@vedic_seeker');
      expect(second.totalInteractions).toBe(1);
      expect(second.fastResponder).toBe(false);
    });
  });

  // =========================================================================
  // 3. API Route Handler Validation
  // =========================================================================
  describe('GET /api/analytics/algo-matrix', () => {
    it('returns valid schema without throwing 500 errors', async () => {
      const req = new NextRequest('https://loyalties.space/api/analytics/algo-matrix', {
        method: 'GET',
        headers: { 'x-user-id': 'fb_usr_amber_owner' },
      });

      const res = await GET(req);
      expect(res.status).toBe(200);

      const json = await res.json();

      // Validate summaryScores
      expect(json.summaryScores).toBeDefined();
      expect(typeof json.summaryScores.healthScore).toBe('number');
      expect(typeof json.summaryScores.viralRatio).toBe('number');
      expect(typeof json.summaryScores.shelfLifeScore).toBe('number');
      expect(typeof json.summaryScores.msiIndex).toBe('number');
      expect(json.summaryScores.statusBadge).toBeDefined();

      // Validate retentionRadar
      expect(json.retentionRadar).toBeDefined();
      expect(Array.isArray(json.retentionRadar.currentReel)).toBe(true);
      expect(json.retentionRadar.currentReel.length).toBeGreaterThan(0);

      // Validate superfanLeaderboard
      expect(Array.isArray(json.superfanLeaderboard)).toBe(true);
      expect(json.superfanLeaderboard.length).toBeGreaterThan(0);

      // Validate topicResonance
      expect(json.topicResonance).toBeDefined();
      expect(Array.isArray(json.topicResonance.pillars)).toBe(true);
      expect(typeof json.topicResonance.recommendedSpintax).toBe('string');

      // Validate rawUsageStats
      expect(json.rawUsageStats).toBeDefined();
      expect(json.rawUsageStats.activeProfile.userId).toBe('fb_usr_amber_owner');
    });

    it('switches profile context to amber when specified in headers or cookies', async () => {
      const req = new NextRequest('https://loyalties.space/api/analytics/algo-matrix', {
        method: 'GET',
        headers: { 'x-user-id': 'fb_usr_amber_creator' },
      });

      const res = await GET(req);
      expect(res.status).toBe(200);

      const json = await res.json();
      expect(json.rawUsageStats.activeProfile.userId).toBe('fb_usr_amber_creator');
      expect(json.rawUsageStats.activeProfile.handle).toBe('@amber_850k');
    });
  });
});
