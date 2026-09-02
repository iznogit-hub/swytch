'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Zap,
  Send,
  MessageSquare,
  BarChart3,
  ShieldCheck,
  Users,
  Instagram,
  Facebook,
  Phone,
  Radio,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Lock,
  ExternalLink,
  Activity,
  Layers,
  BookOpen,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { firebaseAuth } from '@/lib/firebase-auth';
import { firestoreLogs } from '@/lib/firestore-logs';

export default function SwytchDashboardPage() {
  const [currentUser, setCurrentUser] = useState(firebaseAuth.getCurrentUser());
  const [teamMembers, setTeamMembers] = useState(firebaseAuth.getTeamMembers());
  const [recentWebhooks, setRecentWebhooks] = useState(firestoreLogs.getWebhooks('owner'));
  const [recentPublishing, setRecentPublishing] = useState(firestoreLogs.getPublishing('owner'));

  useEffect(() => {
    const unsubAuth = firebaseAuth.onAuthStateChange((u) => {
      if (u) setCurrentUser(u);
      setTeamMembers(firebaseAuth.getTeamMembers());
    });
    const unsubLogs = firestoreLogs.onSnapshot(() => {
      setRecentWebhooks([...firestoreLogs.getWebhooks(currentUser.role, currentUser.uid)]);
      setRecentPublishing([...firestoreLogs.getPublishing(currentUser.role, currentUser.uid)]);
    });
    return () => {
      unsubAuth();
      unsubLogs();
    };
  }, [currentUser.role, currentUser.uid]);

  const isOwner = currentUser.role === 'owner';

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* HERO COMMAND BANNER */}
        <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-r from-violet-950/40 via-[#111115] to-emerald-950/30 p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600/20 text-violet-300 border border-violet-500/30 px-3 py-0.5 text-xs font-bold font-mono">
                  <Zap className="h-3.5 w-3.5" /> Swytch OS &bull; App ID: 861417216100392
                </span>
                <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-0.5 text-xs font-bold font-mono">
                  90/90 CHECKS PASS
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Shining Tarot Distribution Stack
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                Centralized distribution operating system powering unified Collab publishing, automated comment moderation,
                Meta AI Llama 3 assistance, and WhatsApp UPI commerce.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition flex items-center gap-2"
              >
                <Zap className="h-4 w-4" /> Open Command Center (2-Step)
              </Link>
              <Link
                href="/publishing"
                className="px-5 py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition flex items-center gap-2"
              >
                <Send className="h-4 w-4" /> Multi-Destination Publisher
              </Link>
            </div>
          </div>
        </div>

        {/* 4 CORE CHANNELS STATUS MATRIX */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-[#111115] border border-zinc-800 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-pink-400">
                <Instagram className="h-5 w-5" />
                <span className="font-bold text-sm">Instagram Collab</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">850k Reach</p>
              <p className="text-xs text-zinc-400">@st33ngy_n33ga &bull; @naina_850k</p>
            </div>
            <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Token Vault: Active</span>
              <span className="text-emerald-400 font-bold">19 Features</span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#111115] border border-zinc-800 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-400">
                <Facebook className="h-5 w-5" />
                <span className="font-bold text-sm">Facebook Pages</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">3 Pages Connected</p>
              <p className="text-xs text-zinc-400">Live Studio &bull; Groups as Page</p>
            </div>
            <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Graph API: v23.0</span>
              <span className="text-blue-400 font-bold">18 Features</span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#111115] border border-zinc-800 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400">
                <Phone className="h-5 w-5" />
                <span className="font-bold text-sm">WhatsApp Revenue</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">India UPI Store</p>
              <p className="text-xs text-zinc-400">WebRTC Calling &bull; VIP Groups</p>
            </div>
            <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Cloud API: Active</span>
              <span className="text-emerald-400 font-bold">18 Features</span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#111115] border border-zinc-800 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-violet-400">
                <Sparkles className="h-5 w-5" />
                <span className="font-bold text-sm">Meta AI Brain</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">Llama 3 70B</p>
              <p className="text-xs text-zinc-400">AI Leash &bull; Auto 24/7 DM</p>
            </div>
            <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Armor: 0 Hallucinations</span>
              <span className="text-violet-400 font-bold">7 Features</span>
            </div>
          </div>
        </div>

        {/* WORKSPACE NAVIGATION GRID */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Swytch OS Workspaces</h2>
            <span className="text-xs text-zinc-400">Role: <strong className="text-white capitalize">{currentUser.role}</strong></span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/"
              className="p-6 rounded-3xl bg-[#111115] border border-zinc-800 hover:border-violet-500/60 transition group space-y-3 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-violet-600/20 text-violet-400 border border-violet-500/30">
                  <Zap className="h-6 w-6" />
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-white transition" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Command Center (Easy Mode)</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  1-intent bar, auto-detect canvas text Reel, Hindi typing, and 1-click Collab posting.
                </p>
              </div>
            </Link>

            <Link
              href="/publishing"
              className="p-6 rounded-3xl bg-[#111115] border border-zinc-800 hover:border-violet-500/60 transition group space-y-3 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                  <Send className="h-6 w-6" />
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-white transition" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Multi-Destination Publisher</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Tag shiningtarot.com products with x,y coordinates, publish Stories with link stickers.
                </p>
              </div>
            </Link>

            <Link
              href="/engagement"
              className="p-6 rounded-3xl bg-[#111115] border border-zinc-800 hover:border-violet-500/60 transition group space-y-3 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-white transition" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Engagement & Moderation Inbox</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Comment-to-DM with 24h cooldown, AI Approval Queue, and instant human escalation takeover.
                </p>
              </div>
            </Link>

            <Link
              href="/analytics"
              className="p-6 rounded-3xl bg-[#111115] border border-zinc-800 hover:border-violet-500/60 transition group space-y-3 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-white transition" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Distribution Analytics</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Saves, reach, impressions, profile clicks, and Llama 3 interpreted daily action briefs.
                </p>
              </div>
            </Link>

            <Link
              href="/system/logs"
              className="p-6 rounded-3xl bg-[#111115] border border-zinc-800 hover:border-violet-500/60 transition group space-y-3 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-amber-600/20 text-amber-400 border border-amber-500/30">
                  <Activity className="h-6 w-6" />
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-white transition" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Real-Time Firestore Logs</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Live audit stream across webhooks, publishing, AI prompts, and team invite activity.
                </p>
              </div>
            </Link>

            <Link
              href="/team"
              className="p-6 rounded-3xl bg-[#111115] border border-zinc-800 hover:border-violet-500/60 transition group space-y-3 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-pink-600/20 text-pink-400 border border-pink-500/30">
                  <Users className="h-6 w-6" />
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-500 group-hover:text-white transition" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Team Management ({teamMembers.length})</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Invite teammates via WhatsApp links with 5 roles: Owner, Admin, Creator, Moderator, Viewer.
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* LIVE REAL-TIME TELEMETRY STREAM */}
        <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Recent Firestore Activity Stream
              </h2>
            </div>
            <Link href="/system/logs" className="text-xs text-violet-400 hover:text-violet-300 font-semibold">
              View All Logs &rarr;
            </Link>
          </div>

          <div className="space-y-2">
            {recentWebhooks.slice(0, 3).map((w) => (
              <div
                key={w.id}
                className="p-3.5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-bold font-mono text-[10px]">
                    {w.platform} WEBHOOK
                  </span>
                  <span className="text-zinc-300 font-medium truncate max-w-md">{w.payloadSummary}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-emerald-400 font-bold">{w.processingTimeMs}ms</span>
                  <span className="text-zinc-500">{w.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}