import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const logs = firestoreLogs.getHumanAgentLogs();
  return NextResponse.json({
    success: true,
    logs,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  try {
    const body = await request.json();
    const { pageId, recipientId, message } = body;

    const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
    const targetUser = cookieUser || 'fb_usr_amber_owner';

    const tokens = await userTokenBridge.getUserTokens(targetUser);
    const token = tokens.facebookPageToken || tokens.instagramToken;

    const targetPage = pageId || 'shiningtarot';
    const targetRecipient = recipientId || 'user_fb_99';
    const textMsg = message || 'Human support agent is reviewing your consultation.';

    // 7-day window extension
    const extendedUntil = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    if (!token) {
      const logged = await firestoreLogs.logHumanAgentMessage({
        recipient_id: targetRecipient,
        page_id: targetPage,
        message: textMsg,
        tag: 'HUMAN_AGENT',
        message_id: `mid_pending_${Date.now()}`,
        window_extended_until: extendedUntil,
        isLive: false,
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs: 0,
        log: logged,
        message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const res = await fetch(`https://graph.facebook.com/v23.0/${targetPage}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipient: { id: targetRecipient },
        messaging_type: 'MESSAGE_TAG',
        tag: 'HUMAN_AGENT',
        message: { text: textMsg },
        access_token: token,
      }),
    });

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.message_id) {
      const logged = await firestoreLogs.logHumanAgentMessage({
        recipient_id: targetRecipient,
        page_id: targetPage,
        message: textMsg,
        tag: 'HUMAN_AGENT',
        message_id: `mid_sim_${Date.now()}`,
        window_extended_until: extendedUntil,
        isLive: false,
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs,
        log: logged,
        error: data.error?.message || 'Human agent tag dispatch rejected by Graph API',
      });
    }

    const logged = await firestoreLogs.logHumanAgentMessage({
      recipient_id: targetRecipient,
      page_id: targetPage,
      message: textMsg,
      tag: 'HUMAN_AGENT',
      message_id: data.message_id,
      window_extended_until: extendedUntil,
      isLive: true,
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      messageId: data.message_id,
      log: logged,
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
