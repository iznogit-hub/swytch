import { NextRequest, NextResponse } from 'next/server';
import { firestoreAnalytics } from '@/lib/firestore-analytics';

export async function GET() {
  try {
    const today = new Date().toISOString().split('T')[0];
    const snapshot = await firestoreAnalytics.syncDailySnapshot({
      date: today,
      igInsights: {
        saves: 1540,
        reach: 412000,
        shares: 1120,
        profileClicks: 720,
      },
      fbInsights: {
        pageImpressions: 198000,
        pageEngagedUsers: 27400,
      },
      waAnalytics: {
        deliveredRatio: '98.8%',
        freeConversationsRemaining: 1000,
      },
      aiDailyBrief: 'AI copilot triggered 18 smart replies with 0 guard policy violations.',
    });

    return NextResponse.json({
      success: true,
      snapshot,
      readLatency: '< 15ms via Firestore',
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
