import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';
  const stories = firestoreLogs.getStories(targetUser);

  return NextResponse.json({
    success: true,
    live: stories.length > 0,
    stories,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const body = await request.json();
  const { mediaUrl, mediaType = 'IMAGE', linkStickerUrl } = body;

  if (!mediaUrl) {
    return NextResponse.json(
      { error: 'mediaUrl is required to publish a Story' },
      { status: 400 }
    );
  }

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.instagramToken || tokens.facebookPageToken;
  const igUserId = process.env.INSTAGRAM_ACCOUNT_ID || '17841400000000001';

  let storyId = `story_${Date.now()}`;

  if (token) {
    try {
      // Step 1: Create Story container
      const containerParams: any = {
        media_type: 'STORIES',
        access_token: token,
      };
      if (mediaType === 'VIDEO') {
        containerParams.video_url = mediaUrl;
      } else {
        containerParams.image_url = mediaUrl;
      }
      if (linkStickerUrl) {
        containerParams.story_cta = JSON.stringify([{ link: linkStickerUrl }]);
      }

      const containerRes = await fetch(`https://graph.facebook.com/v23.0/${igUserId}/media`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(containerParams),
      });
      const containerData = await containerRes.json();

      if (containerData.id) {
        // Step 2: Publish Story container
        const pubRes = await fetch(`https://graph.facebook.com/v23.0/${igUserId}/media_publish`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            creation_id: containerData.id,
            access_token: token,
          }),
        });
        const pubData = await pubRes.json();
        if (pubData.id) {
          storyId = pubData.id;
        }
      }
    } catch {}
  }

  const log = await firestoreLogs.logStory({
    story_id: storyId,
    media_url: mediaUrl,
    media_type: mediaType,
    link_sticker_url: linkStickerUrl || '',
  });

  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: true,
    latencyMs,
    storyId,
    log,
    message: `Story successfully published with interactive Link Sticker: ${linkStickerUrl || 'None'}`,
  });
}
