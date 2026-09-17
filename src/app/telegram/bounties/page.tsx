'use client';

import React, { useState, useEffect } from 'react';
import { Coins, AlertCircle, ArrowLeft, Plug, CheckCircle2, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function BountiesAutomatorPage() {
  const [loading, setLoading] = useState(true);
  const [webhookInfo, setWebhookInfo] = useState<any>(null);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchConnection = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/telegram/bounties');
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setWebhookInfo(data.webhookInfo);
      setCampaigns(data.campaigns);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnection();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-4 md:p-8">
      <Link href="/telegram" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Command Center
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-sky-600/20 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
          <Coins className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Bounty & Reward Automator</h1>
          <p className="text-sm text-zinc-400">Configure viral referral loops and check live bot connection status.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Connection Status Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Plug className="h-5 w-5 text-sky-400" />
                Live Connection
              </h2>
              <button onClick={fetchConnection} disabled={loading} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                <RefreshCw className={`h-4 w-4 text-zinc-400 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            
            {error ? (
              <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm flex gap-3">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            ) : webhookInfo ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-sm font-semibold">Bot Token Connected</span>
                </div>
                <div className="text-sm text-zinc-400 space-y-2">
                  <div className="flex justify-between">
                    <span>Webhook URL:</span>
                    <span className="text-zinc-200 truncate ml-4">{webhookInfo.url || 'Not Set'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pending Updates:</span>
                    <span className="text-zinc-200">{webhookInfo.pending_update_count}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="animate-pulse h-24 bg-zinc-800/50 rounded-xl" />
            )}
          </div>
        </div>

        {/* Campaign Dashboard */}
        <div className="lg:col-span-2 bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Active Campaigns</h2>
            <button className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold rounded-xl transition-colors">
              + New Campaign
            </button>
          </div>

          <div className="flex-1">
            {campaigns.length > 0 ? (
              <div className="space-y-4">
                {campaigns.map((camp) => (
                  <div key={camp.id} className="p-4 rounded-xl border border-zinc-800 bg-black/40 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-zinc-200">{camp.name}</h3>
                      <p className="text-sm text-zinc-500">Earn {camp.reward} per {camp.requirement}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
                        Active
                      </span>
                      <button className="text-zinc-400 hover:text-white transition-colors">Edit</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-48 flex flex-col items-center justify-center text-zinc-600 italic text-sm">
                No active campaigns. Establish connection first to load DB.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
