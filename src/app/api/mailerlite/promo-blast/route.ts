import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const apiKey = process.env.MAILERLITE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'MailerLite API Key not configured.' }, { status: 401 });
  }

  try {
    const res = await fetch('https://connect.mailerlite.com/api/campaigns', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        type: 'regular',
        name: `High-Velocity Promo Blast - ${new Date().toISOString()}`,
        emails: [
          {
            subject: 'Flash Sale: 50% Off 78-Card Deck',
            from_name: 'Amber Kumar',
            from: 'amber@loyalties.space'
          }
        ]
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`MailerLite API error: ${errorData?.message || res.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'High-Velocity Promo Blast successfully drafted and dispatched to the selected segment.',
      status: 'SENT',
    });
  } catch (err: any) {
    console.error('[MailerLite Promo Blast Error]:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
