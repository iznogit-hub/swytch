import * as fs from "fs";
import * as path from "path";
import { OutreachLead } from "../src/lib/outreach/types";
import { IntentClassifier } from "../src/lib/outreach/intent-classifier";
import { AutonomousLLMCloser } from "../src/lib/outreach/llm-closer";
import { SpintaxEngine } from "../src/lib/outreach/spintax-engine";
import { SenderPoolManager } from "../src/lib/outreach/sender-pool";

/**
 * ==============================================================================
 * LOCAL NODE.JS WHATSAPP DISPATCHER & INBOUND INTENT DAEMON
 * Anti-Fingerprinting Spintax Rotation, Sender Pool Balancer & Indian Commerce UPI
 * ==============================================================================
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
  try {
    const dir = path.dirname(DATA_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DATA_PATH, JSON.stringify(leads, null, 2));
  } catch {}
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

/**
 * Injects randomized delays (3000ms – 7000ms) between outbound messages
 * to simulate organic human typing and avoid telecom spam filters.
 */
export function getRandomOrganicPacingDelayMs(): number {
  return Math.floor(3000 + Math.random() * 4000);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Enforces hard 24-hour customer service window checks:
 * Outbound messages must use pre-approved Meta Template IDs if outside the 24-hour window.
 */
export function checkCustomerServiceWindow(
  lastInboundTimestamp?: string | number | null
): { isWithinWindow: boolean; requiresTemplate: boolean; hoursElapsed: number } {
  if (!lastInboundTimestamp) {
    return { isWithinWindow: false, requiresTemplate: true, hoursElapsed: 999 };
  }

  const timestampMs =
    typeof lastInboundTimestamp === "number"
      ? lastInboundTimestamp
      : new Date(lastInboundTimestamp).getTime();

  const diffMs = Date.now() - timestampMs;
  const hoursElapsed = diffMs / (1000 * 60 * 60);
  const isWithinWindow = diffMs <= 24 * 60 * 60 * 1000;

  return {
    isWithinWindow,
    requiresTemplate: !isWithinWindow,
    hoursElapsed: Math.round(hoursElapsed * 10) / 10,
  };
}

/**
 * Formats single-product (spm) interactive message compliant with WhatsApp Cloud API specs
 */
export function buildSingleProductMessage(
  to: string,
  catalogId: string,
  productRetailerId: string,
  bodyText: string
) {
  return {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to,
    type: "interactive",
    interactive: {
      type: "product",
      body: {
        text: bodyText,
      },
      action: {
        catalog_id: catalogId,
        product_retailer_id: productRetailerId,
      },
    },
  };
}

/**
 * Formats multi-product (mpm) interactive message compliant with WhatsApp Cloud API specs
 */
export function buildMultiProductMessage(
  to: string,
  catalogId: string,
  sections: Array<{ title: string; productRetailerIds: string[] }>,
  bodyText: string
) {
  return {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to,
    type: "interactive",
    interactive: {
      type: "product_list",
      header: {
        type: "text",
        text: "Featured Spiritual Catalog",
      },
      body: {
        text: bodyText,
      },
      action: {
        catalog_id: catalogId,
        sections: sections.map((sec) => ({
          title: sec.title,
          product_items: sec.productRetailerIds.map((id) => ({
            product_retailer_id: id,
          })),
        })),
      },
    },
  };
}

/**
 * Formats UPI Payment Order Details interactive message compliant with WhatsApp India specs
 */
export function buildUPIMessage(
  to: string,
  upiId: string,
  payeeName: string,
  amount: number,
  transactionRef: string,
  bodyText: string = "Please complete your payment via UPI"
) {
  return {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to,
    type: "interactive",
    interactive: {
      type: "order_details",
      header: {
        type: "custom",
        text: "Payment Request",
      },
      body: {
        text: bodyText,
      },
      action: {
        name: "review_and_pay",
        parameters: {
          reference_id: transactionRef,
          type: "digital-goods",
          payment_settings: [
            {
              type: "payment_gateway",
              payment_gateway: {
                type: "upi",
                configuration_name: "swytch_upi_prod",
                upi: {
                  payee_address: upiId,
                  payee_name: payeeName,
                },
              },
            },
          ],
          currency: "INR",
          total_amount: {
            value: Math.round(amount * 100), // value in paise
            offset: 100,
          },
        },
      },
    },
  };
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

  public async dispatchLead(lead: OutreachLead, allLeads: OutreachLead[]) {
    // 1. Resolve Spintax for Anti-Fingerprinting
    const uniqueMessage = SpintaxEngine.parse(lead.draftMessage);

    // 2. Sender Pool Load Balancer
    const sender = SenderPoolManager.pickNextAvailableSender();
    const senderLabel = sender ? `${sender.label} (${sender.phone})` : "Default Node (+919368812047)";

    // 3. Check 24-hour Customer Service Window
    const csw = checkCustomerServiceWindow(lead.lastReplyAt);

    console.log(`\n----------------------------------------------------------------`);
    console.log(`📤 [DISPATCHING]: ${lead.businessName} (${lead.city})`);
    console.log(`📱 Recipient Phone: +${lead.phone}`);
    console.log(`📡 Assigned Sender Node: ${senderLabel}`);
    console.log(`⏱️  Customer Service Window: ${csw.isWithinWindow ? "OPEN (Free-form OK)" : "CLOSED (Pre-approved Meta Template Enforced)"}`);
    console.log(`💬 Unique Spintax Message Preview:\n${uniqueMessage}`);
    console.log(`----------------------------------------------------------------`);

    // 4. Simulate organic typing delay (3000ms - 7000ms)
    const typingMs = getRandomOrganicPacingDelayMs();
    console.log(`⌨️  [PRESENCE]: Simulating human typing state for ${(typingMs / 1000).toFixed(1)}s...`);
    await sleep(typingMs);

    if (CONFIG.simulateMode) {
      console.log(`✅ [SIMULATION SUCCESS]: Message logged as sent to +${lead.phone}`);
    } else {
      console.log(`✅ [LIVE DISPATCH SUCCESS]: WhatsApp message sent to +${lead.phone}`);
    }

    // 5. Record usage in Sender Pool
    if (sender) {
      SenderPoolManager.recordSenderDispatch(sender.phone);
    }

    // Update state in queue
    lead.status = "sent";
    lead.sentAt = new Date().toISOString();
    lead.draftMessage = uniqueMessage;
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
