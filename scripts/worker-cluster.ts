import * as fs from "fs";
import * as path from "path";
import { OutreachLead } from "../src/lib/outreach/types";
import { MultiTenantEngine } from "../src/lib/outreach/multi-tenancy";
import { AutonomousLLMCloser } from "../src/lib/outreach/llm-closer";

/**
 * ==============================================================================
 * LOYALTIES SPACE: DISTRIBUTED MULTI-TENANT WORKER CLUSTER & ANTI-BAN PROXY MESH
 * ==============================================================================
 */

export interface ClusterWorkerNode {
  workerId: string;
  tenantId: string;
  assignedPhone: string;
  proxySocks5Url?: string;
  dailyQuotaLimit: number;
  sentTodayCount: number;
  status: "IDLE" | "DISPATCHING" | "COOLDOWN" | "RATE_LIMITED";
}

export class WorkerClusterManager {
  private workers: ClusterWorkerNode[] = [
    {
      workerId: "worker_node_delhi_01",
      tenantId: "org_default_founder",
      assignedPhone: "+919638812047",
      proxySocks5Url: "socks5://res_user_in:pass@proxy.delhi.mesh.io:1080",
      dailyQuotaLimit: 35,
      sentTodayCount: 0,
      status: "IDLE",
    },
    {
      workerId: "worker_node_mumbai_02",
      tenantId: "org_bandra_ink",
      assignedPhone: "+919876543210",
      proxySocks5Url: "socks5://res_user_in:pass@proxy.mumbai.mesh.io:1080",
      dailyQuotaLimit: 30,
      sentTodayCount: 0,
      status: "IDLE",
    },
  ];

  /**
   * Calculates natural human typing duration based on draft character length
   */
  public static calculateTypingCadenceMs(message: string): number {
    const charCount = message.length;
    const baseDuration = (charCount / 25) * 450;
    const randomJitter = Math.floor(500 + Math.random() * 1300);
    const totalMs = Math.min(8500, Math.max(2500, baseDuration + randomJitter));
    return totalMs;
  }

  /**
   * Returns randomized safe delay (180s to 420s)
   */
  public static getJitterDelayMs(): number {
    const seconds = Math.floor(180 + Math.random() * 240);
    return seconds * 1000;
  }

  /**
   * Dispatches an approved lead through an isolated tenant worker
   */
  public async dispatchWithWorker(lead: OutreachLead): Promise<boolean> {
    const tenantId = lead.tenantId || "org_default_founder";
    
    // Check Tenant Quota
    const quotaCheck = MultiTenantEngine.canDispatch(tenantId);
    if (!quotaCheck.allowed) {
      console.log(`⛔ [QUOTA BLOCKED] Tenant ${tenantId}: ${quotaCheck.reason}`);
      return false;
    }

    const worker = this.workers.find(w => w.tenantId === tenantId) || this.workers[0];

    if (worker.sentTodayCount >= worker.dailyQuotaLimit) {
      console.log(`🛑 [DAILY QUOTA CAP] Worker ${worker.workerId} reached ${worker.sentTodayCount}/${worker.dailyQuotaLimit}`);
      worker.status = "COOLDOWN";
      return false;
    }

    worker.status = "DISPATCHING";
    const typingMs = WorkerClusterManager.calculateTypingCadenceMs(lead.draftMessage);

    console.log(`\n============================================================`);
    console.log(`🚀 [CLUSTER DISPATCH] Node: ${worker.workerId} (${worker.assignedPhone})`);
    console.log(`🏢 Lead: ${lead.businessName} (+${lead.phone}) | Niche: ${lead.nicheKey}`);
    console.log(`🌐 Routing via Proxy: ${worker.proxySocks5Url || "Direct IP"}`);
    console.log(`⌨️  Simulating Human Typing: ${(typingMs / 1000).toFixed(1)}s`);
    console.log(`------------------------------------------------------------`);
    console.log(`💬 Message:\n${lead.draftMessage}`);
    console.log(`============================================================\n`);

    // Simulated presence typing
    await new Promise(r => setTimeout(r, typingMs));

    worker.sentTodayCount++;
    MultiTenantEngine.recordUsage(tenantId, 1);
    worker.status = "IDLE";

    return true;
  }

  /**
   * Evaluates inbound message through Autonomous LLM Closer
   */
  public async handleClusterInbound(phone: string, text: string, lead: OutreachLead) {
    console.log(`\n📥 [CLUSTER INBOUND DETECTED] From +${phone} (${lead.businessName}): "${text}"`);
    
    const response = await AutonomousLLMCloser.evaluateAndReply({
      incomingMessage: text,
      lead,
    });

    console.log(`🎯 [LLM CLOSER ACTION]: ${response.intent} (Tool: ${response.toolCalled || "none"})`);
    console.log(`🤖 [AUTONOMOUS REPLY DISPATCHED]:\n${response.replyText}\n`);

    if (response.requiresFounderAttention) {
      console.log(`🔔 [FOUNDER ALERT] High-value interaction queued for ${lead.businessName}`);
    }

    return response;
  }
}
