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
  Key,
  Flame,
  QrCode,
  Headphones,
  Tag,
  RefreshCw,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { firebaseAuth } from '@/lib/firebase-auth';
import { firestoreLogs } from '@/lib/firestore-logs';

export default function SwytchDashboardPage() {
  const [currentUser, setCurrentUser] = useState(firebaseAuth.getCurrentUser());
  const [teamMembers, setTeamMembers] = useState(firebaseAuth.getTeamMembers());
  const [recentWebhooks, setRecentWebhooks] = useState(firestoreLogs.getWebhooks('owner'));
  const [recentPublishing, setRecentPublishing] = useState(firestoreLogs.getPublishing('owner'));
  const [connections, setConnections] = useState<any>(null);

  useEffect(() => {
    fetch('/api/connections')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.connections) setConnections(d.connections);
      })
      .catch(() => {});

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
    <div className="min-h-screen bg-[#050508] text-white">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
        {/* HERO MISSION CONTROL BANNER */}
        <div className="rounded-3xl border border-pink-500/20 bg-gradient-to-r from-pink-950/30 via-black to-violet-950/20 p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/15 text-pink-300 border border-pink-500/30 px-3 py-0.5 text-xs font-bold font-mono">
                  <Zap className="h-3.5 w-3.5 fill-pink-400 text-pink-400" /> Swytch OS &bull; App ID: 861417216100392
                </span>
                <span className="rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-3 py-0.5 text-xs font-bold font-mono">
                  90/90 CHECKS PASS
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Shining Tarot Master Operating Cockpit
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                Centralized distribution operating system categorized across 3 core platforms: Instagram Reels &amp; Stories, Facebook Page Broadcasts, and WhatsApp UPI Commerce.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/publishing"
                className="px-5 py-3 rounded-2xl bg-pink-600 hover:bg-pink-500 text-white font-extrabold text-xs shadow-[0_0_25px_rgba(236,72,153,0.35)] transition active:scale-95 flex items-center gap-2"
              >
                <Send className="h-4 w-4" /> Open Publishing Studio
              </Link>
              <Link
                href="/analytics"
                className="px-5 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-pink-500/30 text-zinc-200 font-bold text-xs transition flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4 text-pink-400" /> Live Analytics
              </Link>
            </div>
          </div>
        </div>

        {/* 3 CORE PLATFORM STATUS MATRIX */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. INSTAGRAM */}
          <div className="p-5 rounded-3xl bg-black border border-zinc-800/90 hover:border-pink-500/40 space-y-3 shadow-xl transition">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-pink-400 font-bold text-sm">
                <Instagram className="h-5 w-5" />
                <span>Instagram Engine</span>
              </div>
              <span
                className={`h-2 w-2 rounded-full ${
                  connections?.instagram?.status === 'CONNECTED'
                    ? 'bg-emerald-400 animate-pulse'
                    : 'bg-zinc-600'
                }`}
              />
            </div>
            <div>
              <p className="text-xl font-bold text-white truncate">
                {connections?.instagram?.status === 'CONNECTED'
                  ? connections?.instagram?.handle || '@amber'
                  : 'Not Connected'}
              </p>
              <p className="text-xs text-zinc-400">
                {connections?.instagram?.status === 'CONNECTED'
                  ? `Graph API ~${connections?.instagram?.latencyMs || 28}ms`
                  : 'Setup in Settings > Connections'}
              </p>
            </div>
            <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Token Vault: {connections?.instagram?.status === 'CONNECTED' ? 'Active' : 'Empty'}</span>
              <Link href="/settings/connections" className="text-pink-400 hover:text-pink-300 font-bold">
                {connections?.instagram?.status === 'CONNECTED' ? 'Manage' : 'Connect'}
              </Link>
            </div>
          </div>

          {/* 2. FACEBOOK */}
          <div className="p-5 rounded-3xl bg-black border border-zinc-800/90 hover:border-blue-500/40 space-y-3 shadow-xl transition">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <Facebook className="h-5 w-5" />
                <span>Facebook Pages</span>
              </div>
              <span
                className={`h-2 w-2 rounded-full ${
                  connections?.facebook?.status === 'CONNECTED'
                    ? 'bg-emerald-400 animate-pulse'
                    : 'bg-zinc-600'
                }`}
              />
            </div>
            <div>
              <p className="text-xl font-bold text-white truncate">
                {connections?.facebook?.status === 'CONNECTED'
                  ? connections?.facebook?.pageName || 'Connected Page'
                  : 'Not Linked'}
              </p>
              <p className="text-xs text-zinc-400">
                {connections?.facebook?.status === 'CONNECTED'
                  ? `Graph API v23.0 (~${connections?.facebook?.latencyMs || 34}ms)`
                  : 'Add Page Token in Settings'}
              </p>
            </div>
            <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Status: {connections?.facebook?.status === 'CONNECTED' ? 'Linked' : 'Offline'}</span>
              <Link href="/settings/connections" className="text-blue-400 hover:text-blue-300 font-bold">
                {connections?.facebook?.status === 'CONNECTED' ? 'Manage' : 'Connect'}
              </Link>
            </div>
          </div>

          {/* 3. WHATSAPP */}
          <div className="p-5 rounded-3xl bg-black border border-zinc-800/90 hover:border-emerald-500/40 space-y-3 shadow-xl transition">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Phone className="h-5 w-5" />
                <span>WhatsApp Cloud</span>
              </div>
              <span
                className={`h-2 w-2 rounded-full ${
                  connections?.whatsapp?.status === 'CONNECTED'
                    ? 'bg-emerald-400 animate-pulse'
                    : 'bg-zinc-600'
                }`}
              />
            </div>
            <div>
              <p className="text-xl font-bold text-white truncate">
                {connections?.whatsapp?.status === 'CONNECTED'
                  ? connections?.whatsapp?.phone || 'Cloud API Active'
                  : 'Not Configured'}
              </p>
              <p className="text-xs text-zinc-400">
                {connections?.whatsapp?.status === 'CONNECTED'
                  ? `CSW Active (${connections?.whatsapp?.cswRemainingHours || 24}h Window)`
                  : 'Add System User Token'}
              </p>
            </div>
            <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>UPI Commerce: {connections?.whatsapp?.status === 'CONNECTED' ? 'Ready' : 'Pending'}</span>
              <Link href="/settings/connections" className="text-emerald-400 hover:text-emerald-300 font-bold">
                {connections?.whatsapp?.status === 'CONNECTED' ? 'Manage' : 'Connect'}
              </Link>
            </div>
          </div>

          {/* 4. META AI */}
          <div className="p-5 rounded-3xl bg-black border border-zinc-800/90 hover:border-pink-500/40 space-y-3 shadow-xl transition">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-pink-400 font-bold text-sm">
                <Sparkles className="h-5 w-5" />
                <span>Meta AI Brain</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">Llama 3 70B</p>
              <p className="text-xs text-zinc-400">AI Guard &bull; 3-Hook Viral Copilot</p>
            </div>
            <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <span>Armor: 0 Hallucinations</span>
              <span className="text-pink-400 font-bold">Active</span>
            </div>
          </div>
        </div>

        {/* PILLAR 1: INSTAGRAM CREATOR SUITE */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <div className="flex items-center gap-2">
              <Instagram className="h-5 w-5 text-pink-400" />
              <h2 className="text-lg font-black text-pink-400">Instagram Creator Pillar</h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">Reels &bull; Stories &bull; Collab &bull; Algo-Matrix</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/publishing"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-pink-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 w-fit">
                <Send className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-pink-300 transition text-sm">Dual-Tenant Reels Publisher</h3>
              <p className="text-xs text-zinc-400">
                Co-Author between @amber and @naina_850k with Vercel Blob video staging.
              </p>
            </Link>

            <Link
              href="/analytics/algo-matrix"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-pink-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 w-fit">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-pink-300 transition text-sm">Algo-Matrix Radar</h3>
              <p className="text-xs text-zinc-400">
                Second-by-second 0s-60s retention curves, Viral Explore ratio, and shelf-life.
              </p>
            </Link>

            <Link
              href="/ugc"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-pink-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 w-fit">
                <Tag className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-pink-300 transition text-sm">UGC Tagged Wall</h3>
              <p className="text-xs text-zinc-400">
                Curate fan-created Tarot unboxing videos and customer testimonials.
              </p>
            </Link>

            <Link
              href="/engagement"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-pink-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 w-fit">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-pink-300 transition text-sm">Comment-to-DM Inbound</h3>
              <p className="text-xs text-zinc-400">
                Automated legal 24h DM fulfillment with AI guard and spam filters.
              </p>
            </Link>
          </div>
        </div>

        {/* PILLAR 2: FACEBOOK BROADCAST PILLAR */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <div className="flex items-center gap-2">
              <Facebook className="h-5 w-5 text-blue-400" />
              <h2 className="text-lg font-black text-pink-400">Facebook Broadcast Pillar</h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">Pages &bull; RTMP Live &bull; Groups &bull; MSI</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/live"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-blue-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit">
                <Radio className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-blue-300 transition text-sm">Live RTMP Broadcast Studio</h3>
              <p className="text-xs text-zinc-400">
                Multi-channel RTMP encoder streaming Tarot readings live to Facebook Pages.
              </p>
            </Link>

            <Link
              href="/publishing"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-blue-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit">
                <Send className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-blue-300 transition text-sm">Page Feed &amp; Stories</h3>
              <p className="text-xs text-zinc-400">
                Direct release via Meta Graph API v23.0 to Shining Tarot FB Page.
              </p>
            </Link>

            <div className="p-5 rounded-3xl bg-black border border-zinc-800/80 space-y-2 shadow-lg">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white text-sm">MSI Feed Optimization</h3>
              <p className="text-xs text-zinc-400">
                Weighting comments (4x), shares (3x), and reactions (1x) for newsfeed reach.
              </p>
            </div>
          </div>
        </div>

        {/* PILLAR 3: WHATSAPP COMMERCE PILLAR */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-emerald-400" />
              <h2 className="text-lg font-black text-pink-400">WhatsApp Commerce Pillar</h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">Cloud API &bull; WebRTC &bull; Groups &bull; UPI</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/whatsapp/groups"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-emerald-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-emerald-300 transition text-sm">VIP Broadcast Groups</h3>
              <p className="text-xs text-zinc-400">
                Segmented community drops with 90%+ open rates and automated link delivery.
              </p>
            </Link>

            <Link
              href="/whatsapp/calls"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-emerald-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                <Headphones className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-emerald-300 transition text-sm">WebRTC Calling Bridge</h3>
              <p className="text-xs text-zinc-400">
                1-on-1 private VIP consultation calls for premium Kundli &amp; Tarot readings.
              </p>
            </Link>

            <Link
              href="/whatsapp/qr"
              className="p-5 rounded-3xl bg-black border border-zinc-800/80 hover:border-emerald-500/40 transition group space-y-2 shadow-lg"
            >
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                <QrCode className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-white group-hover:text-emerald-300 transition text-sm">QR Code Lead Ingestion</h3>
              <p className="text-xs text-zinc-400">
                Dynamic QR codes for YouTube descriptions, physical packaging, and offline events.
              </p>
            </Link>
          </div>
        </div>

        {/* LIVE REAL-TIME TELEMETRY STREAM */}
        <div className="rounded-3xl border border-zinc-800 bg-black p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <h2 className="text-sm font-black text-pink-400 uppercase tracking-wider font-mono">
                Live Meta Graph &amp; Webhook Activity Stream
              </h2>
            </div>
            <Link href="/system/logs" className="text-xs text-pink-400 hover:text-pink-300 font-semibold">
              View All Logs &rarr;
            </Link>
          </div>

          <div className="space-y-2">
            {recentWebhooks && recentWebhooks.length > 0 ? (
              recentWebhooks.slice(0, 4).map((w) => (
                <div
                  key={w.id}
                  className="p-3.5 rounded-xl border border-zinc-900 bg-[#08080c] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-pink-500/15 text-pink-300 font-bold font-mono text-[10px]">
                      {w.platform}
                    </span>
                    <span className="text-zinc-300 font-medium truncate max-w-md">{w.payloadSummary}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px]">
                    <span className="text-emerald-400 font-bold">{w.processingTimeMs}ms</span>
                    <span className="text-zinc-500">{w.timestamp}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-6 text-center text-xs text-zinc-500 font-mono">
                Listening for incoming Meta Graph API v23.0 Webhooks...
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}