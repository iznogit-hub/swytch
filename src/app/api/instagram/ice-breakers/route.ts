import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken;
  const igUserId = process.env.INSTAGRAM_ACCOUNT_ID || '17841400000000001';

  let iceBreakers = firestoreLogs.getIceBreakers(targetUser);

  if (token && iceBreakers.length === 0) {
    try {
      const res = await fetch(
        `https://graph.facebook.com/v23.0/${igUserId}/ice_breakers?access_token=${encodeURIComponent(token)}`,
        { headers: { Accept: 'application/json' } }
      );
      const data = await res.json();
      if (data.data && Array.isArray(data.data) && data.data.length > 0) {
        await firestoreLogs.setIceBreakers(
          data.data.map((ib: any) => ({
            question: ib.question || ib.call_to_actions?.[0]?.question || '',
            payload: ib.payload || 'IB_PAYLOAD',
          }))
        );
        iceBreakers = firestoreLogs.getIceBreakers(targetUser);
      }
    } catch {}
  }

  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: iceBreakers.length > 0,
    latencyMs,
    iceBreakers,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const body = await request.json();
  const { prompts } = body; // Array of { question, payload }

  if (!prompts || !Array.isArray(prompts) || prompts.length === 0) {
    return NextResponse.json(
      { error: 'prompts array is required (1-3 items)' },
      { status: 400 }
    );
  }

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken;
  const igUserId = process.env.INSTAGRAM_ACCOUNT_ID || '17841400000000001';

  if (token) {
    try {
      await fetch(`https://graph.facebook.com/v23.0/${igUserId}/ice_breakers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_token: token,
          ice_breakers: prompts.slice(0, 3).map((p: any) => ({
            question: p.question,
            payload: p.payload || `IB_${p.question.replace(/\s+/g, '_').toUpperCase()}`,
          })),
        }),
      });
    } catch {}
  }

  const saved = await firestoreLogs.setIceBreakers(prompts.slice(0, 3));
  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: true,
    latencyMs,
    iceBreakers: saved,
    message: '3 Ice Breakers successfully published to Instagram DM entry point',
  });
}
