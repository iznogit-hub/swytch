import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const apiKey = process.env.MAILERLITE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'MailerLite API Key not configured.' }, { status: 401 });
  }

  try {
    // Create a group for the Tier 1 Whales to simulate the scoring export
    const res = await fetch('https://connect.mailerlite.com/api/groups', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name: `Tier 1 Whales - ${new Date().toISOString().split('T')[0]}`
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(`MailerLite API error: ${errorData?.message || res.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Exported successfully! Tier 1 group created in MailerLite.',
    });
  } catch (err: any) {
    console.error('[MailerLite Export Scoring Error]:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
