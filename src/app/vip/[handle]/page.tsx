"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Sparkles, CheckCircle2, ShieldCheck, Zap, ArrowRight, 
  MessageCircle, Star, TrendingUp, Flame, Globe, Smartphone,
  Users, Lock, Play, Award, ArrowUpRight, Crown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const SUPPORT_PHONE = "+919638812047";

export default function VIPInfluencerPRPage() {
  const params = useParams();
  const rawHandle = (params?.handle as string) || "naina";
  const handle = decodeURIComponent(rawHandle).replace(/^@/, "");

  const [mounted, setMounted] = useState(false);
  const [isPlayingReel, setIsPlayingReel] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const whatsappMessage = `Hey Portal-Z, I saw @${handle}'s post in the group. I want to claim a VIP Network pass for the ₹9,999 Growth Pack.`;
  const whatsappUrl = `https://wa.me/919638812047?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="min-h-screen bg-[#06080e] text-slate-100 font-sans selection:bg-indigo-600 selection:text-white relative overflow-x-hidden">
      
      {/* ─── AMBIENT VIP GLOW ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-indigo-600/20 via-purple-600/10 to-transparent blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 blur-[130px]" />
      </div>

      {/* ─── TOP VIP PROTOCOL BAR ─── */}
      <header className="sticky top-0 z-40 bg-[#06080e]/80 backdrop-blur-xl border-b border-white/[0.08] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xs">
              <Crown size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-extrabold text-sm tracking-tight font-display">LOYALTIES NETWORK</span>
              <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest">VIP ALLOCATION GATEWAY</span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              VIP INVITATION VERIFIED
            </span>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="h-9 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-indigo-500/25 transition-all"
            >
              <MessageCircle size={14} /> Claim Pass
            </a>
          </div>
        </div>
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-20 text-center space-y-8">
        
        {/* VIP Access Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-pink-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold shadow-lg shadow-indigo-500/10 animate-pulse">
          <Sparkles size={14} className="text-indigo-400" />
          COMMUNITY PR DROP // @{handle.toUpperCase()} EXCLUSIVE
        </div>

        {/* Dynamic VIP Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white font-display tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Exclusive VIP Network Access: Get the exact Growth OS used by{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            @{handle}
          </span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Zero-cloud, sub-second web architecture + 5 automated local growth engines designed to capture, close, and retain high-ticket clients on autopilot.
        </p>

        {/* ─── INFLUENCER REEL / PR SOCIAL PROOF CONTAINER ─── */}
        <div className="max-w-2xl mx-auto mt-10">
          <div className="relative rounded-3xl border border-white/15 bg-[#0e121b]/90 backdrop-blur-2xl p-4 sm:p-6 shadow-2xl shadow-indigo-500/10 group overflow-hidden">
            
            {/* Ambient Corner Flare */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 p-0.5">
                  <div className="w-full h-full bg-[#0e121b] rounded-full flex items-center justify-center font-bold text-xs text-white">
                    {handle.slice(0, 2).toUpperCase()}
                  </div>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-white text-sm">@{handle}</span>
                    <Award size={13} className="text-indigo-400" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Instagram Creator & Founder</span>
                </div>
              </div>

              <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                VERIFIED PARTNER
              </span>
            </div>

            {/* Reel Video Simulation / Embed Stage */}
            <div className="relative aspect-[9/12] sm:aspect-video rounded-2xl bg-[#050609] border border-white/10 flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />

              {/* Background Backdrop Texture */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0%,transparent_70%)]" />

              <div className="relative z-20 text-center space-y-4 px-6">
                <div className="w-16 h-16 rounded-full bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-white mx-auto shadow-xl shadow-indigo-500/30 group-hover:scale-110 transition-transform">
                  <Play size={24} className="fill-white translate-x-0.5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">
                    Watch @{handle}&apos;s Live Architecture Breakdown
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    &quot;How we scaled direct WhatsApp bookings and eliminated third-party SaaS fees.&quot;
                  </p>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-center text-[10px] font-mono text-slate-400 border-t border-white/10 pt-2">
                <span>REEL TELEMETRY // 100/100 SPEED</span>
                <span className="text-indigo-400 font-bold">PORTAL-Z ENGINE</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── THE 5-ENGINE VIP ALLOCATION STACK ─── */}
        <div className="pt-16 max-w-4xl mx-auto text-left space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">Everything Included Under VIP Access</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display">The ₹9,999 Growth Machine Stack</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {[
              { title: "Sub-Second Mobile Architecture", desc: "Next.js 16 SSR container loaded with 100/100 Google PageSpeed score to stop bounce." },
              { title: "Google Maps #1 SEO Shield", desc: "Negative review interception + automatic 5-star Google review boosting flow." },
              { title: "15-Second Missed Call Rescue", desc: "Instantly sends a customized booking WhatsApp when a customer calls after hours." },
              { title: "WhatsApp Digital Loyalty Card", desc: "No-app digital stamp cards for repeat customer visits & VIP perks." },
              { title: "Viral 1-Click Friend Referral", desc: "Direct referral engine rewarding customers who bring high-ticket friends." },
              { title: "Direct 0% Commission UPI", desc: "Zero platform cuts. Every rupee lands directly in your bank account." }
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-2xl bg-[#0e121b] border border-white/[0.08] flex items-start gap-3.5 hover:border-indigo-500/30 transition-all">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-white font-display">{item.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── ACTION SECTION ─── */}
        <div className="pt-12 max-w-xl mx-auto space-y-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full h-14 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <MessageCircle size={18} /> Claim VIP ₹9,999 Pass via WhatsApp <ArrowRight size={16} />
          </a>

          <p className="text-[11px] font-mono text-slate-500 text-center">
            🔒 Direct developer line. Instant activation within 24 hours. Zero subscription fees.
          </p>
        </div>
      </section>

      {/* ─── FLOATING VIP ACTION BUTTON ─── */}
      <div className="fixed bottom-6 right-6 z-50 animate-bounce">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="h-13 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-full flex items-center gap-2.5 shadow-2xl shadow-emerald-500/40 border border-emerald-400/30 hover:scale-105 transition-all"
        >
          <MessageCircle size={18} />
          <span>Claim VIP @{handle} Pass</span>
        </a>
      </div>

    </main>
  );
}
