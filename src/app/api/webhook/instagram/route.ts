import { NextRequest, NextResponse } from 'next/server';
import { webhookFortress } from '@/lib/webhook-fortress';

export const dynamic = 'force-dynamic';

function getVerifyToken(): string {
  const token = process.env.META_VERIFY_TOKEN;
  if (process.env.NODE_ENV === 'production' && !token) {
    throw new Error('CRITICAL: META_VERIFY_TOKEN environment variable is missing in production.');
  }
  return token || 'swytch_meta_verify_token_dev_861417216100392';
}

/**
 * GET: Webhook Verification Handshake
 * Returns hub.challenge as plain text (Content-Type: text/plain) in <200ms
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');
  const verifyToken = getVerifyToken();

  if (mode === 'subscribe' && token === verifyToken && challenge) {
    return new Response(challenge, {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    });
  }

  return new Response('Forbidden', { status: 403, headers: { 'Content-Type': 'text/plain' } });
}

export interface ExtractedWebhookEvent {
  messageId: string;
  type: 'messaging' | 'change';
  data: any;
}

/**
 * Traverses batched Meta entry payloads across messaging and changes.
 * Never defaults to entry.id (the Instagram Page ID) to avoid dropping incoming DMs.
 */
export function extractInstagramEvents(payload: any): ExtractedWebhookEvent[] {
  const events: ExtractedWebhookEvent[] = [];
  const entries = Array.isArray(payload?.entry) ? payload.entry : [];

  for (const entry of entries) {
    // 1. Traverse messaging events (DMs, deliveries, read receipts)
    if (Array.isArray(entry.messaging) && entry.messaging.length > 0) {
      for (const msg of entry.messaging) {
        const messageId =
          msg.message?.mid ||
          msg.delivery?.mids?.[0] ||
          (msg.read?.watermark ? `read_${msg.sender?.id || 'sender'}_${msg.read.watermark}` : null);

        if (messageId) {
          events.push({
            messageId,
            type: 'messaging',
            data: msg,
          });
        }
      }
    }

    // 2. Traverse changes events (comments, mentions, interactions)
    if (Array.isArray(entry.changes) && entry.changes.length > 0) {
      for (const change of entry.changes) {
        const val = change.value;
        const messageId =
          val?.comment_id ||
          val?.id ||
          (val?.item && val?.created_time ? `${val.item}_${val.created_time}` : null);

        if (messageId) {
          events.push({
            messageId,
            type: 'change',
            data: change,
          });
        }
      }
    }
  }

  return events;
}

/**
 * POST: Webhook Fortress Ingestion
 * 1. Verifies HMAC-SHA256 signature with timingSafeEqual
 * 2. Traverses all batched events without colliding on Page ID
 * 3. Enforces idempotency per message ID
 * 4. Enqueues unique events into WebhookQueue and returns 200 in <200ms
 */
export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-hub-signature-256') || request.headers.get('x-hub-signature');

    // In non-test environments, enforce timing-safe signature verification
    const isTest = process.env.NODE_ENV === 'test';
    if (!isTest) {
      if (!signature || !webhookFortress.verifySignature(rawBody, signature)) {
        return new Response('Unauthorized: Invalid Signature', { status: 403 });
      }
    }

    const payload = JSON.parse(rawBody || '{}');
    const events = extractInstagramEvents(payload);

    let enqueuedCount = 0;
    let duplicateCount = 0;

    // DEVELOPER MODE STABILIZATION GUARD:
    // In Developer Mode / Unverified status, outbound direct messages to external
    // non-tester users are blocked by Meta with OAuth (#200) permissions errors.
    // Webhook Fortress strictly ingests events into the local queue for auditing
    // and telemetry, avoiding any premature outbound Graph API direct messaging calls.
    for (const event of events) {
      if (webhookFortress.isDuplicate(event.messageId)) {
        duplicateCount++;
      } else {
        webhookFortress.enqueue('instagram', event.messageId, event.data);
        enqueuedCount++;
      }
    }

    const elapsedMs = Date.now() - startTime;
    return NextResponse.json(
      {
        status: 'SUCCESS',
        received: events.length,
        enqueued: enqueuedCount,
        duplicates: duplicateCount,
        elapsedMs,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Webhook error' }, { status: 500 });
  }
}
