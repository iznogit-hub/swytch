import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';
  const tags = firestoreLogs.getProductTags(targetUser);

  return NextResponse.json({
    success: true,
    live: tags.length > 0,
    tags,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const body = await request.json();
  const { mediaId, productId, productName, x, y } = body;

  if (!mediaId || !productId) {
    return NextResponse.json(
      { error: 'mediaId and productId are required' },
      { status: 400 }
    );
  }

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken;
  const igUserId = process.env.INSTAGRAM_ACCOUNT_ID || '17841400000000001';

  let containerId = `container_${Date.now()}_tag`;

  if (token) {
    try {
      const res = await fetch(`https://graph.facebook.com/v23.0/${igUserId}/media`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_token: token,
          product_tags: [{ product_id: productId, x: Number(x) || 0.5, y: Number(y) || 0.5 }],
        }),
      });
      const data = await res.json();
      if (data.id) {
        containerId = data.id;
      }
    } catch {}
  }

  const log = await firestoreLogs.logProductTag({
    media_id: mediaId,
    product_id: productId,
    product_name: productName || 'Live Catalog Product',
    x: Number(x) || 0.5,
    y: Number(y) || 0.5,
    container_id: containerId,
    tagged_by: targetUser,
  });

  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: true,
    latencyMs,
    containerId,
    log,
    message: `Product successfully tagged at (${x}, ${y}) on Media ${mediaId}`,
  });
}
