import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    // 1. In a production app, we would query the database to find subscribers who:
    // - Received the ARC campaign > 7 days ago
    // - DO NOT have the 'REVIEW_INTENT_CLICK' log in Firestore
    // - Have a linked Facebook/Instagram profile
    
    // For this simulation/bridge implementation, we will simulate finding one such user
    const usersToNudge = [
      {
        email: 'reader@example.com',
        facebookId: 'fb_123456789',
        bookTitle: 'The Shining Tarot Guidebook'
      }
    ];

    let nudgesSent = 0;

    // 2. Dispatch Facebook Private Replies
    for (const user of usersToNudge) {
      const messageText = `Hey! Hope you loved ${user.bookTitle}! Did you get a chance to leave an honest review on Amazon yet? It helps out a ton! 📚✨`;

      // Call our internal Facebook Private Replies API
      const originUrl = req.nextUrl.origin;
      const fbRes = await fetch(`${originUrl}/api/facebook/private-replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientId: user.facebookId,
          message: messageText
        })
      });

      if (fbRes.ok) {
        nudgesSent++;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Review Nudge Engine completed. ${nudgesSent} follow-up DMs dispatched via Facebook.`,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('[Review Nudge Cron Error]', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
