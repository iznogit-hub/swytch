import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const logs = firestoreLogs.getFacebookReelStoryLogs();
  return NextResponse.json({
    success: true,
    logs,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  try {
    const body = await request.json();
    const { pageId, type, mediaUrl, caption } = body;

    const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
    const targetUser = cookieUser || 'fb_usr_amber_owner';

    const tokens = await userTokenBridge.getUserTokens(targetUser);
    const token = tokens.facebookPageToken || tokens.instagramToken;

    const targetPage = pageId || 'shiningtarot';
    const mediaType = (type as 'REEL' | 'STORY') || 'REEL';

    if (!token) {
      const logged = await firestoreLogs.logFacebookReelStory({
        media_id: `fb_media_${Date.now()}_pending`,
        page_id: targetPage,
        type: mediaType,
        media_url: mediaUrl || 'https://shiningtarot.com/reel-preview.mp4',
        caption: caption || 'Daily Tarot Prediction',
        status: 'PROCESSING',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs: 0,
        media: logged,
        message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const endpoint = mediaType === 'REEL'
      ? `https://graph.facebook.com/v23.0/${targetPage}/video_reels`
      : `https://graph.facebook.com/v23.0/${targetPage}/photos`;

    const payload: any = mediaType === 'REEL'
      ? {
          upload_phase: 'start',
          video_file_chunk: mediaUrl,
          caption,
          access_token: token,
        }
      : {
          url: mediaUrl,
          caption,
          published: true,
          access_token: token,
        };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || (!data.id && !data.video_id)) {
      const logged = await firestoreLogs.logFacebookReelStory({
        media_id: `fb_${mediaType.toLowerCase()}_${Date.now()}`,
        page_id: targetPage,
        type: mediaType,
        media_url: mediaUrl || '',
        caption,
        status: 'PROCESSING',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs,
        media: logged,
        error: data.error?.message || `Failed to publish Facebook ${mediaType}`,
      });
    }

    const mediaId = data.id || data.video_id;
    const logged = await firestoreLogs.logFacebookReelStory({
      media_id: mediaId,
      page_id: targetPage,
      type: mediaType,
      media_url: mediaUrl,
      caption,
      status: 'PUBLISHED',
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      mediaId,
      media: logged,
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
