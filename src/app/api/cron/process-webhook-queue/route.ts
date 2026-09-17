import { NextRequest, NextResponse } from 'next/server';
import { webhookFortress, WEBHOOK_QUEUE } from '@/lib/webhook-fortress';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const queuedItems = WEBHOOK_QUEUE.filter(item => item.status === 'QUEUED');
    let processedCount = 0;
    let autoSubscribedCount = 0;

    const messagesToProcess = queuedItems
      .filter(item => item.platform === 'facebook' || item.platform === 'instagram')
      .map(item => {
        // Extract text from Meta webhook payload
        const text = item.payload?.entry?.[0]?.messaging?.[0]?.message?.text || '';
        return { item, text };
      })
      .filter(m => m.text.length > 0);

    if (messagesToProcess.length > 0) {
      // 1. Send text to Groq Intent Engine
      const originUrl = req.nextUrl.origin;
      const intentRes = await fetch(`${originUrl}/api/intelligence/intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messagesToProcess.map(m => m.text) }),
      });

      if (intentRes.ok) {
        const intentData = await intentRes.json();
        const results = intentData.results || [];

        // 2. Process Results
        for (let i = 0; i < results.length; i++) {
          const result = results[i];
          const queuedMessage = messagesToProcess[i].item;

          if (result.intent === 'ARC_REQUEST' && result.extractedEmail) {
            // Auto-subscribe to MailerLite ARC Funnel
            const mlRes = await fetch(`${originUrl}/api/bookclicker/funnel-bridge`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                email: result.extractedEmail,
                bookTitle: 'Automated ARC Request (Social Media)'
              }),
            });
            if (mlRes.ok) autoSubscribedCount++;
          }
        }
      }
    }

    // Process through fortress to mark items as processed in the system
    const result = webhookFortress.processQueue();

    return NextResponse.json({
      success: true,
      processedQueueCount: result.processed,
      autoSubscribedCount,
      stats: webhookFortress.getStats(),
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error('[Process Webhook Queue Error]', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
