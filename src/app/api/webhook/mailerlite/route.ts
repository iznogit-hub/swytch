import { NextRequest, NextResponse } from 'next/server';
import { webhookFortress } from '@/lib/webhook-fortress';
import { MailerLiteEventRouter } from '@/lib/mailerlite-event-router';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-mailerlite-signature') || request.headers.get('signature');

    // 1. Verify Signature
    const isValid = webhookFortress.verifyMailerLiteSignature(rawBody, signature);
    if (!isValid) {
      console.warn('[MailerLite Webhook] Invalid signature detected. Request blocked.');
      await webhookFortress.logWebhookAudit('mailerlite_unauthorized', false);
      return NextResponse.json({ status: 'Forbidden', message: 'Invalid signature' }, { status: 401 });
    }

    // 2. Parse Payload
    const payload = JSON.parse(rawBody);
    
    // Log the incoming MailerLite webhook payload for debugging
    console.log('[MailerLite Webhook Received]: Validated successfully.');

    // 3. Extract Message ID for Idempotency
    // MailerLite payloads usually have an array of events, we can use the ID of the first event as a messageId proxy
    const firstEventId = Array.isArray(payload.events) ? payload.events[0]?.id : payload.id;
    const messageId = firstEventId ? `ml_wh_${firstEventId}` : `ml_wh_${Date.now()}_${Math.random()}`;

    // 4. Enqueue in Fortress
    webhookFortress.enqueue('mailerlite', messageId, payload);
    
    // 5. Check Idempotency (prevent double processing)
    if (webhookFortress.isDuplicate(messageId)) {
      console.log(`[MailerLite Webhook] Duplicate event ignored: ${messageId}`);
      return NextResponse.json({ status: 'DUPLICATE_IGNORED' }, { status: 200 });
    }

    // 6. Route Event
    await MailerLiteEventRouter.routeEvent(payload);

    await webhookFortress.logWebhookAudit('mailerlite_processed', true, { messageId });

    return NextResponse.json({ status: 'SUCCESS' }, { status: 200 });
  } catch (error) {
    console.error('[MailerLite Webhook Error]:', error);
    // Return 200 even on error so MailerLite doesn't keep retrying if it's an unparseable payload,
    // or return 400 depending on the design. Standard is often 200 for webhooks if we received it.
    return NextResponse.json({ status: 'ERROR', message: 'Failed to process webhook' }, { status: 200 });
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json({ status: 'MailerLite Webhook Endpoint Active' }, { status: 200 });
}
