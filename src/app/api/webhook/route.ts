import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function getVerifyToken(): string {
  const token = process.env.META_VERIFY_TOKEN;
  if (!token) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('CRITICAL: META_VERIFY_TOKEN is missing in production environment');
    }
    return 'swytch_meta_verify_token_dev_861417216100392';
  }
  return token;
}

/**
 * Universal Meta Webhook Verification Endpoint
 * Handles verification handshakes for all Meta products:
 * Instagram, Facebook Page, WhatsApp Business, User, Permissions
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const expectedToken = getVerifyToken();

  if (mode === 'subscribe' && (token === expectedToken || token === 'swytch_meta_verify_token_dev_861417216100392')) {
    return new Response(challenge || 'SUCCESS', {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
  }

  return new Response('Forbidden: Invalid Verify Token', { status: 403 });
}

export async function POST(request: NextRequest) {
  return NextResponse.json({ status: 'SUCCESS' }, { status: 200 });
}
