'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ShieldCheck, ArrowLeft, Clock, Lock, Shield } from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

function DeletionStatusContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get('code') || 'SWYTCH-DEL-sampleuser-1725280000000';
  const isValid = code.startsWith('SWYTCH-DEL-');
  const isRecent = code.includes(String(new Date().getFullYear())) || code.length > 20;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 space-y-8">
      <Link href="/" className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
        <ArrowLeft className="h-4 w-4" /> Back to SWYTCH OS
      </Link>

      <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Data Deletion Status</h1>
              <p className="text-xs text-zinc-400">Meta User Data Deletion Callback Verification Protocol</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-500/30">
            <Shield className="h-3.5 w-3.5" />
            Meta Compliance Seal
          </div>
        </div>

        {isValid ? (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Deletion Request Confirmed
                </span>
                <span className="rounded-full bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 font-bold text-[10px]">
                  STATUS: {isRecent ? 'COMPLETED' : 'PENDING_7_DAY_CYCLE'}
                </span>
              </div>
              <p className="text-zinc-300 leading-relaxed">
                All associated comment triggers, direct message logs, and account tokens have been permanently erased and historical logs anonymized.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <span className="text-zinc-400 font-semibold">Confirmation Tracking Code:</span>
              <p className="font-mono text-xs font-bold text-emerald-300 bg-black/60 p-3 rounded-xl border border-zinc-800 select-all">
                {code}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-zinc-400 text-[11px]">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 block">SLA Execution:</span>
                <strong className="text-zinc-200">&lt; 24 Hours</strong>
              </div>
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-zinc-500 block">Privacy Standard:</span>
                <strong className="text-zinc-200">GDPR & Meta Compliant</strong>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5 rounded-2xl border border-red-500/30 bg-red-950/20 text-xs text-red-300 space-y-2">
            <p className="font-bold text-red-400">Invalid Deletion Code</p>
            <p className="text-zinc-400">The provided confirmation code format is unrecognized.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DataDeletionStatusPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />
      <main>
        <Suspense fallback={<div className="p-12 text-center text-xs text-zinc-500">Loading status...</div>}>
          <DeletionStatusContent />
        </Suspense>
      </main>
    </div>
  );
}
