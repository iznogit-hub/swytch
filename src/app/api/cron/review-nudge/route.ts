import { NextRequest, NextResponse } from 'next/server';
import { firestoreLogs } from '@/lib/firestore-logs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    // 1. Query the database to find subscribers who received the ARC but haven't clicked
    const allActions = firestoreLogs.getQuickActions();
    
    // Find all ARC requests
    const arcRequests = allActions.filter(a => (a.type as any) === 'MAILERLITE_CAMPAIGN' && a.content.includes('ARC'));
    
    // Find all clicks
    const clicks = allActions.filter(a => (a.type as any) === 'REVIEW_INTENT_CLICK' || (a.type as any) === 'MAILERLITE_REVIEW_INTENT');
    
    // Find users who have an ARC request but NO click
    const clickedPhones = new Set(clicks.map(c => c.recipient_phone));
    const usersToNudge = arcRequests
      .filter(req => !clickedPhones.has(req.recipient_phone) && req.recipient_phone !== 'SYSTEM')
      .map(req => ({
        email: req.recipient_phone,
        facebookId: req.meta_id, // Assuming we stored FB ID in meta_id
        bookTitle: 'Your Recent ARC'
      }));

    let nudgesSent = 0;

    // 2. Dispatch Facebook Private Replies
    for (const user of usersToNudge) {
      if (!user.facebookId || user.facebookId.startsWith('ml_camp_')) continue; // Skip if no valid FB ID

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
