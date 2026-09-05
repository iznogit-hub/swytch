import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limit';
import { firestoreLogs } from '@/lib/firestore-logs';
import { waCommerce } from '@/lib/whatsapp/commerce';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const secret = request.headers.get('x-bridge-secret');
    if (secret !== process.env.SHINING_TAROT_BRIDGE_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    await checkRateLimit(ip, 'core');

    const body = await request.json();
    const { event, data, timestamp, idempotencyKey } = body;

    if (!event || !idempotencyKey) {
      return NextResponse.json({ ok: true, error: 'Missing required fields' });
    }

    // Check Idempotency via dispatch_history.json
    const historyPath = path.join(process.cwd(), 'data', 'dispatch_history.json');
    let history: any[] = [];
    if (fs.existsSync(historyPath)) {
      try {
        history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
      } catch (e) {
        history = [];
      }
    }

    if (history.some((h) => h.idempotencyKey === idempotencyKey)) {
      return NextResponse.json({ ok: true, duplicate: true });
    }

    // Process Event
    try {
      switch (event) {
        case 'daily_card_generated': {
          const { cardName, cardImageUrl, nakshatra, tithi, panchangText, date } = data;
          const storiesUrl = process.env.NEXT_PUBLIC_APP_URL 
            ? `${process.env.NEXT_PUBLIC_APP_URL}/api/instagram/stories` 
            : 'http://localhost:3001/api/instagram/stories';
            
          await fetch(storiesUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cardImageUrl, panchangText, linkSticker: 'https://shiningtarot.com/home' })
          }).catch(() => {});

          if (data.hasProduct) {
            const productTagsUrl = process.env.NEXT_PUBLIC_APP_URL
              ? `${process.env.NEXT_PUBLIC_APP_URL}/api/instagram/product-tags`
              : 'http://localhost:3001/api/instagram/product-tags';
              
            await fetch(productTagsUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ productId: data.productId, x: 0.5, y: 0.5 })
            }).catch(() => {});
          }
          break;
        }
        case 'payment_verified': {
          const { uid, email, pack, utr, amount } = data;
          await waCommerce.fulfillOrder({
            product: {
              id: `pack_${pack}`,
              product_retailer_id: `SKU-${pack}`,
              name: `Shining Tarot Pack ${pack}`,
              description: `Tarot PDF Dossier for ${email}`,
              price_inr: amount || parseInt(pack, 10),
              currency: 'INR',
              category: 'DIGITAL_PDF',
              image_url: 'https://shiningtarot.com/assets/pdf-icon.png',
              available: true,
            },
            customerPhone: process.env.NEXT_PUBLIC_OWNER_WHATSAPP || '+919368812047',
            customerName: uid || email,
          }).catch(() => {});
          break;
        }
        case 'reading_created': {
          const oEmbedUrl = process.env.NEXT_PUBLIC_APP_URL
            ? `${process.env.NEXT_PUBLIC_APP_URL}/api/instagram/oembed`
            : 'http://localhost:3001/api/instagram/oembed';
            
          await fetch(oEmbedUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: `https://shiningtarot.com/reading/${data.readingId}` })
          }).catch(() => {});
          break;
        }
      }
    } catch (e) {
      // Catch all internally
    }

    // Log to firestore
    try {
      if (typeof firestoreLogs.logQuickAction === 'function') {
        await firestoreLogs.logQuickAction({
          type: `BRIDGE_${event.toUpperCase()}` as any,
          content: `Bridge Event: ${event}`,
          recipient_phone: 'BRIDGE',
          status: 'PROCESSED' as any,
          meta_id: idempotencyKey,
          owner_id: 'shining_tarot_bridge'
        });
      }
    } catch (e) {
      // Ignore
    }

    // Log to dispatch_history.json
    history.push({ event, timestamp, idempotencyKey, processedAt: new Date().toISOString() });
    if (!fs.existsSync(path.dirname(historyPath))) {
      fs.mkdirSync(path.dirname(historyPath), { recursive: true });
    }
    fs.writeFileSync(historyPath, JSON.stringify(history, null, 2));

    return NextResponse.json({ ok: true, event, processed: true });
  } catch (error) {
    // Catch all errors internally to avoid retry storm
    return NextResponse.json({ ok: true, event: 'unknown', processed: true });
  }
}
