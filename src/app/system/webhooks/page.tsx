'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  CheckCircle2,
  ArrowLeft,
  RefreshCw,
  Facebook,
  Instagram,
  ShieldCheck,
  Radio,
  Lock,
  Play,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { webhookFortress, WEBHOOK_QUEUE } from '@/lib/webhook-fortress';
import { FacebookWebhookMonitor } from '@/components/system/FacebookWebhookMonitor';

export default function WebhookLogsPage() {
  const [queueItems, setQueueItems] = useState([...WEBHOOK_QUEUE]);
  const [stats, setStats] = useState(webhookFortress.getStats());
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcessQueue = async () => {
    setIsProcessing(true);
    webhookFortress.processQueue();
    setQueueItems([...WEBHOOK_QUEUE]);
    setStats(webhookFortress.getStats());
    setTimeout(() => setIsProcessing(false), 500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        <div className="flex items-center justify-between">
          <Link href="/system" className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <span className="text-xs font-mono text-zinc-500">Guard 2: Webhook Fortress</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Webhook Fortress & Event Stream</h1>
              <p className="text-xs text-zinc-400">
                timingSafeEqual HMAC verification, messageId idempotency dedup, and sub-200ms queue-first ingestion.
              </p>
            </div>
          </div>

          <button
            onClick={handleProcessQueue}
            disabled={isProcessing}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {isProcessing ? 'Processing Queue...' : 'Trigger Queue Worker Now'}
          </button>
        </div>

        {/* 4 Health KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#111115] border border-zinc-800 space-y-1">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Queue Length</span>
            <p className="text-xl font-bold text-white">{stats.queueLength}</p>
            <span className="text-[10px] text-zinc-500">Sub-200ms Enqueued</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#111115] border border-zinc-800 space-y-1">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Processed Events</span>
            <p className="text-xl font-bold text-emerald-400">{stats.totalProcessed}</p>
            <span className="text-[10px] text-zinc-500">Idempotency Checked</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#111115] border border-zinc-800 space-y-1">
            <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">Signature Security</span>
            <p className="text-sm font-bold text-violet-300 flex items-center gap-1.5 mt-1">
              <Lock className="h-4 w-4 text-emerald-400" /> timingSafeEqual
            </p>
            <span className="text-[10px] text-emerald-400">Status: Active & Secure</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#111115] border border-zinc-800 space-y-1">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Handshake SLA</span>
            <p className="text-sm font-bold text-blue-300 flex items-center gap-1.5 mt-1">
              <CheckCircle2 className="h-4 w-4 text-blue-400" /> text/plain &lt; 200ms
            </p>
            <span className="text-[10px] text-zinc-500">GET hub.challenge verified</span>
          </div>
        </div>

        {/* Live Event Stream Queue */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Radio className="h-4 w-4 text-emerald-400" />
              Realtime Webhook Queue Events
            </h2>
            <span className="text-xs text-zinc-500 font-mono">3 Connected Endpoints (IG, FB, WA)</span>
          </div>

          <div className="space-y-3">
            {queueItems.map((item) => (
              <div key={item.id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white">{item.messageId}</span>
                    <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] uppercase font-mono text-zinc-300">
                      {item.platform}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 font-mono">
                    Payload: {JSON.stringify(item.payload)}
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                    {item.status}
                  </span>
                  <p className="text-[10px] text-zinc-500">{item.receivedAt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature 36: Facebook Real-Time Subscriptions & Webhook Listener */}
        <FacebookWebhookMonitor />
      </main>
    </div>
  );
}
