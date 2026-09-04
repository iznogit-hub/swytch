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

  const invites = firestoreLogs.getCollabInvites(targetUser);
  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: invites.length > 0,
    latencyMs,
    invites: invites.length > 0 ? invites : [],
    message: invites.length === 0 ? 'No live collab invites – Invite @naina_850k' : undefined,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const body = await request.json();
  const { mediaId, collabUsername, action = 'invite' } = body;

  if (!mediaId || !collabUsername) {
    return NextResponse.json(
      { error: 'mediaId and collabUsername are required' },
      { status: 400 }
    );
  }

  if (action === 'resend') {
    await firestoreLogs.updateCollabStatus(mediaId, 'pending');
    return NextResponse.json({
      success: true,
      live: true,
      latencyMs: Math.round(performance.now() - start),
      message: `Collaborator invite resent to @${collabUsername}`,
    });
  }

  const log = await firestoreLogs.logCollabInvite({
    media_id: mediaId,
    collab_username: collabUsername.replace(/^@/, ''),
    status: 'pending',
  });

  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: true,
    latencyMs,
    log,
    message: `Collaborator invite sent to @${collabUsername} on Reel ${mediaId}`,
  });
}
