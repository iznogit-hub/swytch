import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const logs = firestoreLogs.getPageMentionLogs();
  return NextResponse.json({
    success: true,
    logs,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  try {
    const body = await request.json();
    const { pageId, mentionedPageId, message } = body;

    const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
    const targetUser = cookieUser || 'fb_usr_amber_owner';

    const tokens = await userTokenBridge.getUserTokens(targetUser);
    const token = tokens.facebookPageToken || tokens.instagramToken;

    const targetPage = pageId || 'shiningtarot';
    const tag = `@[${mentionedPageId || '109283746'}]`;
    const formattedMessage = message ? `${message} ${tag}` : `Thrilled to announce our partnership with ${tag}!`;

    if (!token) {
      const logged = await firestoreLogs.logPageMention({
        post_id: `post_${Date.now()}_pending`,
        mentioning_page_id: targetPage,
        mentioned_page_id: mentionedPageId || '109283746',
        message: message || 'Partnership post',
        formatted_message: formattedMessage,
        status: 'FAILED',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs: 0,
        mention: logged,
        message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const res = await fetch(`https://graph.facebook.com/v23.0/${targetPage}/feed`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: formattedMessage,
        access_token: token,
      }),
    });

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.id) {
      const logged = await firestoreLogs.logPageMention({
        post_id: `post_${Date.now()}`,
        mentioning_page_id: targetPage,
        mentioned_page_id: mentionedPageId || '109283746',
        message: message || '',
        formatted_message: formattedMessage,
        status: 'FAILED',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs,
        mention: logged,
        error: data.error?.message || 'Failed to publish post with mention tag',
      });
    }

    const logged = await firestoreLogs.logPageMention({
      post_id: data.id,
      mentioning_page_id: targetPage,
      mentioned_page_id: mentionedPageId || '109283746',
      message: message || '',
      formatted_message: formattedMessage,
      status: 'PUBLISHED',
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      postId: data.id,
      mention: logged,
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
