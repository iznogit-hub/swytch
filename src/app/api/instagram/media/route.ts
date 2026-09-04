import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken;
  const igUserId = process.env.INSTAGRAM_ACCOUNT_ID || '17841400000000001';

  if (!token) {
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      media: [],
      message: 'No live data – Connect Instagram Professional @st33ngy_n33ga AES-256-GCM v1 ACTIVE',
    });
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v23.0/${igUserId}/media?fields=id,caption,media_type,thumbnail_url,media_url,timestamp,permalink,like_count,comments_count&limit=10&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const latencyMs = Math.round(performance.now() - start);
    const data = await res.json();

    if (!res.ok || !data.data) {
      return NextResponse.json({
        success: true,
        live: false,
        latencyMs,
        media: [],
        error: data.error?.message || 'Meta Graph API returned no media',
        message: 'No live data – Connect Instagram Professional @st33ngy_n33ga AES-256-GCM v1 ACTIVE',
      });
    }

    return NextResponse.json({
      success: true,
      live: data.data.length > 0,
      latencyMs,
      media: data.data,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      media: [],
      error: err.message,
      message: 'No live data – Connect Instagram Professional @st33ngy_n33ga AES-256-GCM v1 ACTIVE',
    });
  }
}
