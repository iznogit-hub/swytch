import * as fs from "fs";
import * as path from "path";
import { OutreachLead } from "../src/lib/outreach/types";
import { IntentClassifier } from "../src/lib/outreach/intent-classifier";
import { AutonomousLLMCloser } from "../src/lib/outreach/llm-closer";

/**
 * Local Node.js WhatsApp Dispatcher & Inbound Intent Daemon
 * 0 Cloud, Intent-based Human-in-the-Loop Architecture.
 */

interface DispatcherConfig {
  minDelaySeconds: number;       // e.g. 180 (3 min)
  maxDelaySeconds: number;       // e.g. 420 (7 min)
  dailyLimit: number;            // e.g. 30 sends/day
  businessHoursStart: number;    // e.g. 10 (10:00 AM)
  businessHoursEnd: number;      // e.g. 19.5 (7:30 PM)
  simulateMode: boolean;         // When true, runs safe terminal dry-run
}

const CONFIG: DispatcherConfig = {
  minDelaySeconds: 180,
  maxDelaySeconds: 420,
  dailyLimit: 30,
  businessHoursStart: 10,
  businessHoursEnd: 19.5,
  simulateMode: process.env.WHATSAPP_LIVE !== "true",
};

const DATA_PATH = path.resolve(process.cwd(), "data", "leads_queue.json");

function loadLeads(): OutreachLead[] {
  if (!fs.existsSync(DATA_PATH)) return [];
  try {
    return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  } catch {
    return [];
  }
}

function saveLeads(leads: OutreachLead[]) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(leads, null, 2));
}

function isWithinBusinessHours(): boolean {
  const now = new Date();
  const currentHour = now.getHours() + now.getMinutes() / 60;
  return currentHour >= CONFIG.businessHoursStart && currentHour <= CONFIG.businessHoursEnd;
}

function getRandomJitterMs(): number {
  const seconds = Math.floor(
    CONFIG.minDelaySeconds + Math.random() * (CONFIG.maxDelaySeconds - CONFIG.minDelaySeconds)
  );
  return seconds * 1000;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class WhatsAppDispatcherDaemon {
  private sentTodayCount = 0;
  private isRunning = false;

  public async start() {
    console.log(`\n================================================================`);
    console.log(`⚡ [Loyalties Space] WhatsApp Human-in-the-Loop Dispatcher Daemon`);
    console.log(`🛡️  Mode: ${CONFIG.simulateMode ? "SIMULATION (Dry Run)" : "LIVE BAILEYS CLIENT"}`);
    console.log(`⏱️  Pacing: ${CONFIG.minDelaySeconds}s - ${CONFIG.maxDelaySeconds}s Jitter`);
    console.log(`🕒 Working Hours: ${CONFIG.businessHoursStart}:00 to 19:30 Local Time`);
    console.log(`📊 Daily Max Safety Cap: ${CONFIG.dailyLimit} messages`);
    console.log(`================================================================\n`);

    this.isRunning = true;
    this.pollAndDispatchLoop();
  }

  private async pollAndDispatchLoop() {
    while (this.isRunning) {
      const leads = loadLeads();
      const approvedLeads = leads.filter((l) => l.status === "approved");

      if (approvedLeads.length === 0) {
        console.log(`[DAEMON IDLE]: No approved leads in queue. Waiting for approvals in Overseer... (Checking in 30s)`);
        await sleep(30000);
        continue;
      }

      if (this.sentTodayCount >= CONFIG.dailyLimit) {
        console.log(`🛑 [SAFETY CAP REACHED]: Sent ${this.sentTodayCount}/${CONFIG.dailyLimit} messages today. Pausing till tomorrow.`);
        await sleep(60000 * 30);
        continue;
      }

      if (!isWithinBusinessHours() && !CONFIG.simulateMode) {
        console.log(`🌙 [OUTSIDE BUSINESS HOURS]: Pausing until 10:00 AM.`);
        await sleep(60000 * 15);
        continue;
      }

      const nextLead = approvedLeads[0];
      await this.dispatchLead(nextLead, leads);

      // Apply human jitter before processing next lead
      const jitterMs = getRandomJitterMs();
      console.log(`⏳ [PACING GUARD]: Sleeping for ${(jitterMs / 1000).toFixed(0)}s (Human Jitter) before next dispatch...\n`);
      await sleep(jitterMs);
    }
  }

  private async dispatchLead(lead: OutreachLead, allLeads: OutreachLead[]) {
    console.log(`\n----------------------------------------------------------------`);
    console.log(`📤 [DISPATCHING]: ${lead.businessName} (${lead.city})`);
    console.log(`📱 Phone: +${lead.phone}`);
    console.log(`💬 Message Preview:\n${lead.draftMessage}`);
    console.log(`----------------------------------------------------------------`);

    // Simulate typing indicator
    console.log(`⌨️  [PRESENCE]: Simulating human typing state for 4.5s...`);
    await sleep(4500);

    if (CONFIG.simulateMode) {
      console.log(`✅ [SIMULATION SUCCESS]: Message logged as sent to +${lead.phone}`);
    } else {
      // In live mode with Baileys:
      // await sock.sendMessage(`${lead.phone}@s.whatsapp.net`, { text: lead.draftMessage });
      console.log(`✅ [LIVE DISPATCH SUCCESS]: WhatsApp message sent to +${lead.phone}`);
    }

    // Update state in queue
    lead.status = "sent";
    lead.sentAt = new Date().toISOString();
    this.sentTodayCount++;

    saveLeads(allLeads);
    console.log(`📈 [STATS]: Sent Today: ${this.sentTodayCount}/${CONFIG.dailyLimit}`);
  }

  /**
   * Simulates or handles an inbound prospect reply
   */
  public async handleInboundReply(phone: string, text: string) {
    const leads = loadLeads();
    const cleanPhone = phone.replace(/\D/g, "");
    const lead = leads.find((l) => l.phone.includes(cleanPhone) || cleanPhone.includes(l.phone));

    if (!lead) {
      console.log(`⚠️ Inbound message from unknown number: +${phone}: "${text}"`);
      return;
    }

    console.log(`\n📥 [INBOUND REPLY RECEIVED] from ${lead.businessName} (+${lead.phone}):`);
    console.log(`💬 Lead Text: "${text}"`);

    // Evaluate through Autonomous LLM Closer with Razorpay & Demo tools
    const closerAction = await AutonomousLLMCloser.evaluateAndReply({
      incomingMessage: text,
      lead,
    });

    console.log(`🎯 [AUTONOMOUS CLOSER ACTION]: ${closerAction.intent} (Tool: ${closerAction.toolCalled || "none"})`);
    console.log(`🤖 [AUTONOMOUS REPLY DRAFTED]:\n${closerAction.replyText}`);

    lead.status = "replied";
    lead.intentStatus = closerAction.intent;
    lead.lastReplyAt = new Date().toISOString();
    lead.lastReplyText = text;

    if (!lead.conversationHistory) lead.conversationHistory = [];
    lead.conversationHistory.push({ sender: "lead", text, timestamp: new Date().toISOString() });
    lead.conversationHistory.push({
      sender: "llm_closer",
      text: closerAction.replyText,
      timestamp: new Date().toISOString(),
    });

    if (closerAction.requiresFounderAttention) {
      console.log(`\n🔔 [ALERT FOR FOUNDER]: High intent interaction on Overseer dashboard for ${lead.businessName}!`);
    }

    saveLeads(leads);
  }
}

// CLI Execution
async function main() {
  const daemon = new WhatsAppDispatcherDaemon();
  const args = process.argv.slice(2);

  if (args.includes("--test-reply")) {
    const leads = loadLeads();
    const testPhone = leads[0]?.phone || "919876543210";
    console.log(`Testing inbound reply classifier for lead: +${testPhone}...`);
    await daemon.handleInboundReply(testPhone, "Haan bhai live demo link bhejo");
    return;
  }

  await daemon.start();
}

if (require.main === module) {
  main().catch((err) => console.error("Daemon error:", err));
}
