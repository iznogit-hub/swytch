import { describe, it, expect, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import {
  parseMetaUsageHeaders,
  MetaRateLimitExceededError,
  checkTenantRateLimit,
  resetTenantRateLimits,
} from './rate-limit';
import { SpintaxEngine } from './outreach/spintax-engine';
import { SenderPoolManager } from './outreach/sender-pool';
import {
  checkCustomerServiceWindow,
  getRandomOrganicPacingDelayMs,
  buildSingleProductMessage,
  buildMultiProductMessage,
  buildUPIMessage,
} from '../../scripts/whatsapp-dispatcher';
import { verifyCronSecret, CRON_SECRET_DEFAULT } from './cron-auth';
import { GET as publishScheduledGET } from '../app/api/cron/publish-scheduled/route';
import { GET as syncAnalyticsGET } from '../app/api/cron/sync-analytics-to-firestore/route';
import { GET as refreshTokensGET } from '../app/api/cron/refresh-tokens/route';

describe('Batch C Hardening: Rate-Limit Governor, WhatsApp Dispatcher & Secured Cron Pipelines', () => {
  beforeEach(() => {
    resetTenantRateLimits();
  });

  // =========================================================================
  // 1. Dynamic Meta Rate-Limit Governor
  // =========================================================================
  describe('Objective 1: Dynamic Meta Rate-Limit Governor (src/lib/rate-limit.ts)', () => {
    it('triggers shouldThrottle === true when X-App-Usage call_count exceeds 85%', () => {
      const headers = {
        'x-app-usage': JSON.stringify({
          call_count: 86,
          total_cputime: 40,
          total_time: 35,
        }),
      };

      const report = parseMetaUsageHeaders(headers);
      expect(report.callCountPercent).toBe(86);
      expect(report.maxUsagePercent).toBe(86);
      expect(report.shouldThrottle).toBe(true);
      expect(report.backoffMs).toBeGreaterThanOrEqual(5000);
      expect(report.backoffMs).toBeLessThanOrEqual(60000);
    });

    it('passes without throttle penalties on normal usage (< 85%)', () => {
      const headers = {
        'x-app-usage': JSON.stringify({
          call_count: 25,
          total_cputime: 15,
          total_time: 10,
        }),
      };

      const report = parseMetaUsageHeaders(headers);
      expect(report.shouldThrottle).toBe(false);
      expect(report.backoffMs).toBe(0);
      expect(report.maxUsagePercent).toBe(25);
    });

    it('parses X-Business-Use-Case-Usage per-account nested usage arrays', () => {
      const headers = {
        'x-business-use-case-usage': JSON.stringify({
          '109283471029384': [
            {
              type: 'pages',
              call_count: 88,
              total_cputime: 60,
              total_time: 40,
              estimated_time_to_regain_access: 15,
            },
          ],
        }),
      };

      const report = parseMetaUsageHeaders(headers);
      expect(report.callCountPercent).toBe(88);
      expect(report.shouldThrottle).toBe(true);
      expect(report.businessUseCase).toBeDefined();
    });

    it('throws MetaRateLimitExceededError when usage exceeds 95% to prevent 24-hour API freeze', () => {
      const headers = {
        'x-app-usage': JSON.stringify({
          call_count: 96,
          total_cputime: 80,
          total_time: 75,
        }),
      };

      expect(() => parseMetaUsageHeaders(headers)).toThrow(MetaRateLimitExceededError);
      try {
        parseMetaUsageHeaders(headers);
      } catch (err: any) {
        expect(err.usagePercent).toBe(96);
        expect(err.retryAfterMs).toBe(60000);
        expect(err.message).toContain('exceeding safe 95% ceiling');
      }
    });

    it('leaky bucket local rate limiter enforces 200 standard and 25 publishing actions', () => {
      const tenant = 'tenant_amber_850k';

      // Standard requests (200 limit)
      const res1 = checkTenantRateLimit(tenant, 'standard');
      expect(res1.allowed).toBe(true);
      expect(res1.limit).toBe(200);
      expect(res1.remaining).toBe(199);

      // Publishing requests (25 limit)
      for (let i = 1; i <= 25; i++) {
        const pubRes = checkTenantRateLimit(tenant, 'publishing');
        expect(pubRes.allowed).toBe(true);
      }

      // 26th publishing request should be blocked
      const blockedPub = checkTenantRateLimit(tenant, 'publishing');
      expect(blockedPub.allowed).toBe(false);
      expect(blockedPub.remaining).toBe(0);
    });
  });

  // =========================================================================
  // 2. Hardened WhatsApp Dispatcher & Commerce Payloads
  // =========================================================================
  describe('Objective 2: Hardened WhatsApp Dispatcher & Commerce Payloads', () => {
    it('SpintaxEngine.parse resolves template options into valid unique variations', () => {
      const template = '{Hey|Hello|Namaste} @amber, {check out|explore} this daily panchang reading!';
      const possibleGreetings = ['Hey', 'Hello', 'Namaste'];
      const possibleVerbs = ['check out', 'explore'];

      for (let i = 0; i < 10; i++) {
        const parsed = SpintaxEngine.parse(template);
        const greetingMatch = possibleGreetings.some((g) => parsed.startsWith(g));
        const verbMatch = possibleVerbs.some((v) => parsed.includes(v));

        expect(greetingMatch).toBe(true);
        expect(verbMatch).toBe(true);
        expect(parsed).not.toContain('{');
        expect(parsed).not.toContain('}');
      }
    });

    it('enforces 24-hour customer service window checks', () => {
      const now = Date.now();
      const withinWindow = now - 2 * 60 * 60 * 1000; // 2 hours ago
      const outsideWindow = now - 26 * 60 * 60 * 1000; // 26 hours ago

      const resWithin = checkCustomerServiceWindow(withinWindow);
      expect(resWithin.isWithinWindow).toBe(true);
      expect(resWithin.requiresTemplate).toBe(false);

      const resOutside = checkCustomerServiceWindow(outsideWindow);
      expect(resOutside.isWithinWindow).toBe(false);
      expect(resOutside.requiresTemplate).toBe(true);

      const resNone = checkCustomerServiceWindow(null);
      expect(resNone.isWithinWindow).toBe(false);
      expect(resNone.requiresTemplate).toBe(true);
    });

    it('injects organic human typing delay between 3000ms and 7000ms', () => {
      for (let i = 0; i < 20; i++) {
        const delay = getRandomOrganicPacingDelayMs();
        expect(delay).toBeGreaterThanOrEqual(3000);
        expect(delay).toBeLessThanOrEqual(7000);
      }
    });

    it('builds valid Indian Commerce UPI payment interactive payload', () => {
      const upiPayload = buildUPIMessage(
        '+919876543210',
        'amber@upi',
        'amber Vedic Consultations',
        499,
        'TXN_PAN_98124',
        'Your 45-Page Kundli Dossier is ready.'
      );

      expect(upiPayload.messaging_product).toBe('whatsapp');
      expect(upiPayload.interactive.type).toBe('order_details');
      expect(upiPayload.interactive.action.parameters.payment_settings[0].payment_gateway.upi.payee_address).toBe('amber@upi');
      expect(upiPayload.interactive.action.parameters.total_amount.value).toBe(49900); // 499 INR in paise
      expect(upiPayload.interactive.action.parameters.currency).toBe('INR');
    });

    it('builds valid Single-Product (spm) and Multi-Product (mpm) catalog messages', () => {
      const spm = buildSingleProductMessage('+919876543210', 'cat_tarot_01', 'prod_deck_78', 'Official Rider-Waite 78-Card Tarot Deck');
      expect(spm.interactive.type).toBe('product');
      expect(spm.interactive.action.catalog_id).toBe('cat_tarot_01');
      expect(spm.interactive.action.product_retailer_id).toBe('prod_deck_78');

      const mpm = buildMultiProductMessage(
        '+919876543210',
        'cat_tarot_01',
        [
          {
            title: 'Tarot Decks',
            productRetailerIds: ['prod_deck_78', 'prod_deck_gold'],
          },
        ],
        'Browse our verified spiritual goods collection'
      );
      expect(mpm.interactive.type).toBe('product_list');
      expect(mpm.interactive.action.sections[0].product_items.length).toBe(2);
    });
  });

  // =========================================================================
  // 3. Secured Cron Endpoints & Authorization Fortress
  // =========================================================================
  describe('Objective 3: Secured Cron Endpoints & Authorization Fortress (src/app/api/cron/*)', () => {
    it('rejects unauthorized cron requests with HTTP 401', async () => {
      const endpoints = [
        { name: 'publish-scheduled', handler: publishScheduledGET, url: 'https://loyalties.space/api/cron/publish-scheduled' },
        { name: 'sync-analytics', handler: syncAnalyticsGET, url: 'https://loyalties.space/api/cron/sync-analytics-to-firestore' },
        { name: 'refresh-tokens', handler: refreshTokensGET, url: 'https://loyalties.space/api/cron/refresh-tokens' },
      ];

      for (const ep of endpoints) {
        // No header
        const reqNoAuth = new NextRequest(ep.url, { method: 'GET' });
        const resNoAuth = await ep.handler(reqNoAuth);
        expect(resNoAuth.status).toBe(401);

        // Invalid bearer
        const reqBadAuth = new NextRequest(ep.url, {
          method: 'GET',
          headers: { authorization: 'Bearer invalid_secret_token_abc' },
        });
        const resBadAuth = await ep.handler(reqBadAuth);
        expect(resBadAuth.status).toBe(401);
      }
    });

    it('executes scheduled publisher when valid CRON_SECRET is provided', async () => {
      const validReq = new NextRequest('https://loyalties.space/api/cron/publish-scheduled', {
        method: 'GET',
        headers: { authorization: `Bearer ${CRON_SECRET_DEFAULT}` },
      });

      const res = await publishScheduledGET(validReq);
      expect(res.status).toBe(200);

      const body = await res.json();
      expect(body.success).toBe(true);
      expect(body.publishedCount).toBeGreaterThanOrEqual(1);
      expect(body.items[0].status).toBe('PUBLISHED');
      expect(body.items[0].mediaId).toBeDefined();
    });

    it('syncs daily analytics to Firestore when valid CRON_SECRET is provided', async () => {
      const validReq = new NextRequest('https://loyalties.space/api/cron/sync-analytics-to-firestore', {
        method: 'GET',
        headers: { authorization: `Bearer ${CRON_SECRET_DEFAULT}` },
      });

      const res = await syncAnalyticsGET(validReq);
      expect(res.status).toBe(200);

      const body = await res.json();
      expect(body.success).toBe(true);
      expect(body.snapshot).toBeDefined();
      expect(body.snapshot.igInsights.reach).toBe(412000);
      expect(body.readLatency).toContain('< 15ms');
    });
  });
});
