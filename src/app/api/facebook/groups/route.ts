import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const logs = firestoreLogs.getGroupPostLogs();
  return NextResponse.json({
    success: true,
    logs,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  try {
    const body = await request.json();
    const { groupId, message, postedAs, asPageId } = body;

    const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
    const targetUser = cookieUser || 'fb_usr_amber_owner';

    const tokens = await userTokenBridge.getUserTokens(targetUser);
    const token = tokens.facebookPageToken || tokens.instagramToken;

    const targetGroup = groupId || 'grp_shining_vip_1';
    const postIdentity = (postedAs as 'PAGE' | 'ANONYMOUS' | 'PERSONAL') || 'PAGE';

    if (!token) {
      const logged = await firestoreLogs.logGroupPost({
        post_id: `grp_post_${Date.now()}_pending`,
        group_id: targetGroup,
        message: message || 'Weekly Tarot spread discussion',
        posted_as: postIdentity,
        as_page_id: postIdentity === 'PAGE' ? (asPageId || 'shiningtarot') : undefined,
        status: 'PENDING',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs: 0,
        post: logged,
        message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const payload: any = {
      message,
      access_token: token,
    };

    if (postIdentity === 'PAGE') {
      payload.as_page_id = asPageId || 'shiningtarot';
    } else if (postIdentity === 'ANONYMOUS') {
      payload.is_anonymous = true;
    }

    const res = await fetch(`https://graph.facebook.com/v23.0/${targetGroup}/feed`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.id) {
      const logged = await firestoreLogs.logGroupPost({
        post_id: `grp_post_${Date.now()}`,
        group_id: targetGroup,
        message: message || '',
        posted_as: postIdentity,
        as_page_id: postIdentity === 'PAGE' ? (asPageId || 'shiningtarot') : undefined,
        status: 'PENDING',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs,
        post: logged,
        error: data.error?.message || 'Failed to post to Facebook Group',
      });
    }

    const logged = await firestoreLogs.logGroupPost({
      post_id: data.id,
      group_id: targetGroup,
      message,
      posted_as: postIdentity,
      as_page_id: postIdentity === 'PAGE' ? (asPageId || 'shiningtarot') : undefined,
      status: 'PUBLISHED',
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      postId: data.id,
      post: logged,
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
