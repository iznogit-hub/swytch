'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, CheckCircle2, FileText } from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
        <Link href="/" className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to SWYTCH OS
        </Link>

        <div className="space-y-3 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-violet-600/20 text-violet-400 border border-violet-500/30">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">Terms of Service</h1>
              <p className="text-xs text-zinc-400">
                SWYTCH OS Enterprise Distribution Architecture • App ID: 861417216100392 • Effective Date: September 2026
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-xs text-zinc-300 leading-relaxed">
          <section className="space-y-2 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              1. Platform Governance & Meta Developer Policies
            </h2>
            <p>
              SWYTCH OS operates strictly in compliance with Meta Platform Terms and Developer Policies. Use of the software is restricted to authorized tester accounts under App ID 861417216100392.
            </p>
          </section>

          <section className="space-y-2 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-violet-400" />
              2. Instagram Collab & Co-Authoring Terms
            </h2>
            <p>
              When initiating collaborative Reel or Feed publications between connected creator accounts, both parties explicitly grant mutual publishing rights for the media object. Content is governed by Instagram Community Guidelines.
            </p>
          </section>

          <section className="space-y-2 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-400" />
              3. WhatsApp Commerce & India UPI Payments
            </h2>
            <p>
              All native WhatsApp Commerce checkouts and India UPI transactions are processed through Meta-certified payment gateways. SWYTCH OS does not store customer banking PINs, VPA secrets, or credit card numbers. Digital orders (e.g. Panchang PDFs) are fulfilled automatically upon Meta webhook verification.
            </p>
          </section>

          <section className="space-y-2 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-pink-400" />
              4. Broadcast Channels & Community Rules
            </h2>
            <p>
              Broadcast channel updates are delivered exclusively to users who voluntarily joined the creator channel. All automated marketing messages strictly honor STOP opt-out keywords and the 24-hour customer service window.
            </p>
          </section>

          <section className="space-y-2 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="h-4 w-4 text-amber-400" />
              5. Contact & Enterprise Queries
            </h2>
            <p>
              For legal inquiries or enterprise permissions, contact: <strong className="text-white">amber@shiningtarot.com</strong>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
