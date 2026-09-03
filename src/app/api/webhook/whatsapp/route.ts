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

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-hub-signature-256');

    const isMock = process.env.NODE_ENV === 'test' || !process.env.META_APP_SECRET;
    if (!isMock && signature) {
      const isValid = webhookFortress.verifySignature(rawBody, signature);
      if (!isValid) {
        return new Response('Unauthorized: Invalid Signature', { status: 403 });
      }
    }

    const payload = JSON.parse(rawBody || '{}');
    const messageId = payload.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.id || `wa_${Date.now()}`;

    const startTime = Date.now();
    if (webhookFortress.isDuplicate(messageId)) {
      return NextResponse.json(
        { status: 'SUCCESS', received: 1, enqueued: 0, duplicates: 1, elapsedMs: Date.now() - startTime },
        { status: 200 }
      );
    }

    const queued = webhookFortress.enqueue('whatsapp', messageId, payload);
    return NextResponse.json(
      { status: 'SUCCESS', received: 1, enqueued: 1, duplicates: 0, queueId: queued.id, elapsedMs: Date.now() - startTime },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Webhook error' }, { status: 500 });
  }
}
