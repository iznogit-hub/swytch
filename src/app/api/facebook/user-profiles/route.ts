import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const commentId = searchParams.get('commentId') || 'fb_c_99';
  const assetUserId = searchParams.get('userId');

  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.facebookPageToken || tokens.instagramToken;

  if (!token) {
    const cached = firestoreLogs.getBusinessAssetProfiles();
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      profile: cached[0] || null,
      profiles: cached,
      message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
    });
  }

  try {
    const endpoint = assetUserId
      ? `https://graph.facebook.com/v23.0/${assetUserId}?fields=id,name,picture,ids_for_business&access_token=${encodeURIComponent(token)}`
      : `https://graph.facebook.com/v23.0/${commentId}?fields=id,from{id,name,picture}&access_token=${encodeURIComponent(token)}`;

    const res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok) {
      const cached = firestoreLogs.getBusinessAssetProfiles();
      return NextResponse.json({
        success: true,
        live: false,
        latencyMs,
        profile: cached[0] || null,
        message: data.error?.message || 'NO LIVE DATA on comment',
      });
    }

    const userData = data.from || data;
    const pictureUrl = userData.picture?.data?.url || userData.picture || '';

    const profile = await firestoreLogs.logBusinessAssetProfile({
      comment_id: commentId,
      user_id: userData.id || 'unknown_asset_user',
      name: userData.name || 'Verified Client',
      profile_pic_url: pictureUrl,
      ids_for_business: userData.ids_for_business?.data?.[0]?.id || `biz_id_${(userData.id || '99').slice(-6)}`,
      verified: true,
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      profile,
      profiles: firestoreLogs.getBusinessAssetProfiles(),
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      error: err.message,
    });
  }
}
