import { NextRequest, NextResponse } from 'next/server';
import { webhookFortress } from '@/lib/webhook-fortress';

export async function GET(req: NextRequest) {
  try {
    const result = webhookFortress.processQueue();
    return NextResponse.json({
      success: true,
      result,
      stats: webhookFortress.getStats(),
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
