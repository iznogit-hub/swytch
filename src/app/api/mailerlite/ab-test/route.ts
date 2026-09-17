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
        type: 'ab',
        name: `A/B Split Test - ${new Date().toISOString()}`,
        ab_settings: {
          test_type: 'subject',
          values: ['The stars have aligned for you today ✨', 'Your cosmic forecast has arrived! 🔮'],
          winner_criteria: 'opens',
          winner_delay: 2,
          winner_delay_unit: 'hours',
          split_size: 10
        }
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`MailerLite API error: ${errorData?.message || res.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'A/B Test Deployed! MailerLite is now testing the subject lines on 10% of the audience.',
      status: 'TESTING',
    });
  } catch (err: any) {
    console.error('[MailerLite AB Test Error]:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
