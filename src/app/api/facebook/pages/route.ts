import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const pageId = searchParams.get('pageId') || searchParams.get('query') || 'shiningtarot';

  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.facebookPageToken || tokens.instagramToken;

  if (!token) {
    const cached = firestoreLogs.getPagePublicMetadataLogs();
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      pages: cached,
      message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
    });
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v23.0/${encodeURIComponent(pageId)}?fields=id,name,fan_count,followers_count,engagement,posts.limit(3){id,message,created_time,likes.summary(true),comments.summary(true),shares}&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.id) {
      const cached = firestoreLogs.getPagePublicMetadataLogs();
      return NextResponse.json({
        success: true,
        live: false,
        latencyMs,
        pages: cached,
        message: data.error?.message || 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const fanCount = Number(data.fan_count || data.followers_count || 0);
    const topPost = data.posts?.data?.[0];
    const likes = topPost?.likes?.summary?.total_count || 0;
    const comments = topPost?.comments?.summary?.total_count || 0;
    const shares = topPost?.shares?.count || 0;
    const engagementRate = fanCount > 0 ? `${(((likes + comments + shares) / fanCount) * 100).toFixed(1)}%` : '0.0%';

    const logged = await firestoreLogs.logPagePublicMetadata({
      page_id: data.id,
      page_name: data.name || pageId,
      fan_count: fanCount,
      followers_count: data.followers_count,
      engagement_rate: engagementRate,
      top_post_message: topPost?.message || 'Daily Live Tarot & Vedic Guidance',
      top_post_likes: likes,
      top_post_comments: comments,
      isLive: true,
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      page: logged,
      pages: firestoreLogs.getPagePublicMetadataLogs(),
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      error: err.message,
      message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
    });
  }
}
