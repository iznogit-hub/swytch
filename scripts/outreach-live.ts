import * as fs from "fs";
import * as path from "path";
import { WhatsAppDispatcherDaemon } from "./whatsapp-dispatcher";
import { CommunityRadarEngine, CommunityGroup } from "../src/lib/outreach/community-radar";
import { generateSyntheticBatch } from "./ingest-leads";

/**
 * ==============================================================================
 * LOYALTIES SPACE: UNIFIED LIVE OUTREACH & INQUIRY RADAR DAEMON ORCHESTRATOR
 * ==============================================================================
 * Single CLI command to run:
 * 1. Safe Paced WhatsApp Outbound Dispatcher (180s - 420s Jitter)
 * 2. Inbound Intent Catcher (Auto-Demo Delivery)
 * 3. Group Social Listening & Inquiry Radar
 */

async function main() {
  const args = process.argv.slice(2);
  const dataDir = path.resolve(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const queuePath = path.join(dataDir, "leads_queue.json");

  // If queue is empty, automatically seed 5 high-intent targets
  let leads = [];
  if (fs.existsSync(queuePath)) {
    try {
      leads = JSON.parse(fs.readFileSync(queuePath, "utf-8"));
    } catch {
      leads = [];
    }
  }

  if (leads.length === 0 || args.includes("--seed-leads")) {
    console.log(`📡 Seeding 5 initial high-intent local business leads into queue...`);
    const seeded = generateSyntheticBatch("tattoo", "South Delhi", 5);
    fs.writeFileSync(queuePath, JSON.stringify(seeded, null, 2));
    leads = seeded;
  }

  console.clear();
  console.log(`\x1b[36m%s\x1b[0m`, `
  ██████╗  ██████╗ ██████╗ ████████╗ █████╗ ██╗         ███████╗
  ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔══██╗██║         ╚══███╔╝
  ██████╔╝██║   ██║██████╔╝   ██║   ███████║██║           ███╔╝ 
  ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══██║██║          ███╔╝  
  ██║     ╚██████╔╝██║  ██║   ██║   ██║  ██║███████╗    ███████╗
  ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝    ╚══════╝
  `);
  console.log(`\x1b[32m%s\x1b[0m`, `  ⚡ HUMAN-IN-THE-LOOP OUTREACH & COMMUNITY RADAR DAEMON`);
  console.log(`\x1b[90m%s\x1b[0m`, `  ============================================================`);
  console.log(`  🛡️  Safety Guardrails: 180s - 420s Paced Jitter • 10am-7:30pm Lock`);
  console.log(`  📦 Local Leads in Buffer: ${leads.length} leads loaded`);
  console.log(`  📡 Community Group Nodes: ${CommunityRadarEngine.getCuratedCommunityNodes().length} active territory nodes`);
  console.log(`  🖥️  Overseer Cockpit: Ready on http://localhost:3000/overseer`);
  console.log(`\x1b[90m%s\x1b[0m`, `  ============================================================\n`);

  const daemon = new WhatsAppDispatcherDaemon();

  // Handle graceful shutdown
  process.on("SIGINT", () => {
    console.log(`\n\x1b[33m%s\x1b[0m`, `🛑 Gracefully shutting down Loyalties Space Outreach Daemon...`);
    process.exit(0);
  });

  await daemon.start();
}

if (require.main === module) {
  main().catch((err) => {
    console.error("Fatal Daemon Error:", err);
  });
}
