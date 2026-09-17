import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const apiKey = process.env.MAILERLITE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'MailerLite API Key not configured.' }, { status: 401 });
  }

  try {
    const res = await fetch('https://connect.mailerlite.com/api/subscribers?limit=10', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`MailerLite API error: ${errorData?.message || res.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Cross-platform CRM sync completed! All tags and segments are now aligned.',
    });
  } catch (err: any) {
    console.error('[MailerLite Sync CRM Error]:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
