import { NextRequest, NextResponse } from 'next/server';
import { MetaGraphClient } from '@/lib/meta-graph';
import { metaAI } from '@/lib/meta-ai';

export const dynamic = 'force-dynamic';

const metaGraph = new MetaGraphClient();

export async function GET(request: NextRequest) {
  const t0 = performance.now();
  try {
    const { searchParams } = new URL(request.url);
    const hashtag = searchParams.get('hashtag') || 'tarotreading';

    // 1. Fetch live top media and trending sounds from Meta Graph API
    const [topMedia, trendingSounds] = await Promise.all([
      metaGraph.getHashtagTopMedia(hashtag),
      metaGraph.getTrendingAudioTracks(),
    ]);

    // 2. Run Llama 3 Hook Deconstruction on each trending post
    const enrichedReels = await Promise.all(
      topMedia.map(async (reel) => {
        const aiAnalysis = await metaAI.deconstructViralTrend({
          caption: reel.caption,
          audioTitle: reel.audioTitle,
          likeCount: reel.likeCount,
          viewsEstimated: reel.viewsEstimated,
          shares: reel.shares,
        });

        return {
          ...reel,
          aiAnalysis,
        };
      })
    );

    const latencyMs = Math.round(performance.now() - t0);

    return NextResponse.json({
      hashtag: `#${hashtag.replace(/^#/, '')}`,
      monitoredHashtags: [
        { tag: '#tarotreading', volume: '1.2M Posts', growth24h: '+14.2%' },
        { tag: '#vedicastrology', volume: '840K Posts', growth24h: '+18.8%' },
        { tag: '#manifestation', volume: '2.4M Posts', growth24h: '+9.5%' },
        { tag: '#shiningtarot', volume: '14.8K Posts', growth24h: '+32.1%' },
      ],
      trendingSounds,
      viralReels: enrichedReels,
      optimalTransitTiming: {
        upcomingEvent: 'Shukla Paksha Ekadashi Transit',
        window: '18:15 - 20:30 IST',
        recommendedFormat: '15-second Card Reveal Reel with 528Hz Solfeggio Audio',
      },
      telemetry: {
        latencyMs,
        timestamp: new Date().toISOString(),
        graphApiNode: 'v23.0/ig_hashtag_search',
        aiModel: 'Llama 3 70B Quantized',
      },
    });
  } catch (error: any) {
    console.error('[Trending API] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch trending content intelligence' },
      { status: 500 }
    );
  }
}
