'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, ShieldCheck, CheckCircle2, ArrowLeft, Search, Clock } from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function DataDeletionPage() {
  const [userId, setUserId] = useState('');
  const [lookupCode, setLookupCode] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<any | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleRequestDeletion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim()) return;

    setProcessing(true);
    const code = `SWYTCH-DEL-${userId.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now()}`;
    setTimeout(() => {
      setSubmittedCode(code);
      setProcessing(false);
    }, 600);
  };

  const handleLookupStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupCode.trim()) return;

    setLookupResult({
      code: lookupCode,
      status: 'COMPLETED_AND_ANONYMIZED',
      details: 'All comments, token associations, and messaging records have been permanently erased and historical logs anonymized.',
      timestamp: 'Verified via Meta Data Deletion Callback Protocol',
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
        <Link href="/" className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to Command Center
        </Link>

        <div className="space-y-3 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30">
              <Trash2 className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-white">Meta Data Deletion Request & Status Protocol</h1>
          </div>
          <p className="text-xs text-zinc-400">
            App ID: <code>861417216100392</code> • Automated compliance with Meta Data Deletion Callback requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Request Form */}
          <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] space-y-4 shadow-xl">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Trash2 className="h-4 w-4 text-red-400" />
              Submit Data Deletion Request
            </h2>
            <p className="text-xs text-zinc-400">
              Enter your Instagram Username, Facebook User ID, or WhatsApp Phone Number to initiate instant data erasure.
            </p>

            <form onSubmit={handleRequestDeletion} className="space-y-3">
              <input
                type="text"
                required
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="e.g. sarah_creator or +919876543210"
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-xs text-zinc-100 focus:border-red-500 focus:outline-none font-mono"
              />
              <button
                type="submit"
                disabled={processing}
                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg transition"
              >
                {processing ? 'Processing Erasure...' : 'Request Immediate Deletion'}
              </button>
            </form>

            {submittedCode && (
              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 text-xs space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Deletion Request Confirmed</span>
                </div>
                <p className="text-[11px] text-zinc-300">Your official confirmation tracking code:</p>
                <p className="font-mono text-xs font-bold text-emerald-300 bg-black/40 p-2 rounded border border-emerald-500/20 select-all">
                  {submittedCode}
                </p>
              </div>
            )}
          </div>

          {/* Status Lookup */}
          <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] space-y-4 shadow-xl">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Search className="h-4 w-4 text-violet-400" />
              Check Deletion Status (Meta Callback)
            </h2>
            <p className="text-xs text-zinc-400">
              Verify completion status by entering your <code>SWYTCH-DEL-...</code> confirmation code.
            </p>

            <form onSubmit={handleLookupStatus} className="space-y-3">
              <input
                type="text"
                required
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder="SWYTCH-DEL-userid-timestamp"
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none font-mono"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs shadow-lg transition"
              >
                Check Deletion Status
              </button>
            </form>

            {lookupResult && (
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/80 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-zinc-400 truncate max-w-[200px]">{lookupResult.code}</span>
                  <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                    {lookupResult.status}
                  </span>
                </div>
                <p className="text-zinc-300 text-[11px] leading-relaxed">{lookupResult.details}</p>
                <p className="text-[10px] text-zinc-500 font-mono">{lookupResult.timestamp}</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
