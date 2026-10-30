import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const timestamp = Date.now();
    const confirmationCode = `LOYAL-DEL-${timestamp}`;
    const statusUrl = `https://www.loyalties.space/data-deletion`;

    return NextResponse.json(
      {
        url: statusUrl,
        confirmation_code: confirmationCode,
      },
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
