import { SpintaxEngine } from "./spintax-engine";

/**
 * ==============================================================================
 * THE 5 GROWTH MULTIPLIER ENGINES (₹9,999 GROWTH PACK CORE)
 * ==============================================================================
 */

export interface GrowthEngineConfig {
  businessName: string;
  websiteUrl: string;
  googleMapsReviewUrl?: string;
  phone?: string;
  nicheKey?: string;
}

// ─── 1. THE 5-STAR GOOGLE REVIEW "SHIELD & BOOSTER" ───
export class ReviewShieldEngine {
  /**
   * Generates the automated post-service WhatsApp rating request.
   */
  public static generateRatingRequest(
    customerName: string,
    businessName: string,
    feedbackHubUrl: string
  ): string {
    const template = `
{Hey|Hi|Namaste} {{CUSTOMER_NAME}}! 🙏 {Thank you for visiting|Thanks for choosing} {{BUSINESS_NAME}} today.

{Quick question:|Could you help us out?} How was your experience with us?

⭐ Tap to rate your experience:
👉 {{FEEDBACK_URL}}

{Takes only 5 seconds and helps us serve you better!|Your feedback means the world to our team!}
`.trim();

    return SpintaxEngine.render(template, {
      CUSTOMER_NAME: customerName || "there",
      BUSINESS_NAME: businessName,
      FEEDBACK_URL: feedbackHubUrl,
    });
  }

  /**
   * Resolves the smart redirect route:
   * 4-5 Stars ➔ Google Maps 5-Star URL (Public SEO Booster)
   * 1-3 Stars ➔ Private Owner Feedback Box (Public Shield)
   */
  public static resolveRedirect(
    rating: number,
    googleMapsUrl: string,
    privateFeedbackUrl: string
  ): { targetUrl: string; isPublicBooster: boolean; alertOwner: boolean } {
    if (rating >= 4) {
      return {
        targetUrl: googleMapsUrl || "https://maps.google.com",
        isPublicBooster: true,
        alertOwner: false,
      };
    }
    return {
      targetUrl: privateFeedbackUrl,
      isPublicBooster: false,
      alertOwner: true,
    };
  }
}

// ─── 2. THE "MISSED CALL & AFTER-HOURS" LEAD RESCUE ───
export class MissedCallRescueEngine {
  /**
   * Generates instant WhatsApp rescue message fired within 15 seconds of a missed call.
   */
  public static generateRescueMessage(
    businessName: string,
    websiteUrl: string,
    isAfterHours = false
  ): string {
    const template = isAfterHours
      ? `
{Hey|Hello}! {Saw we just missed your call|Thanks for reaching out to} {{BUSINESS_NAME}}. 

{Our studio is currently closed for the night|Our team is offline right now}, but you can {browse our live service catalog|check rates & available slots} and lock in your appointment directly here:

🔗 {{WEBSITE_URL}}

{We'll also ping you first thing tomorrow morning!|Drop any questions here and we'll reply right away.}
`.trim()
      : `
{Hey|Hello}! {Sorry we missed your call to|Apologies for missing your call to} {{BUSINESS_NAME}} — {we are currently attending to a client at the studio|our team is on-site with a client}.

{How can we help you today?|Quick update:} You can {explore our live portfolio & pricing|check our service menu} or book a direct slot here:

🔗 {{WEBSITE_URL}}

{Feel free to drop your query here on WhatsApp too!|Or reply with what you need and we'll call you right back!}
`.trim();

    return SpintaxEngine.render(template, {
      BUSINESS_NAME: businessName,
      WEBSITE_URL: websiteUrl,
    });
  }
}

// ─── 3. THE 30/60-DAY "DEAD CUSTOMER" REACTIVATOR ───
export class ReactivatorEngine {
  /**
   * Generates time-decay personalized retention nudges.
   */
  public static generateReactivationNudge(
    customerName: string,
    businessName: string,
    serviceName: string,
    quickBookUrl: string,
    discount = 15,
    daysElapsed = 30
  ): string {
    const template = `
{Hey|Hi} {{CUSTOMER_NAME}}! 👋 {Hope you're doing great|Hope everything's going well}.

{It’s been {{DAYS}} days since your last {{SERVICE_NAME}} at|We noticed it's been about a month since you visited} {{BUSINESS_NAME}}.

{As a thank you for being a valued regular|To welcome you back}, book your refresh session this week and enjoy {{DISCOUNT}}% off:

🔗 {{BOOKING_URL}}

{Slots for this weekend are filling fast — hope to see you soon!|Let us know if you'd like us to reserve a slot for you!}
`.trim();

    return SpintaxEngine.render(template, {
      CUSTOMER_NAME: customerName || "there",
      BUSINESS_NAME: businessName,
      SERVICE_NAME: serviceName || "session",
      DAYS: daysElapsed,
      DISCOUNT: discount,
      BOOKING_URL: quickBookUrl,
    });
  }
}

// ─── 4. THE "NO-APP" WHATSAPP DIGITAL LOYALTY CARD ───
export class LoyaltyPassEngine {
  /**
   * Generates a digital loyalty stamp update after a UPI transaction.
   */
  public static generateVisitStampMessage(
    customerName: string,
    businessName: string,
    currentVisits: number,
    targetVisits = 5,
    rewardItem = "Free Session / Beverage",
    couponCode = "LOYALTY-VIP"
  ): string {
    const isUnlocked = currentVisits >= targetVisits;

    if (isUnlocked) {
      const rewardTemplate = `
🎉 {CONGRATULATIONS|YOU DID IT}, {{CUSTOMER_NAME}}!

You just completed visit {{CURRENT}}/{{TARGET}} at {{BUSINESS_NAME}}! 🏆

Your {{REWARD_ITEM}} reward is now UNLOCKED.
🎟️ VIP Coupon Code: *{{COUPON_CODE}}*

{Show this message on your next visit to claim!|Valid for the next 30 days. Thank you for being a loyal regular!}
`.trim();

      return SpintaxEngine.render(rewardTemplate, {
        CUSTOMER_NAME: customerName || "VIP Regular",
        BUSINESS_NAME: businessName,
        CURRENT: currentVisits,
        TARGET: targetVisits,
        REWARD_ITEM: rewardItem,
        COUPON_CODE: couponCode,
      });
    }

    const stampTemplate = `
✨ {Visit logged!|Stamp added!} 

{{CUSTOMER_NAME}}, you are at *{{CURRENT}}/{{TARGET}} visits* at {{BUSINESS_NAME}}. 
Just {{REMAINING}} more visit{{PLURAL}} to unlock your *{{REWARD_ITEM}}*! 🎁

{See you again soon!|Keep visiting to unlock your VIP perks!}
`.trim();

    const remaining = targetVisits - currentVisits;
    return SpintaxEngine.render(stampTemplate, {
      CUSTOMER_NAME: customerName || "there",
      BUSINESS_NAME: businessName,
      CURRENT: currentVisits,
      TARGET: targetVisits,
      REMAINING: remaining,
      PLURAL: remaining > 1 ? "s" : "",
      REWARD_ITEM: rewardItem,
    });
  }
}

// ─── 5. THE VIRAL 1-CLICK "BRING A FRIEND" REFERRAL ENGINE ───
export class ReferralEngine {
  /**
   * Generates post-service viral referral invite payload.
   */
  public static generateReferralInvite(
    customerName: string,
    businessName: string,
    rewardAmount = 500,
    referralShareUrl: string
  ): string {
    const template = `
{Loved your session today at|Hope you loved your experience with} {{BUSINESS_NAME}}, {{CUSTOMER_NAME}}! ✨

🎁 *Gift ₹{{REWARD_AMOUNT}} to your friends & earn ₹{{REWARD_AMOUNT}}!*

When a friend books using your private link, they get ₹{{REWARD_AMOUNT}} off, and you receive ₹{{REWARD_AMOUNT}} credit toward your next booking:

👉 {{REFERRAL_URL}}

{Tap the link to share directly to your WhatsApp status or friends!|Word of mouth is everything to us — thank you for spreading the love!}
`.trim();

    return SpintaxEngine.render(template, {
      CUSTOMER_NAME: customerName || "there",
      BUSINESS_NAME: businessName,
      REWARD_AMOUNT: rewardAmount,
      REFERRAL_URL: referralShareUrl,
    });
  }

  /**
   * Formats a 1-tap pre-filled WhatsApp share link for the friend.
   */
  public static generateWhatsAppShareLink(
    friendDiscount = 500,
    businessName: string,
    referralLandingUrl: string
  ): string {
    const text = `Hey! I just got services at ${businessName} and loved it. Here is a ₹${friendDiscount} discount voucher on your first booking: ${referralLandingUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }
}
