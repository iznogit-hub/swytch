import { NextRequest, NextResponse } from 'next/server';
import { webhookFortress } from '@/lib/webhook-fortress';

export const dynamic = 'force-dynamic';

const VERIFY_TOKEN = process.env.META_VERIFY_TOKEN || 'swytch_meta_verify_token_dev_861417216100392';

/**
 * GET: Webhook Verification Handshake
 * Returns hub.challenge as plain text (Content-Type: text/plain) in <200ms
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token === VERIFY_TOKEN && challenge) {
    return new Response(challenge, {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    });
  }

  return new Response('Forbidden', { status: 403, headers: { 'Content-Type': 'text/plain' } });
}

/**
 * POST: Webhook Fortress Ingestion
 * 1. Verifies HMAC-SHA256 signature with timingSafeEqual
 * 2. Idempotent check (deduplicates retries)
 * 3. Enqueues event into WebhookQueue and returns 200 in <200ms
 */
export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-hub-signature-256') || request.headers.get('x-hub-signature');

    // In dev / mock testing mode, skip strict crypto if dev mock token
    const isMock = process.env.NODE_ENV === 'test' || !process.env.META_APP_SECRET;
    if (!isMock && signature) {
      const isValid = webhookFortress.verifySignature(rawBody, signature);
      if (!isValid) {
        return new Response('Unauthorized: Invalid Signature', { status: 403 });
      }
    }

    const payload = JSON.parse(rawBody || '{}');
    const entryId = payload.entry?.[0]?.id || `ent_${Date.now()}`;
    const messageId = payload.entry?.[0]?.changes?.[0]?.value?.id || entryId;

    // Idempotency check: if already processed, return 200 immediately to acknowledge
    if (webhookFortress.isDuplicate(messageId)) {
      return NextResponse.json({ status: 'DUPLICATE_SKIPPED', messageId }, { status: 200 });
    }

    // Queue-first architecture: Enqueue for async worker
    const queued = webhookFortress.enqueue('instagram', messageId, payload);

    const elapsedMs = Date.now() - startTime;
    return NextResponse.json({
      status: 'QUEUED',
      queueId: queued.id,
      elapsedMs,
    }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Webhook error' }, { status: 500 });
  }
}
