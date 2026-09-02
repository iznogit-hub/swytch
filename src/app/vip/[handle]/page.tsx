'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  MessageCircle,
  TrendingUp,
  Instagram,
  Lock,
  Play,
  Award,
  Crown,
} from 'lucide-react';

export default function VIPInfluencerPRPage() {
  const params = useParams();
  const rawHandle = (params?.handle as string) || 'naina';
  const handle = decodeURIComponent(rawHandle).replace(/^@/, '');

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const whatsappMessage = `Hey Swytch OS, I saw @${handle}'s VIP Collab link. I want access to the Swytch Distribution Network.`;
  const ownerPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '919368812047';
  const whatsappUrl = `https://wa.me/${ownerPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-slate-100 font-sans selection:bg-violet-600 selection:text-white relative overflow-x-hidden">
      {/* AMBIENT VIP GLOW */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-violet-600/15 via-emerald-600/5 to-transparent blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/5 blur-[150px]" />
      </div>

      {/* TOP VIP PROTOCOL BAR */}
      <header className="sticky top-0 z-40 bg-[#0a0a0a]/85 backdrop-blur-2xl border-b border-zinc-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-2xl bg-[#111115] border border-violet-500/30 flex items-center justify-center text-violet-400 font-bold text-xs shadow-inner shadow-violet-500/20">
              <Zap size={18} className="fill-violet-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-extrabold text-sm tracking-tight font-display group-hover:text-violet-400 transition-colors">
                SWYTCH OS
              </span>
              <span className="text-[9px] font-mono text-violet-400 font-bold uppercase tracking-widest">
                VIP ALLOCATION GATEWAY
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              VIP INVITATION VERIFIED
            </span>
            <Link
              href="/"
              className="text-xs font-bold px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition shadow-sm"
            >
              Enter OS &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN VIP HERO */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono font-bold">
          <Crown size={14} className="text-violet-400" />
          <span>INFLUENCER VIP ACCESS: @{handle}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
          Scale 10x With The{' '}
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-emerald-400 bg-clip-text text-transparent">
            Swytch Distribution Engine
          </span>
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          You received this VIP invitation link from <strong className="text-white">@{handle}</strong>.
          Experience 1-click Collab Reels, automated comment-to-DM conversion, Meta AI Brain,
          and WhatsApp India UPI checkout.
        </p>

        {/* STATS HIGHLIGHT */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-left">
          <div className="p-5 rounded-3xl bg-[#111115] border border-zinc-800 space-y-1">
            <div className="flex items-center justify-between text-pink-400">
              <Instagram size={18} />
              <span className="text-[10px] font-mono font-bold text-emerald-400">ACTIVE</span>
            </div>
            <p className="text-2xl font-black text-white">850k+ Reach</p>
            <p className="text-xs text-zinc-400">Collab Co-Authoring Support</p>
          </div>

          <div className="p-5 rounded-3xl bg-[#111115] border border-zinc-800 space-y-1">
            <div className="flex items-center justify-between text-violet-400">
              <Sparkles size={18} />
              <span className="text-[10px] font-mono font-bold text-emerald-400">LLAMA 3 70B</span>
            </div>
            <p className="text-2xl font-black text-white">100% Compliant</p>
            <p className="text-xs text-zinc-400">Auto-DM &amp; 24h CSW Protection</p>
          </div>

          <div className="p-5 rounded-3xl bg-[#111115] border border-zinc-800 space-y-1">
            <div className="flex items-center justify-between text-emerald-400">
              <ShieldCheck size={18} />
              <span className="text-[10px] font-mono font-bold text-emerald-400">AES-256</span>
            </div>
            <p className="text-2xl font-black text-white">Prisma Vault</p>
            <p className="text-xs text-zinc-400">Meta Graph v23.0 Token Rotation</p>
          </div>
        </div>

        {/* CTA ACTIONS */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="px-8 py-4 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-extrabold text-sm shadow-[0_0_30px_rgba(139,92,246,0.4)] transition hover:scale-105 flex items-center gap-2"
          >
            <Zap size={16} /> Open Swytch Command Center
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-[0_0_30px_rgba(16,185,129,0.3)] transition hover:scale-105 flex items-center gap-2"
          >
            <MessageCircle size={16} /> Claim Pass via WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
