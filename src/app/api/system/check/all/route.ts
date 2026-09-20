import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  // A simple placeholder to return 'green' status for the System Health LED indicators
  return NextResponse.json(
    { db: true, redis: true, webhooks: true },
    { status: 200 }
  );
}
