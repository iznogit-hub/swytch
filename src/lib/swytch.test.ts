import { describe, it, expect } from 'vitest';
import { encryptToken, decryptToken, rotateTokenKey, CURRENT_KEY_VERSION } from './crypto';
import { checkRateLimit, canSendAutoDM, recordDMSent, isSpamComment } from './legal-guard';
import { metaGraph } from './meta-graph';

describe('SWYTCH OS Core Architecture & Security', () => {
  describe('1. Token Vault Encryption & Key Rotation (Feature 15)', () => {
    it('encrypts and decrypts long-lived tokens with AES-256-GCM', () => {
      const rawToken = 'EAAB861417216100392_test_long_lived_token_secret_xyz';
      const encrypted = encryptToken(rawToken, CURRENT_KEY_VERSION);

      expect(encrypted.encryptedToken).toBeDefined();
      expect(encrypted.iv).toBeDefined();
      expect(encrypted.authTag).toBeDefined();
      expect(encrypted.keyVersion).toBe(CURRENT_KEY_VERSION);

      const decrypted = decryptToken(encrypted);
      expect(decrypted).toBe(rawToken);
    });

    it('supports seamless key rotation across key versions without re-authentication', () => {
      const rawToken = 'EAAB861417216100392_original_token';
      const encryptedV1 = encryptToken(rawToken, 1);
      
      const rotatedV2 = rotateTokenKey(encryptedV1, 2);
      expect(rotatedV2.keyVersion).toBe(2);

      const decryptedV2 = decryptToken(rotatedV2);
      expect(decryptedV2).toBe(rawToken);
    });
  });

  describe('2. Legal Guard & Per-IG Token Bucket Rate Limiting', () => {
    it('provides isolated 200 reqs/hr buckets per IG account (Amber vs amber 850k)', () => {
      const amberIg = '17841400000000001';
      const amberIg = '17841400000000002';

      const amberCheck = checkRateLimit(amberIg, 5);
      expect(amberCheck.allowed).toBe(true);
      expect(amberCheck.remaining).toBe(195);

      // amber should still have full quota of 200 (not affected by Amber's usage)
      const amberCheck = checkRateLimit(amberIg, 1);
      expect(amberCheck.allowed).toBe(true);
      expect(amberCheck.remaining).toBe(199);
    });

    it('strictly enforces 24-hour DM cooldown per commenter', () => {
      const recipientId = 'test_user_sarah_99';
      
      const firstCheck = canSendAutoDM(recipientId, 'link please');
      expect(firstCheck.allowed).toBe(true);

      // Record DM sent
      recordDMSent(recipientId);

      // Second attempt immediately after should be blocked by cooldown
      const secondCheck = canSendAutoDM(recipientId, 'price info');
      expect(secondCheck.allowed).toBe(false);
      expect(secondCheck.reason).toBe('COOLDOWN_ACTIVE');
    });

    it('strictly honors STOP opt-out keyword and adds user to permanent blocklist', () => {
      const recipientId = 'test_user_dan_88';

      const stopAttempt = canSendAutoDM(recipientId, 'STOP');
      expect(stopAttempt.allowed).toBe(false);
      expect(stopAttempt.reason).toBe('IS_STOP_COMMAND');

      // Subsequent attempt even for normal text should remain opted out
      const followUp = canSendAutoDM(recipientId, 'link please');
      expect(followUp.allowed).toBe(false);
      expect(followUp.reason).toBe('OPTED_OUT');
    });

    it('accurately identifies bot/scam comments without filtering genuine negative feedback', () => {
      expect(isSpamComment('FREE CRYPTO INVEST NOW DM ME')).toBe(true);
      expect(isSpamComment('join my telegram @scam to earn $5000')).toBe(true);
      
      // Genuine negative feedback must NEVER be flagged as spam
      expect(isSpamComment('I tried this and was disappointed with the audio quality')).toBe(false);
      expect(isSpamComment('link please! where to buy?')).toBe(false);
    });
  });

  describe('3. Meta Graph API v23.0 Master Client (86 Features Synchronized)', () => {
    it('handles content publishing limit and quota checks', async () => {
      const quota = await metaGraph.getContentPublishingLimit('17841400000000001');
      expect(quota.quotaUsage).toBe(2);
      expect(quota.config.quota_total).toBe(25);
    });

    it('handles competitor business discovery analysis', async () => {
      const competitor = await metaGraph.getBusinessDiscovery('famous_web.store');
      expect(competitor.username).toBe('famous_web.store');
      expect(competitor.followersCount).toBeGreaterThan(0);
    });

    it('handles Unity game app events and WhatsApp stats', async () => {
      const events = await metaGraph.getAppEventsSummary();
      expect(events.status).toBe('Healthy');
      expect(events.eventsLast24h).toBe(1284);

      const waStats = await metaGraph.getWhatsAppStats();
      expect(waStats.deliveredRatio).toContain('/150');
    });
  });
});
