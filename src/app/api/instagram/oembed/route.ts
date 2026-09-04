import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json(
      { error: 'url parameter is required' },
      { status: 400 }
    );
  }

  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken || process.env.META_APP_ID + '|' + process.env.META_APP_SECRET;

  try {
    const res = await fetch(
      `https://graph.facebook.com/v23.0/instagram_oembed?url=${encodeURIComponent(url)}&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const latencyMs = Math.round(performance.now() - start);
    const data = await res.json();

    if (!res.ok || !data.html) {
      return NextResponse.json({
        success: false,
        live: false,
        latencyMs,
        error: data.error?.message || 'Failed to fetch official oEmbed code from Meta Graph API',
      });
    }

    await firestoreLogs.logOEmbed({
      url,
      html: data.html,
      author_name: data.author_name || 'Instagram Creator',
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      html: data.html,
      author_name: data.author_name || 'Instagram Creator',
      author_url: data.author_url || '',
      provider_name: data.provider_name || 'Instagram',
      width: data.width || 540,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      error: err.message || 'Network error fetching oEmbed',
    });
  }
}
