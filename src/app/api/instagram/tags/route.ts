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

  if (!token) {
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      tags: [],
      message: 'No live UGC – Ask customers to tag @st33ngy_n33ga',
    });
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v23.0/${igUserId}/tags?fields=id,caption,media_type,like_count,comments_count,username,media_url,permalink&limit=15&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.data || data.data.length === 0) {
      // Also check if any stored locally in firestoreLogs
      const stored = firestoreLogs.getUgc(targetUser);
      return NextResponse.json({
        success: true,
        live: stored.length > 0,
        latencyMs,
        tags: stored,
        message: stored.length === 0 ? 'No live UGC – Ask customers to tag @st33ngy_n33ga' : undefined,
      });
    }

    // Sync into firestore
    for (const item of data.data) {
      await firestoreLogs.logUgc({
        media_id: item.id,
        username: item.username || 'instagram_user',
        caption: item.caption || '',
        media_url: item.media_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600',
        media_type: item.media_type || 'IMAGE',
        permalink: item.permalink || '',
        like_count: item.like_count || 0,
        comments_count: item.comments_count || 0,
        status: 'pending',
      });
    }

    const updated = firestoreLogs.getUgc(targetUser);

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      tags: updated,
    });
  } catch (err: any) {
    const stored = firestoreLogs.getUgc(targetUser);
    return NextResponse.json({
      success: true,
      live: stored.length > 0,
      latencyMs: Math.round(performance.now() - start),
      tags: stored,
      message: stored.length === 0 ? 'No live UGC – Ask customers to tag @st33ngy_n33ga' : undefined,
    });
  }
}
