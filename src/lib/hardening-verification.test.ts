import { describe, it, expect } from 'vitest';
import { isMockUtr, sanitizeUsername, formatIdempotencyKey, auditDispatchRecord } from '@/lib/dispatch_history';
import { POST } from '@/app/api/bridge/shining-tarot/route';
import { GET as getHardeningTest } from '@/app/api/system/hardening-test/route';
import { NextRequest } from 'next/server';

describe('SWYTCH Production Hardening Verification', () => {
  const SECRET = 'shakti_1968_2022_swytch_tarot_bridge_change_me';

  it('Anti-Mock Engine: isMockUtr detects sequential & mock patterns', () => {
    expect(isMockUtr('429182739485')).toBe(true);
    expect(isMockUtr('429182739486')).toBe(true);
    expect(isMockUtr('123456789012')).toBe(true);
    expect(isMockUtr('000000000000')).toBe(true);
    expect(isMockUtr('123')).toBe(true);
    expect(isMockUtr('456712345890')).toBe(false);
  });

  it('Sanitization Engine: sanitizeUsername cleanses injection & length', () => {
    expect(sanitizeUsername('@seeker_vedic')).toBe('seeker_vedic');
    expect(sanitizeUsername('<script>alert(1)</script>divine_soul')).toBe('divine_soul');
  });

  it('Audit Dispatch: flags MOCK PREVIEW vs PROD vs TEST MODE correctly', () => {
    expect(auditDispatchRecord({ idempotencyKey: 'swytch-test-123' }).badge).toBe('TEST MODE');
    expect(auditDispatchRecord({ data: { utr: '429182739485' } }).badge).toBe('MOCK PREVIEW');
    expect(auditDispatchRecord({ data: { utr: '456712345890' } }).badge).toBe('PROD');
  });

  it('Security Shield: wrong secret returns 401 Unauthorized', async () => {
    const req = new NextRequest('http://localhost:3000/api/bridge/shining-tarot', {
      method: 'POST',
      headers: { 'x-bridge-secret': 'wrong_secret', 'content-type': 'application/json' },
      body: JSON.stringify({ event: 'daily_card_generated', data: { cardName: 'The Sun' } }),
    });

    const res = await POST(req);
    expect(res.status).toBe(401);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.error).toBe('Unauthorized');
  });

  it('UTR Validation: invalid UTR (123) returns 400 with descriptive error', async () => {
    const req = new NextRequest('http://localhost:3000/api/bridge/shining-tarot', {
      method: 'POST',
      headers: { 'x-bridge-secret': SECRET, 'content-type': 'application/json' },
      body: JSON.stringify({
        event: 'payment_verified',
        idempotencyKey: 'test-utr-invalid-' + Date.now(),
        data: { userId: 'usr_test', utr: '123' },
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.error).toContain('12-digit');
  });

  it('Valid Payload: valid 12-digit UTR processes successfully with 200 OK', async () => {
    const key = 'test-valid-' + Date.now();
    const req = new NextRequest('http://localhost:3000/api/bridge/shining-tarot', {
      method: 'POST',
      headers: { 'x-bridge-secret': SECRET, 'content-type': 'application/json' },
      body: JSON.stringify({
        event: 'payment_verified',
        idempotencyKey: key,
        data: { userId: 'usr_test_real', utr: '456712345890', amount: 4999 },
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.processed).toBe(true);
    expect(data.VALUES_MATCH_CHECK).toBe(true);
  });

  it('Idempotency Guard: duplicate idempotencyKey returns 200 duplicate: true', async () => {
    const key = 'test-idemp-' + Date.now();
    const makeReq = () =>
      new NextRequest('http://localhost:3000/api/bridge/shining-tarot', {
        method: 'POST',
        headers: { 'x-bridge-secret': SECRET, 'content-type': 'application/json' },
        body: JSON.stringify({
          event: 'daily_bonus_claimed',
          idempotencyKey: key,
          data: { userId: 'usr_test' },
        }),
      });

    const res1 = await POST(makeReq());
    expect(res1.status).toBe(200);

    const res2 = await POST(makeReq());
    expect(res2.status).toBe(200);
    const data2 = await res2.json();
    expect(data2.duplicate).toBe(true);
    expect(data2.VALUES_MATCH_CHECK).toBe(true);
  });

  it('Hardening Check Endpoint: /api/system/hardening-test returns 10/10 score', async () => {
    const res = await getHardeningTest();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.score).toBe('10/10');
    expect(data.checks.length).toBe(10);
    data.checks.forEach((c: any) => expect(c.passed).toBe(true));
  });
});
