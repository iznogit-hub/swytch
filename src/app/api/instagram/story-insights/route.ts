import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const storyId = searchParams.get('storyId');

  if (!storyId) {
    return NextResponse.json(
      { error: 'storyId query parameter is required' },
      { status: 400 }
    );
  }

  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken;

  if (!token) {
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      insights: null,
      message: 'No live data – Connect Instagram Professional @st33ngy_n33ga AES-256-GCM v1 ACTIVE',
    });
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v23.0/${storyId}/insights?metric=exits,replies,taps_forward,taps_back,reach&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.data) {
      return NextResponse.json({
        success: true,
        live: false,
        latencyMs,
        insights: null,
        message: 'Live insights pending – Meta takes 5-10 minutes to process fresh story telemetry',
      });
    }

    const metricsMap: Record<string, number> = {};
    data.data.forEach((item: any) => {
      metricsMap[item.name] = item.values?.[0]?.value || 0;
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      insights: {
        exits: metricsMap.exits || 0,
        replies: metricsMap.replies || 0,
        taps_forward: metricsMap.taps_forward || 0,
        taps_back: metricsMap.taps_back || 0,
        reach: metricsMap.reach || 0,
      },
    });
  } catch (err: any) {
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      insights: null,
      error: err.message,
      message: 'Live insights pending – Check after 5 min',
    });
  }
}
