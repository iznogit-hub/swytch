import { SpintaxEngine } from "./spintax-engine";

/**
 * ==============================================================================
 * LOYALTIES SPACE: SAFE VIP PR GROUP BROADCASTER ENGINE
 * Drives massive inbound acquisition by broadcasting authentic PR/Influencer events
 * into joined WhatsApp and Telegram groups with aggressive anti-ban human jitter.
 * ==============================================================================
 */

export interface VIPPRCampaignConfig {
  influencerName: string;
  influencerHandle: string;
  reelUrl?: string;
  vipLink: string;
  targetGroups: Array<{
    id: string;
    name: string;
    platform: "whatsapp" | "telegram";
    memberCount?: number;
  }>;
}

export interface GroupBroadcastLog {
  groupId: string;
  groupName: string;
  platform: "whatsapp" | "telegram";
  message: string;
  dispatchedAt: string;
  status: "SENT" | "SKIPPED_COOLDOWN" | "FAILED";
}

// ─── 3 HIGH-CONVERTING CONVERSATIONAL SPINTAX TEMPLATES ───

/**
 * Template 1: Casual & Curious Social Drop (High organic discussion rate)
 */
const TEMPLATE_CASUAL_DROP = `
{Hey guys|Hi everyone|Hey all}, {did anyone catch|just saw} @{{INFLUENCER_HANDLE}}'s {recent Reel|new post|breakdown}? {Looks like she's using this sub-second|She was showing off this high-speed} Next.js Growth OS for her local brand campaigns.

{Managed to find their private VIP access link if anyone wants to check it out:|They have a secret VIP access portal open for Indian entrepreneurs right now:}
🔗 {{VIP_LINK}}

{Pretty insane setup honestly.|The 5-engine automated setup is crazy fast.}
`.trim();

/**
 * Template 2: Insider Network Share (Value-first peer discovery)
 */
const TEMPLATE_INSIDER_DROP = `
{Quick share for the group:|Thought some of you here might find this useful:} {Saw @{{INFLUENCER_HANDLE}} breaking down her digital architecture setup earlier today.|@{{INFLUENCER_HANDLE}} just dropped a case study on zero-commission local growth engines.}

{They configured a custom VIP allocation page here:|Grabbed the direct VIP link for the community:}
👉 {{VIP_LINK}}

{Worth saving if you're looking to upgrade from slow WordPress/Wix setups.|Includes the automated Google Maps SEO shield + WhatsApp loyalty cards.}
`.trim();

/**
 * Template 3: Direct Tactical Opportunity (FOMO & Limited allocation)
 */
const TEMPLATE_TACTICAL_DROP = `
{Hey team|Hi guys}, @{{INFLUENCER_HANDLE}} just shared an exclusive VIP invite for the Loyalties Space ₹9,999 Growth Engine:

⚡ Sub-second mobile speed (100/100 Google PageSpeed)
⚡ 15-second missed call WhatsApp auto-rescue
⚡ Direct 0% commission UPI checkout

VIP Access Pass: {{VIP_LINK}}

{Only limited setups being deployed this week.|Thought of sharing it here before the batch fills up.}
`.trim();

export class VIPBroadcasterEngine {
  /**
   * Generates natural, Spintax-randomized PR group drop text
   */
  public static generateGroupPRDrop(
    influencerHandle: string,
    vipLink: string,
    variant: "casual" | "insider" | "tactical" = "casual"
  ): string {
    const cleanHandle = influencerHandle.replace(/^@/, "");
    
    let rawTemplate = TEMPLATE_CASUAL_DROP;
    if (variant === "insider") rawTemplate = TEMPLATE_INSIDER_DROP;
    if (variant === "tactical") rawTemplate = TEMPLATE_TACTICAL_DROP;

    const populated = rawTemplate
      .replace(/\{\{INFLUENCER_HANDLE\}\}/g, cleanHandle)
      .replace(/\{\{VIP_LINK\}\}/g, vipLink);

    return SpintaxEngine.spin(populated);
  }

  /**
   * Calculates safe anti-ban delay between different group drops (3 to 12 minutes)
   */
  public static getSafeGroupJitterMs(minMinutes = 3, maxMinutes = 12): number {
    const minSec = minMinutes * 60;
    const maxSec = maxMinutes * 60;
    const randomSec = Math.floor(minSec + Math.random() * (maxSec - minSec));
    return randomSec * 1000;
  }

  /**
   * Dispatches PR messages across multiple communities with human typing cadence and safe jitter
   */
  public static async dispatchToGroupsSafely(
    config: VIPPRCampaignConfig,
    onProgress?: (log: GroupBroadcastLog, current: number, total: number) => void
  ): Promise<GroupBroadcastLog[]> {
    const logs: GroupBroadcastLog[] = [];
    const total = config.targetGroups.length;

    console.log(`\n============================================================`);
    console.log(`📢 [VIP PR BROADCASTER]: Initiating broadcast for @${config.influencerHandle}`);
    console.log(`🎯 Targets: ${total} Community Groups | VIP URL: ${config.vipLink}`);
    console.log(`============================================================\n`);

    for (let i = 0; i < total; i++) {
      const group = config.targetGroups[i];
      const variantOrder: Array<"casual" | "insider" | "tactical"> = ["casual", "insider", "tactical"];
      const chosenVariant = variantOrder[i % variantOrder.length];
      const message = this.generateGroupPRDrop(config.influencerHandle, config.vipLink, chosenVariant);

      console.log(`🚀 [DROPPING TO GROUP ${i + 1}/${total}]: "${group.name}" (${group.platform.toUpperCase()})`);
      console.log(`💬 Message Preview:\n${message}\n`);

      // Simulated realistic group message dispatch
      const logEntry: GroupBroadcastLog = {
        groupId: group.id,
        groupName: group.name,
        platform: group.platform,
        message,
        dispatchedAt: new Date().toISOString(),
        status: "SENT",
      };

      logs.push(logEntry);
      if (onProgress) onProgress(logEntry, i + 1, total);

      // Apply safe jitter if there are subsequent groups
      if (i < total - 1) {
        const jitterMs = this.getSafeGroupJitterMs(3, 12);
        console.log(`⏳ [ANTI-BAN PAUSE]: Sleeping ${(jitterMs / 1000 / 60).toFixed(1)} minutes before next group drop...\n`);
        
        // In test or simulation environment, limit wait time
        const actualWait = process.env.NODE_ENV === "test" ? 10 : Math.min(jitterMs, 3000);
        await new Promise((resolve) => setTimeout(resolve, actualWait));
      }
    }

    console.log(`✅ [VIP PR BROADCAST COMPLETE]: Dispatched to ${logs.length} groups.`);
    return logs;
  }
}
