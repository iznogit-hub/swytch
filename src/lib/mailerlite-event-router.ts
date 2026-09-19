/**
 * SWYTCH OS - MailerLite Event Router
 * Handles downstream routing of verified MailerLite webhooks.
 */

import { firestoreLogs } from './firestore-logs';

export class MailerLiteEventRouter {
  
  /**
   * Main entry point for routing a verified MailerLite webhook event
   */
  static async routeEvent(payload: any) {
    // MailerLite webhooks usually have a single root object or an array of events
    const events = Array.isArray(payload.events) ? payload.events : [payload];
    
    for (const event of events) {
      if (!event || !event.type) continue;
      
      const eventType = event.type; // e.g. subscriber.created, campaign.click
      
      try {
        await this.handleSingleEvent(eventType, event);
      } catch (error) {
        console.error(`[MailerLiteRouter] Failed to process event ${eventType}:`, error);
      }
    }
  }

  private static async handleSingleEvent(type: string, data: any) {
    // Determine high-level category of the event
    if (type.startsWith('campaign.')) {
      await this.handleCampaignEvent(type, data);
    } else if (type.startsWith('subscriber.')) {
      await this.handleSubscriberEvent(type, data);
    } else {
      console.warn(`[MailerLiteRouter] Unhandled event category: ${type}`);
    }
  }

  private static async handleCampaignEvent(type: string, data: any) {
    switch(type) {
      case 'campaign.click':
        console.log(`[Campaign Event] ${type} for campaign ${data.campaign_id || 'unknown'}`);
        // Check if the click was an Amazon Review intent
        if (data.url && (data.url.includes('amazon.com/dp/') || data.url.includes('amazon.com/review'))) {
          await firestoreLogs.logQuickAction({
            type: 'REVIEW_INTENT_CLICK' as any,
            content: `User clicked Amazon Review link: ${data.url}`,
            recipient_phone: data.subscriber?.email || 'SYSTEM',
            status: 'PROCESSED' as any,
            meta_id: data.id || `ml_camp_${Date.now()}`,
            owner_id: 'amazon_review_engine'
          });
        } else {
          await firestoreLogs.logQuickAction({
            type: 'MAILERLITE_CAMPAIGN' as any,
            content: `Campaign Event: ${type}`,
            recipient_phone: 'SYSTEM',
            status: 'PROCESSED' as any,
            meta_id: data.id || `ml_camp_${Date.now()}`,
            owner_id: 'mailerlite_router'
          });
        }
        break;
      case 'campaign.open':
      case 'campaign.sent':
        // Log to Firestore Analytics / Lead Scoring
        console.log(`[Campaign Event] ${type} for campaign ${data.campaign_id || 'unknown'}`);
        await firestoreLogs.logQuickAction({
          type: 'MAILERLITE_CAMPAIGN' as any,
          content: `Campaign Event: ${type}`,
          recipient_phone: 'SYSTEM',
          status: 'PROCESSED' as any,
          meta_id: data.id || `ml_camp_${Date.now()}`,
          owner_id: 'mailerlite_router'
        });
        break;
      default:
        console.warn(`[Campaign Event] Unhandled type: ${type}`);
    }
  }

  private static async handleSubscriberEvent(type: string, data: any) {
    switch(type) {
      // CRM Sync & Lifecycle
      case 'subscriber.created':
      case 'subscriber.active':
      case 'subscriber.updated':
      case 'subscriber.unsubscribed':
      case 'subscriber.deleted':
        console.log(`[Subscriber Lifecycle] ${type} for ${data.subscriber?.email || 'unknown'}`);
        await firestoreLogs.logQuickAction({
          type: 'MAILERLITE_SUBSCRIBER' as any,
          content: `Subscriber Lifecycle: ${type}`,
          recipient_phone: 'SYSTEM',
          status: 'PROCESSED' as any,
          meta_id: data.id || `ml_sub_${Date.now()}`,
          owner_id: 'mailerlite_router'
        });
        break;

      // Negative Signals (Cleanup)
      case 'subscriber.bounced':
      case 'subscriber.spam_reported':
        console.warn(`[Subscriber Negative Signal] ${type} for ${data.subscriber?.email || 'unknown'}`);
        // Here we'd typically scrub the user from other channels or lower their lead score
        break;

      // Automations & Funnels
      case 'subscriber.form_submitted':
      case 'subscriber.automation_triggered':
      case 'subscriber.automation_completed':
        console.log(`[Funnel Event] ${type}`);
        break;

      // Group & Tags Management
      case 'subscriber.added_to_group':
      case 'subscriber.removed_from_group':
        console.log(`[Group Event] ${type}`);
        break;

      default:
        console.warn(`[Subscriber Event] Unhandled type: ${type}`);
    }
  }
}

export async function syncLeadToMailerLite(lead: any) {
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) return;

  const tags = [];
  if (lead.source?.toLowerCase().includes('telegram')) tags.push('SOURCE_TELEGRAM');
  if (lead.source?.toLowerCase().includes('reddit')) tags.push('SOURCE_REDDIT');
  if (lead.topic?.toLowerCase().includes('career')) tags.push('INTENT_CAREER');
  tags.push(`STATUS_${lead.status}`);

  try {
    const payload = {
      email: `${lead.id}@placeholder.swytch.local`, // Fallback for pure phone leads
      fields: {
        phone: lead.phoneNumber ? `+${lead.phoneNumber.replace(/\D/g, '')}` : null,
        telegram_id: lead.telegramId,
        intent_score: lead.intentScore,
        topic: lead.topic
      },
      groups: tags,
      status: 'active'
    };

    const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      console.error('[MailerLite Sync Error]:', await res.text());
    }
  } catch (error) {
    console.error('[MailerLite Sync Exception]:', error);
  }
}
