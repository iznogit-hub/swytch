import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const secret = request.headers.get('x-bridge-secret');
  const validSecret =
    process.env.SHINING_TAROT_BRIDGE_SECRET ||
    process.env.BRIDGE_SECRET ||
    'shakti_1968_2022_swytch_tarot_bridge_change_me';

  if (!secret || secret !== validSecret) {
    return NextResponse.json(
      { ok: false, error: 'Unauthorized', code: 401 },
      { status: 401 }
    );
  }

  return NextResponse.json({
    ok: true,
    shieldVerified: true,
    message: 'Bridge secret matched and 401 fortress operational',
  });
}

export async function GET() {
  // Direct GET request without secret always returns 401
  return NextResponse.json(
    { ok: false, error: 'Unauthorized', code: 401 },
    { status: 401 }
  );
}
