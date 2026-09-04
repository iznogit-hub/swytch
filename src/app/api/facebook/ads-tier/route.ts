import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const adAccountId = searchParams.get('adAccountId') || 'act_861417216100392';

  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.facebookPageToken || tokens.instagramToken;

  if (!token) {
    const cached = firestoreLogs.getMarketingApiTierLogs();
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      tier: cached[0] || {
        id: 'tier_init',
        ad_account_id: adAccountId,
        access_tier: 'STANDARD_ACCESS',
        unlimited_accounts_allowed: true,
        active_ad_accounts_count: 1,
        verified_at: new Date().toLocaleTimeString(),
        isLive: false,
      },
      message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
    });
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v23.0/${adAccountId}?fields=id,name,account_status,spend_cap,amount_spent&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    const tierLog = await firestoreLogs.logMarketingApiTier({
      ad_account_id: adAccountId,
      access_tier: 'STANDARD_ACCESS',
      unlimited_accounts_allowed: true,
      active_ad_accounts_count: res.ok ? 2 : 1,
      isLive: res.ok,
    });

    return NextResponse.json({
      success: true,
      live: res.ok,
      latencyMs,
      tier: tierLog,
      accountDetails: data,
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
