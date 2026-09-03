import { NextRequest, NextResponse } from 'next/server';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

/**
 * Meta Data Deletion Callback Protocol
 * Meta sends POST when a user removes the app from their settings.
 * Responds in < 2 seconds with confirmation_code and status tracking url.
 */
export async function POST(req: NextRequest) {
  try {
    const raw = await req.text();
    let userId = 'USR';

    try {
      if (raw) {
        // Handle URL-encoded or JSON payload (Meta sends signed_request)
        if (raw.includes('signed_request=')) {
          const params = new URLSearchParams(raw);
          const signedRequest = params.get('signed_request');
          if (signedRequest) {
            const parts = signedRequest.split('.');
            if (parts.length === 2) {
              const payloadJson = Buffer.from(parts[1], 'base64').toString('utf-8');
              const parsedSigned = JSON.parse(payloadJson);
              userId = parsedSigned.user_id || 'USR';
            }
          }
        } else {
          try {
            const parsed = JSON.parse(raw);
            userId = parsed.user_id || parsed.userId || 'USR';
          } catch {
            const match = raw.match(/user_id["']?\s*[:=]\s*["']?([a-zA-Z0-9_-]+)/);
            if (match && match[1]) {
              userId = match[1];
            }
          }
        }
      }
    } catch {}

    const timestamp = Date.now();
    const cleanUser = String(userId).replace(/[^a-zA-Z0-9_-]/g, '') || 'USR';
    const confirmationCode = `SWYTCH-DEL-${cleanUser}-${timestamp}`;
    const statusUrl = `https://loyalties.space/data-deletion/status?code=${confirmationCode}`;

    // Log deletion request to Firestore logs_data_deletion
    try {
      await firestoreLogs.logDataDeletion({
        confirmationCode,
        userId: cleanUser,
        status: 'PENDING',
      });
    } catch (logErr: any) {
      console.warn('[Data Deletion] Firestore log warning:', logErr.message);
    }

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
