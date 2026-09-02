import { NextRequest, NextResponse } from 'next/server';
import { metaGraph } from '@/lib/meta-graph';

export const dynamic = 'force-dynamic';

/**
 * Nightly AI Suggestions Cron
 * Runs every night to analyze competitor business_discovery & trending hashtags
 * Generates pre-filled captions and hashtag stacks for tomorrow's morning Command Center intent bar.
 */
export async function GET(request: NextRequest) {
  try {
    console.log('[Nightly Suggestions Cron] Running competitor discovery & hashtag trend analysis...');

    // 1. Business Discovery on top competitor
    const competitor = await metaGraph.getBusinessDiscovery('techgrowth_hq');

    // 2. Hashtag Search on trending topics
    const hashtags = await metaGraph.searchHashtags('creatorgrowth');

    // 3. Generate optimal caption
    const tagString = hashtags.map((h) => `#${h.name}`).join(' ');
    const suggestedCaption = `The 850k Distribution Stack is live ⚡️\n\nOne intent -> Published to Amber & @naina_850k + 3 Facebook Pages instantly.\n\nComment "LINK" below to get VIP access before this week's cohort closes.\n\n${tagString}`;

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      competitorAnalyzed: competitor.username,
      hashtagsCount: hashtags.length,
      suggestedCaption,
      readyForMorningIntent: true,
    });
  } catch (error: any) {
    console.error('[Nightly Suggestions Cron] Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
