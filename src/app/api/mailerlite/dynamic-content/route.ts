import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const apiKey = process.env.MAILERLITE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'MailerLite API Key not configured.' }, { status: 401 });
  }

  try {
    const res = await fetch('https://connect.mailerlite.com/api/fields', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name: 'Zodiac Sign',
        type: 'text'
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      // A 422 usually means the field already exists in MailerLite, which is perfectly fine.
      if (res.status !== 422) {
        throw new Error(`MailerLite API error: ${errorData?.message || res.statusText}`);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Dynamic content fields (e.g. Zodiac Sign) have been successfully synchronized!',
    });
  } catch (err: any) {
    console.error('[MailerLite Dynamic Content Error]:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
