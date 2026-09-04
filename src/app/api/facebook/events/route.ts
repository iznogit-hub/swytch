import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const searchParams = request.nextUrl.searchParams;
  const pageId = searchParams.get('pageId') || 'shiningtarot';

  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.facebookPageToken || tokens.instagramToken;

  if (!token) {
    const cached = firestoreLogs.getPageEventLogs();
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      events: cached,
      message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
    });
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v23.0/${pageId}/events?fields=id,name,description,start_time,end_time,attending_count,rsvp_status&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.data) {
      const cached = firestoreLogs.getPageEventLogs();
      return NextResponse.json({
        success: true,
        live: false,
        latencyMs,
        events: cached,
        message: data.error?.message || 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const liveEvents = data.data.map((evt: any) => ({
      id: evt.id,
      event_id: evt.id,
      page_id: pageId,
      name: evt.name,
      description: evt.description || '',
      start_time: evt.start_time,
      end_time: evt.end_time,
      location: 'Facebook Live Event',
      attending_count: evt.attending_count || 0,
      rsvp_status: evt.rsvp_status || 'UPCOMING',
      created_at: new Date().toLocaleTimeString(),
    }));

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      events: liveEvents.length > 0 ? liveEvents : firestoreLogs.getPageEventLogs(),
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      error: err.message,
      events: firestoreLogs.getPageEventLogs(),
    });
  }
}

export async function POST(request: NextRequest) {
  const start = performance.now();
  try {
    const body = await request.json();
    const { pageId, name, description, startTime, endTime, location, ticketUri } = body;

    const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
    const targetUser = cookieUser || 'fb_usr_amber_owner';

    const tokens = await userTokenBridge.getUserTokens(targetUser);
    const token = tokens.facebookPageToken || tokens.instagramToken;

    const targetPage = pageId || 'shiningtarot';

    if (!token) {
      const logged = await firestoreLogs.logPageEvent({
        event_id: `evt_${Date.now()}`,
        page_id: targetPage,
        name: name || 'Live Interactive Tarot Workshop',
        description: description || '',
        start_time: startTime || new Date().toISOString(),
        end_time: endTime,
        location: location || 'SWYTCH Live Studio',
        ticket_uri: ticketUri,
        attending_count: 0,
        rsvp_status: 'PENDING_SYNC',
      });

      return NextResponse.json({
        success: false,
        live: false,
        latencyMs: 0,
        event: logged,
        message: 'NO LIVE DATA – Connect Facebook Page Shining Tarot FB Page pages_manage_posts pages_read_engagement SYNCED',
      });
    }

    const res = await fetch(`https://graph.facebook.com/v23.0/${targetPage}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        description,
        start_time: startTime,
        end_time: endTime,
        location,
        ticket_uri: ticketUri,
        access_token: token,
      }),
    });

    const data = await res.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!res.ok || !data.id) {
      return NextResponse.json({
        success: false,
        live: false,
        latencyMs,
        error: data.error?.message || 'Failed to create Facebook Page event',
      });
    }

    const logged = await firestoreLogs.logPageEvent({
      event_id: data.id,
      page_id: targetPage,
      name,
      description: description || '',
      start_time: startTime,
      end_time: endTime,
      location: location || 'SWYTCH Live Studio',
      ticket_uri: ticketUri,
      attending_count: 0,
      rsvp_status: 'ACTIVE',
    });

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      eventId: data.id,
      event: logged,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      error: err.message,
    });
  }
}
