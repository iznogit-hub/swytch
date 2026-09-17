import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const apiKey = process.env.MAILERLITE_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'MailerLite API Key not configured. Please add MAILERLITE_API_KEY to your environment variables.' },
      { status: 401 }
    );
  }

  try {
    // Fetch Subscribers
    const subRes = await fetch('https://connect.mailerlite.com/api/subscribers?limit=0', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    });

    if (!subRes.ok) {
      const errorData = await subRes.json().catch(() => null);
      throw new Error(`MailerLite API error (Subscribers): ${errorData?.message || subRes.statusText}`);
    }

    const subData = await subRes.json();

    // Fetch Campaigns
    const campRes = await fetch('https://connect.mailerlite.com/api/campaigns?filter[status]=sent', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    });

    if (!campRes.ok) {
      const errorData = await campRes.json().catch(() => null);
      throw new Error(`MailerLite API error (Campaigns): ${errorData?.message || campRes.statusText}`);
    }

    const campData = await campRes.json();

    return NextResponse.json({
      success: true,
      subscribers: {
        total: subData.meta?.total || 0,
      },
      campaigns: {
        totalSent: campData.meta?.total || 0,
        recent: campData.data?.slice(0, 5).map((c: any) => ({
          id: c.id,
          name: c.name,
          status: c.status,
          sentAt: c.scheduled_for || c.created_at,
          openRate: c.stats?.open_rate?.string || '0%',
          clickRate: c.stats?.click_rate?.string || '0%'
        })) || []
      }
    });
  } catch (error: any) {
    console.error('[MailerLite API Error]', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch live MailerLite data' },
      { status: 500 }
    );
  }
}
