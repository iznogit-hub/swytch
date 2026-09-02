import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * Meta Data Deletion Callback Protocol
 * Meta sends POST when a user removes the app from their settings.
 * Must respond in <2 seconds with confirmation_code and status tracking url.
 */
export async function POST(req: NextRequest) {
  try {
    const raw = await req.text();
    let userId = 'user_meta';

    try {
      const parsed = JSON.parse(raw);
      userId = parsed.user_id || parsed.userId || 'user_meta';
    } catch {}

    const timestamp = Date.now();
    const cleanUser = String(userId).replace(/[^a-zA-Z0-9]/g, '');
    const confirmationCode = `SWYTCH-DEL-${cleanUser}-${timestamp}`;
    const statusUrl = `https://loyalties.space/data-deletion/status?code=${confirmationCode}`;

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
