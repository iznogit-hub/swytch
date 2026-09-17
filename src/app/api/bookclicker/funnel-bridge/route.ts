import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const apiKey = process.env.MAILERLITE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'MailerLite API Key not configured.' }, { status: 401 });
  }

  try {
    const { email, bookTitle } = await request.json();

    if (!email || !bookTitle) {
      return NextResponse.json({ error: 'Email and Book Title are required.' }, { status: 400 });
    }

    // 1. Create or ensure Group exists for this Book Title
    const groupRes = await fetch('https://connect.mailerlite.com/api/groups', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name: `Funnel: ${bookTitle}`
      })
    });

    let groupId = null;
    if (groupRes.ok) {
      const groupData = await groupRes.json();
      groupId = groupData.data.id;
    } else if (groupRes.status === 422) {
      // Group might already exist, we need to fetch groups and find it
      const existingGroupsRes = await fetch('https://connect.mailerlite.com/api/groups', {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Accept': 'application/json',
        }
      });
      const existingGroups = await existingGroupsRes.json();
      const match = existingGroups.data.find((g: any) => g.name === `Funnel: ${bookTitle}`);
      if (match) groupId = match.id;
    }

    if (!groupId) {
      throw new Error('Could not create or find the Group for this Funnel.');
    }

    // 2. Add Subscriber to this Group
    const subRes = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        groups: [groupId]
      })
    });

    if (!subRes.ok) {
      const errorData = await subRes.json().catch(() => null);
      throw new Error(`MailerLite API error: ${errorData?.message || subRes.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: `${email} has been successfully dropped into the "${bookTitle}" funnel group!`,
    });
  } catch (err: any) {
    console.error('[BookClicker Funnel Bridge Error]:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
