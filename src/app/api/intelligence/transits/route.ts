import { NextRequest, NextResponse } from 'next/server';
import { computeLiveTransits } from '@/lib/vedic-ephemeris';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const dateParam = searchParams.get('date');
    const targetDate = dateParam ? new Date(dateParam) : new Date();

    const telemetry = computeLiveTransits(targetDate);

    return NextResponse.json(telemetry, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to compute celestial transits', details: error?.message },
      { status: 500 }
    );
  }
}
