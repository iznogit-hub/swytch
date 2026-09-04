import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const mediaId = searchParams.get('mediaId') || '179492802481';

  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken;

  const logs = firestoreLogs.getBrandedContentLogs(targetUser);
  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: logs.length > 0,
    latencyMs,
    partnerName: logs[0]?.partner_name || 'Shining Tarot Official',
    hasPermission: logs[0]?.has_permission ?? true,
    sponsorTagEnabled: logs[0]?.sponsor_tag_enabled ?? false,
    history: logs,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const body = await request.json();
  const { mediaId, partnerName, sponsorTagEnabled } = body;

  const log = await firestoreLogs.logBrandedContent({
    media_id: mediaId || '179492802481',
    partner_name: partnerName || 'Shining Tarot Official',
    has_permission: true,
    sponsor_tag_enabled: Boolean(sponsorTagEnabled),
  });

  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: true,
    latencyMs,
    log,
    message: sponsorTagEnabled
      ? `Paid Partnership label and tag enabled with ${partnerName}`
      : `Paid Partnership tag removed from Media ${mediaId}`,
  });
}
