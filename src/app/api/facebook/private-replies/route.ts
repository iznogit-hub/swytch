import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const logs = firestoreLogs.getFacebookPrivateReplyLogs();
  return NextResponse.json({
    success: true,
    logs,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  try {
    const body = await request.json();
    const commentId = body.commentId || body.value?.id;
    const messageText = body.message || body.value?.message || '';
    const recipientId = body.recipientId || body.value?.from?.id || 'user_fb_99';

    const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
    const targetUser = cookieUser || 'fb_usr_amber_owner';

    const tokens = await userTokenBridge.getUserTokens(targetUser);
    const token = tokens.facebookPageToken || tokens.instagramToken;

    const targetComment = commentId || 'fb_c_99';
    let textMsg = messageText || 'Thank you for reaching out! Here is your exclusive reading link: https://shiningtarot.com/vip';

    const { PrismaClient } = await import('@prisma/client');
    const prisma = new PrismaClient();
    const crypto = await import('crypto');

    // Keyword interception logic
    if (messageText.toUpperCase().includes('READING') || messageText.toUpperCase().includes('BOOK')) {
      const attributionToken = `FB_${crypto.randomUUID()}`;
      const botUsername = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME || 'ShiningTarotBot';
      textMsg = `Hey there! Get your exclusive reading by connecting here: https://t.me/${botUsername}?start=${attributionToken}`;

      // Bridge organic reach to V5 CRM
      await prisma.liveIntentLead.create({
        data: {
          source: 'facebook',
          authorId: recipientId,
          content: messageText,
          postUrl: `comment_${targetComment}`,
          intentScore: 85,
          topic: 'Requested Reading (FB)',
          status: 'UNPROCESSED',
          attributionToken
        }
      });
    }

    if (!token) {
      const logged = await firestoreLogs.logFacebookPrivateReply({
        comment_id: targetComment,
        recipient_id: recipientId,
        message: textMsg,
        message_id: `fb_mid_${Date.now()}_pending`,
        status: 'FAILED',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs: 0,
        reply: logged,
        message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const res = await fetch(`https://graph.facebook.com/v23.0/${targetComment}/private_replies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: textMsg,
        access_token: token,
      }),
    });

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.id) {
      const logged = await firestoreLogs.logFacebookPrivateReply({
        comment_id: targetComment,
        recipient_id: recipientId,
        message: textMsg,
        message_id: `fb_mid_${Date.now()}`,
        status: 'FAILED',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs,
        reply: logged,
        error: data.error?.message || 'Failed to dispatch Facebook private reply',
      });
    }

    const logged = await firestoreLogs.logFacebookPrivateReply({
      comment_id: targetComment,
      recipient_id: recipientId,
      message: textMsg,
      message_id: data.id,
      status: 'DELIVERED',
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      messageId: data.id,
      reply: logged,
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
