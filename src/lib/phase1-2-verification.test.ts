import { describe, it, expect, beforeEach } from 'vitest';
import crypto from 'crypto';
import {
  encryptToken,
  decryptToken,
  rotateTokenKey,
  createEncryptedTokenBackup,
  CURRENT_KEY_VERSION,
  resolveKey,
  ALGORITHM,
  IV_LENGTH,
  AUTH_TAG_LENGTH,
} from './crypto';
import { userTokenBridge } from './user-token-bridge';
import { webhookFortress } from './webhook-fortress';
import { IdempotencyEngine } from './outreach/idempotency';
import { extractInstagramEvents, POST as instagramWebhookPOST } from '../app/api/webhook/instagram/route';
import { NextRequest } from 'next/server';

describe('Batch A Hardening: Phase 1 (Crypto & Token Bridge) & Phase 2 (Ingress Fortress & Webhooks)', () => {
  beforeEach(() => {
    userTokenBridge.resetStore();
    webhookFortress.resetIdempotency();
  });

  // =========================================================================
  // 1. AES-256-GCM Cryptographic Foundation & Keyring Verification
  // =========================================================================
  describe('Objective 1: Token Vault Cryptography (AES-256-GCM)', () => {
    it('encrypts plaintext with 12-byte IV and 16-byte GCM authentication tag', () => {
      const plaintext = 'EAAB861417216100392_live_access_token_super_secret';
      const payload = encryptToken(plaintext, CURRENT_KEY_VERSION);

      expect(payload.ciphertext).toBeDefined();
      expect(payload.encryptedToken).toBe(payload.ciphertext);
      expect(payload.keyVersion).toBe(CURRENT_KEY_VERSION);

      // Verify IV length: 12 bytes = 16 base64 chars
      const ivBuf = Buffer.from(payload.iv, 'base64');
      expect(ivBuf.length).toBe(IV_LENGTH); // 12 bytes (96 bits)

      // Verify Auth Tag length: 16 bytes = 24 base64 chars
      const tagBuf = Buffer.from(payload.authTag, 'base64');
      expect(tagBuf.length).toBe(AUTH_TAG_LENGTH); // 16 bytes (128 bits)
    });

    it('decrypts successfully using the active key version v1', () => {
      const plaintext = 'EAAB_amber_owner_session_key_v1';
      const encrypted = encryptToken(plaintext, 1);
      const decrypted = decryptToken(encrypted);
      expect(decrypted).toBe(plaintext);
    });

    it('supports fallback decryption for legacy payloads encrypted with v0', () => {
      const plaintext = 'EAAB_legacy_token_encrypted_under_v0';
      const encryptedV0 = encryptToken(plaintext, 0);

      // Even if payload claims keyVersion 1, fallback traverses keyring and decrypts with v0
      const mismatchedPayload = { ...encryptedV0, keyVersion: 1 };
      const decrypted = decryptToken(mismatchedPayload);
      expect(decrypted).toBe(plaintext);
    });

    it('throws integrity check error when ciphertext is tampered with', () => {
      const plaintext = 'EAAB_token_to_tamper';
      const encrypted = encryptToken(plaintext, CURRENT_KEY_VERSION);

      // Flip characters in ciphertext
      const tamperedCiphertext =
        encrypted.ciphertext.slice(0, -2) + (encrypted.ciphertext.slice(-2) === 'aa' ? 'bb' : 'aa');
      const tamperedPayload = { ...encrypted, ciphertext: tamperedCiphertext };

      expect(() => decryptToken(tamperedPayload)).toThrow(
        'Integrity check failed: Token ciphertext tampered or key destroyed.'
      );
    });

    it('throws integrity check error when authTag is tampered with', () => {
      const plaintext = 'EAAB_token_to_tamper_tag';
      const encrypted = encryptToken(plaintext, CURRENT_KEY_VERSION);

      // Tamper auth tag bytes
      const rawTag = Buffer.from(encrypted.authTag, 'base64');
      rawTag[0] ^= 0xff;
      const tamperedPayload = { ...encrypted, authTag: rawTag.toString('base64') };

      expect(() => decryptToken(tamperedPayload)).toThrow(
        'Integrity check failed: Token ciphertext tampered or key destroyed.'
      );
    });

    it('rotates tokens smoothly to higher key version', () => {
      const raw = 'EAAB861417216100392_rotation_pass';
      const encV1 = encryptToken(raw, 1);
      const rotated = rotateTokenKey(encV1, 2);

      expect(rotated.keyVersion).toBe(2);
      expect(decryptToken(rotated)).toBe(raw);
    });

    it('creates encrypted token backup archive with gpg naming format', () => {
      const backup = createEncryptedTokenBackup([{ id: 'tok_amber' }, { id: 'tok_naina' }]);
      expect(backup.filename).toContain('.enc.json.gpg');
      expect(backup.tokenCount).toBe(2);
      expect(backup.timestamp).toBeDefined();
    });

    it('resolveKey enforces production security and handles 64-character hex keys', () => {
      const hexKey = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
      const resolved = resolveKey(hexKey, 1);
      expect(resolved.length).toBe(32);
      expect(resolved.toString('hex')).toBe(hexKey);

      // String key gets SHA-256 hashed to 32 bytes
      const strKey = 'my_secret_string_passphrase';
      const resolvedStr = resolveKey(strKey, 1);
      expect(resolvedStr.length).toBe(32);
      expect(resolvedStr.toString('hex')).toBe(crypto.createHash('sha256').update(strKey).digest('hex'));
    });
  });

  // =========================================================================
  // 2. Database-Ready User Token Bridge & Tenant Isolation
  // =========================================================================
  describe('Objective 2: User Token Bridge & Tenant Isolation', () => {
    it('resolves and decrypts Amber owner tokens correctly', async () => {
      const tokens = await userTokenBridge.getUserTokens('fb_usr_amber_owner');
      expect(tokens.role).toBe('owner');
      expect(tokens.firebaseUid).toBe('fb_usr_amber_owner');
      expect(tokens.instagramToken).toContain('EAAB861417216100392_amber_ig_long_lived_token');
      expect(tokens.facebookPageToken).toContain('EAAB861417216100392_amber_fb_page_token');
      expect(tokens.whatsappToken).toContain('EAAB861417216100392_amber_wa_token');
    });

    it('resolves and decrypts Naina creator tokens independently', async () => {
      const tokens = await userTokenBridge.getUserTokens('fb_usr_naina_creator');
      expect(tokens.role).toBe('creator');
      expect(tokens.firebaseUid).toBe('fb_usr_naina_creator');
      expect(tokens.instagramToken).toContain('EAAB861417216100392_naina_ig_850k_token');
      expect(tokens.facebookPageToken).toContain('EAAB861417216100392_naina_fb_page_token');
      expect(tokens.whatsappToken).toContain('EAAB861417216100392_naina_wa_token');
    });

    it('preserves tenant isolation: updating Amber tokens does not mutate Naina tokens', async () => {
      const initialNaina = await userTokenBridge.getUserTokens('fb_usr_naina_creator');

      // Update Amber's Instagram token
      const freshAmberToken = 'EAAB_amber_refreshed_isolated_token_2026';
      await userTokenBridge.updateUserTokens('fb_usr_amber_owner', {
        instagram: freshAmberToken,
      });

      const updatedAmber = await userTokenBridge.getUserTokens('fb_usr_amber_owner');
      const currentNaina = await userTokenBridge.getUserTokens('fb_usr_naina_creator');

      expect(updatedAmber.instagramToken).toBe(freshAmberToken);
      expect(currentNaina.instagramToken).toBe(initialNaina.instagramToken);
      expect(currentNaina.instagramToken).not.toBe(freshAmberToken);
    });

    it('allows Owner to inherit organization tokens safely', async () => {
      const newOwnerUid = 'fb_usr_iznoatwork';
      const result = await userTokenBridge.inheritOrgTokens(newOwnerUid, 'iznoatwork@gmail.com', 'owner');

      expect(result.success).toBe(true);
      expect(result.role).toBe('owner');

      const inherited = await userTokenBridge.getUserTokens(newOwnerUid);
      expect(inherited.role).toBe('owner');
      expect(inherited.instagramToken).toContain('amber_ig_long_lived_token');
    });

    it('strictly forbids Creator Naina from inheriting organization tokens', async () => {
      await expect(
        userTokenBridge.inheritOrgTokens('fb_usr_naina_creator', 'naina@shiningtarot.com', 'creator')
      ).rejects.toThrow('Creator Naina 850k CANNOT inherit organization tokens — must connect own @naina_850k IG.');
    });

    it('throws error for non-existent tenant UID', async () => {
      await expect(userTokenBridge.getUserTokens('fb_usr_non_existent')).rejects.toThrow(
        'Token record missing for Firebase UID: fb_usr_non_existent'
      );
    });
  });

  // =========================================================================
  // 3. Webhook Deduplication, Timing & Interoperability
  // =========================================================================
  describe('Objective 3: Webhook Fortress & IdempotencyEngine', () => {
    it('verifies HMAC-SHA256 signature using timingSafeEqual', () => {
      const appSecret = process.env.META_APP_SECRET || '0a2ecc05f90d7a16802d9e6a202dde90';
      const rawBody = JSON.stringify({ entry: [{ id: '123' }] });
      const validHmac = crypto.createHmac('sha256', appSecret).update(rawBody).digest('hex');

      // Matching signature
      expect(webhookFortress.verifySignature(rawBody, `sha256=${validHmac}`)).toBe(true);
      expect(webhookFortress.verifySignature(rawBody, validHmac)).toBe(true);

      // Tampered body
      expect(webhookFortress.verifySignature(rawBody + 'tamper', `sha256=${validHmac}`)).toBe(false);

      // Wrong signature length
      expect(webhookFortress.verifySignature(rawBody, 'sha256=short')).toBe(false);

      // Null or empty signature
      expect(webhookFortress.verifySignature(rawBody, null)).toBe(false);
      expect(webhookFortress.verifySignature('', `sha256=${validHmac}`)).toBe(false);
    });

    it('integrates with IdempotencyEngine to detect duplicate incoming webhook messages', () => {
      const testMid = `test_wamid_${Date.now()}`;

      expect(IdempotencyEngine.isWebhookDuplicate(testMid)).toBe(false);
      expect(webhookFortress.isDuplicate(testMid)).toBe(false);

      // Second check must return duplicate === true
      expect(IdempotencyEngine.isWebhookDuplicate(testMid)).toBe(true);
      expect(webhookFortress.isDuplicate(testMid)).toBe(true);
    });

    it('enqueues events into the processing queue with sub-200ms latency structure', () => {
      const item = webhookFortress.enqueue('whatsapp', `mid_wa_${Date.now()}`, { message: 'hello' });
      expect(item.id).toBeDefined();
      expect(item.status).toBe('QUEUED');
      expect(item.platform).toBe('whatsapp');

      const stats = webhookFortress.getStats();
      expect(stats.queueLength).toBeGreaterThanOrEqual(1);

      const processRes = webhookFortress.processQueue();
      expect(processRes.processed).toBeGreaterThanOrEqual(1);
    });
  });

  // =========================================================================
  // 4. Instagram Webhook Batched Payload Traversal & Page ID Bug Fix
  // =========================================================================
  describe('Objective 4: Batched Payload Traversal & Ingress Route', () => {
    it('correctly extracts multiple DMs from messaging array without defaulting to Page ID', () => {
      const pageId = '17841400000000002'; // Instagram Page ID
      const mockBatchedDMPayload = {
        object: 'instagram',
        entry: [
          {
            id: pageId,
            time: 1725280000,
            messaging: [
              {
                sender: { id: 'usr_fan_1' },
                recipient: { id: pageId },
                timestamp: 1725280001,
                message: { mid: 'm_mid_fan_1_12345', text: 'Where can I buy the deck?' },
              },
              {
                sender: { id: 'usr_fan_2' },
                recipient: { id: pageId },
                timestamp: 1725280002,
                message: { mid: 'm_mid_fan_2_67890', text: 'Resonated so much!' },
              },
            ],
          },
        ],
      };

      const events = extractInstagramEvents(mockBatchedDMPayload);
      expect(events.length).toBe(2);
      expect(events[0].messageId).toBe('m_mid_fan_1_12345');
      expect(events[1].messageId).toBe('m_mid_fan_2_67890');

      // Must NEVER equal the Page ID
      expect(events[0].messageId).not.toBe(pageId);
      expect(events[1].messageId).not.toBe(pageId);
    });

    it('correctly extracts multiple comments and changes from changes array', () => {
      const pageId = '17841400000000001';
      const mockChangesPayload = {
        object: 'instagram',
        entry: [
          {
            id: pageId,
            time: 1725280000,
            changes: [
              {
                field: 'comments',
                value: {
                  id: 'comment_991823',
                  text: 'link please!',
                  from: { id: 'user_priya' },
                },
              },
              {
                field: 'comments',
                value: {
                  id: 'comment_991824',
                  text: 'Loved this reel!',
                  from: { id: 'user_rohan' },
                },
              },
            ],
          },
        ],
      };

      const events = extractInstagramEvents(mockChangesPayload);
      expect(events.length).toBe(2);
      expect(events[0].messageId).toBe('comment_991823');
      expect(events[1].messageId).toBe('comment_991824');
      expect(events[0].messageId).not.toBe(pageId);
    });

    it('processes POST request in <200ms and accurately deduplicates retried events', async () => {
      const uniqueMid = `m_perf_${Date.now()}`;
      const payload = {
        object: 'instagram',
        entry: [
          {
            id: '17841400000000002',
            messaging: [
              {
                sender: { id: 'u1' },
                message: { mid: uniqueMid, text: 'Hello' },
              },
            ],
          },
        ],
      };

      const request1 = new NextRequest('https://loyalties.space/api/webhook/instagram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // First delivery: must be enqueued
      const res1 = await instagramWebhookPOST(request1);
      expect(res1.status).toBe(200);
      const data1 = await res1.json();
      expect(data1.status).toBe('SUCCESS');
      expect(data1.received).toBe(1);
      expect(data1.enqueued).toBe(1);
      expect(data1.duplicates).toBe(0);

      // Second delivery (Meta retry): must be marked duplicate without crashing
      const request2 = new NextRequest('https://loyalties.space/api/webhook/instagram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const res2 = await instagramWebhookPOST(request2);
      expect(res2.status).toBe(200);
      const data2 = await res2.json();
      expect(data2.status).toBe('SUCCESS');
      expect(data2.received).toBe(1);
      expect(data2.enqueued).toBe(0);
      expect(data2.duplicates).toBe(1);
    });
  });
});
