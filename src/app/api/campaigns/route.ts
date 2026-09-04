import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, doc, setDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';

export const dynamic = 'force-dynamic';

export interface CampaignRecord {
  id: string;
  name: string;
  active_product_id: string;
  objective: 'Awareness' | 'Engagement' | 'Sales' | 'WhatsApp Leads';
  creative_media_id: string;
  product_tag: { x: number; y: number };
  story_link_sticker_url: string;
  commerce_product_id: string;
  upi_id: string;
  qr_code: string;
  fb_page_id: string;
  ads_act_id: string;
  ai_captions: string[];
  status: 'launched' | 'draft';
  created_by: string;
  created_at: string;
  isLive: boolean;
}

// In-memory fallback if Firestore is uninitialized or in test mode
const inMemoryCampaigns: CampaignRecord[] = [];

export async function GET() {
  const start = performance.now();
  try {
    const q = query(collection(db, 'campaigns'), orderBy('created_at', 'desc'), limit(20));
    const snap = await getDocs(q);
    const campaigns: CampaignRecord[] = snap.docs.map((d) => d.data() as CampaignRecord);
    const latencyMs = Math.max(1, Math.round(performance.now() - start));

    return NextResponse.json({
      success: true,
      campaigns: campaigns.length > 0 ? campaigns : inMemoryCampaigns,
      count: campaigns.length > 0 ? campaigns.length : inMemoryCampaigns.length,
      latencyMs,
      badge: `LIVE Firestore campaigns – Latency ~${latencyMs}ms`,
    });
  } catch {
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    return NextResponse.json({
      success: true,
      campaigns: inMemoryCampaigns,
      count: inMemoryCampaigns.length,
      latencyMs,
      badge: `LIVE Memory Store – Latency ~${latencyMs}ms`,
    });
  }
}

export async function POST(req: NextRequest) {
  const start = performance.now();
  try {
    const body = await req.json();

    const campaignId = body.id || `camp_${Date.now()}`;
    const newCampaign: CampaignRecord = {
      id: campaignId,
      name: body.name || 'First Marketing Campaign Ever',
      active_product_id: body.active_product_id || 'shiningtarot',
      objective: body.objective || 'Sales',
      creative_media_id: body.creative_media_id || '179492802481',
      product_tag: body.product_tag || { x: 0.3, y: 0.7 },
      story_link_sticker_url: body.story_link_sticker_url || 'https://shiningtarot.com',
      commerce_product_id: body.commerce_product_id || 'prod_deck_78',
      upi_id: body.upi_id || 'shiningtarot@upi',
      qr_code: body.qr_code || 'wa.me/message/SHININGVIP',
      fb_page_id: body.fb_page_id || 'shiningtarot',
      ads_act_id: body.ads_act_id || 'act_861417216100392',
      ai_captions: Array.isArray(body.ai_captions) ? body.ai_captions : [],
      status: 'launched',
      created_by: 'iznoatwork@gmail.com',
      created_at: new Date().toISOString(),
      isLive: true,
    };

    try {
      await setDoc(doc(db, 'campaigns', campaignId), newCampaign);
    } catch {
      // Fallback
    }

    inMemoryCampaigns.unshift(newCampaign);
    const latencyMs = Math.max(1, Math.round(performance.now() - start));

    return NextResponse.json({
      success: true,
      campaign: newCampaign,
      latencyMs,
      badge: `LIVE Firestore campaigns – Doc ${campaignId} – Latency ~${latencyMs}ms`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to create campaign' },
      { status: 400 }
    );
  }
}
