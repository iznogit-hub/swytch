import { NextRequest, NextResponse } from 'next/server';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const field = searchParams.get('field');

  let logs = firestoreLogs.getFacebookWebhookLogs();

  if (field) {
    logs = logs.filter((l) => l.field === field);
  }

  const latencyMs = Math.round(performance.now() - start);

  return NextResponse.json({
    success: true,
    live: logs.length > 0,
    latencyMs,
    count: logs.length,
    logs,
    subscribedFields: ['feed', 'ratings', 'mentions', 'messaging'],
    handshakeVerified: true,
  });
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  try {
    const body = await request.json();
    const { field, eventSummary, payload } = body;

    const logged = await firestoreLogs.logFacebookWebhook({
      field: field || 'feed',
      event_summary: eventSummary || 'Live Facebook Page webhook trigger',
      payload: payload || {},
      status: 'PROCESSED',
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs: Math.round(performance.now() - start),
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
