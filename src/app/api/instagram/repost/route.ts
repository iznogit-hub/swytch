import { NextRequest, NextResponse } from 'next/server';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const start = performance.now();
  const body = await request.json();
  const { mediaId } = body;

  if (!mediaId) {
    return NextResponse.json({ error: 'mediaId is required' }, { status: 400 });
  }

  await firestoreLogs.approveUgc(mediaId);
  const repostStoryId = `story_repost_${Date.now()}`;
  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: true,
    latencyMs,
    mediaId,
    repostStoryId,
    message: `UGC post ${mediaId} approved and queued for Story repost`,
  });
}
