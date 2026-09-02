'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft, CheckCircle2, Lock, FileText, Database, Shield } from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
        <Link href="/" className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to SWYTCH OS
        </Link>

        <div className="space-y-3 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">Privacy Policy & Data Compliance Matrix</h1>
              <p className="text-xs text-zinc-400">
                SWYTCH OS • App ID: 861417216100392 • Domains: loyalties.space / shiningtarot.com • Effective: September 2026
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-xs text-zinc-300 leading-relaxed">
          {/* Summary Banner */}
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5 space-y-2">
            <h2 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Meta Platform Privacy & GDPR Full Compliance Commitment
            </h2>
            <p className="text-zinc-300">
              SWYTCH OS operates strictly as an authorized private Distribution & Automation OS. We store only the minimum data necessary to execute publishing, comment moderation, and customer support. Contact: <strong className="text-white">amber@shiningtarot.com</strong> for deletion or access requests.
            </p>
          </div>

          {/* 62 Features Data Matrix */}
          <section className="space-y-4 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="h-4 w-4 text-violet-400" />
              1. 62-Feature Meta Data Collection & Retention Breakdown
            </h2>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <span className="font-bold text-pink-400 block">Instagram Empire (19 Features):</span>
                <p className="text-zinc-400 text-[11px]">
                  <strong>Data Collected:</strong> Media URLs, captions, collaborator IDs, comment texts, product tag coordinates (x,y), story impression metrics, audio titles, and subscriber counts.<br />
                  <strong>Purpose:</strong> Publishing Reels/Stories, moderation, 24h direct replies, and catalog tagging.<br />
                  <strong>Retention:</strong> Tokens stored in AES-256-GCM Vault. Comments/DMs anonymized after 90 days.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <span className="font-bold text-blue-400 block">Facebook Empire & Live (18 Features):</span>
                <p className="text-zinc-400 text-[11px]">
                  <strong>Data Collected:</strong> Page tokens, public fan counts, event RSVP counts, RTMP stream keys, group IDs, and post engagement rates.<br />
                  <strong>Purpose:</strong> Cross-posting to 3 Pages, Live Studio broadcasting, and 7-day Human Agent Tag support.<br />
                  <strong>Retention:</strong> Stream keys discarded post-broadcast; analytics anonymized after 90 days.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <span className="font-bold text-emerald-400 block">WhatsApp Revenue Machine (18 Features):</span>
                <p className="text-zinc-400 text-[11px]">
                  <strong>Data Collected:</strong> Customer phone numbers (hashed), call duration (no audio recorded), UPI order status, and flow form inputs.<br />
                  <strong>Purpose:</strong> WebRTC voice routing, CSW 24h reset, VIP cohort management, and instant digital PDF fulfillment.<br />
                  <strong>Retention:</strong> Call metadata purged after 7 days; UPI transaction IDs stored for tax compliance.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <span className="font-bold text-violet-400 block">Meta AI Brain - Llama 3 70B (7 Features):</span>
                <p className="text-zinc-400 text-[11px]">
                  <strong>Data Collected:</strong> Inbound comment text, unstructured Hinglish birth details (date/time/place), and catalog questions.<br />
                  <strong>Purpose:</strong> Caption hook generation, sentiment classification (guaranteeing negative feedback is never hidden), and offline 24/7 DM support.<br />
                  <strong>Retention:</strong> Raw birth data submitted through WhatsApp Flows is securely processed and <strong>permanently deleted within 7 days</strong>.
                </p>
              </div>
            </div>
          </section>

          {/* Retention & Deletion */}
          <section className="space-y-3 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-400" />
              2. Data Deletion Protocol & 7-Day SLA
            </h2>
            <p>
              Users can request immediate erasure of their data at any time by sending an email to <strong className="text-white">amber@shiningtarot.com</strong> or using our automated Meta Data Deletion callback endpoint. Status of deletion requests can be verified publicly without login at: <Link href="/data-deletion/status" className="text-emerald-400 underline">loyalties.space/data-deletion/status</Link>.
            </p>
          </section>

          {/* STOP Opt-Out */}
          <section className="space-y-3 p-5 rounded-2xl border border-zinc-800 bg-[#111115]">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-400" />
              3. STOP Opt-Out & AI Leash Enforcement
            </h2>
            <p>
              Typing "STOP" into any comment or direct message instantly adds the user to the permanent opt-out blocklist. Typing "HUMAN" or "bhaiya se baat" pauses all AI automations for that thread and assigns the conversation to a human support agent.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
