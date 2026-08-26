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

  const whatsappMessage = `Hey Exorrhiza, I saw @${handle}'s post in the group. I want to claim a VIP Network pass for the ₹9,999 Growth Pack.`;
  const whatsappUrl = `https://wa.me/919638812047?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="min-h-screen bg-[#050508] text-slate-100 font-sans selection:bg-[#ccff00] selection:text-black relative overflow-x-hidden">
      
      {/* ─── AMBIENT VIP GLOW ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-[#ccff00]/10 via-purple-600/5 to-transparent blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-[#ccff00]/5 blur-[150px]" />
      </div>

      {/* ─── TOP VIP PROTOCOL BAR ─── */}
      <header className="sticky top-0 z-40 bg-[#050508]/85 backdrop-blur-2xl border-b border-white/[0.08] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-2xl bg-[#0c0e14] border border-[#ccff00]/30 flex items-center justify-center text-[#ccff00] font-bold text-xs shadow-inner">
              <Zap size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-extrabold text-sm tracking-tight font-display group-hover:text-[#ccff00] transition-colors">
                EXORRHIZA
              </span>
              <span className="text-[9px] font-mono text-[#ccff00] font-bold uppercase tracking-widest">
                VIP ALLOCATION GATEWAY
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/25 text-[#ccff00] text-xs font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse" />
              VIP INVITATION VERIFIED
            </span>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="h-9 px-4 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full flex items-center gap-1.5 shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all cursor-pointer"
            >
              <MessageCircle size={14} /> Claim Pass
            </a>
          </div>
        </div>
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-20 text-center space-y-8">
        
        {/* VIP Access Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] text-xs font-mono font-bold shadow-lg shadow-[#ccff00]/10 animate-pulse">
          <Sparkles size={14} className="text-[#ccff00]" />
          COMMUNITY PR DROP // @{handle.toUpperCase()} EXCLUSIVE
        </div>

        {/* Dynamic VIP Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white font-display tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Exclusive VIP Network Access: Get the exact Growth OS used by{" "}
          <span className="lime-accent-text">
            @{handle}
          </span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Zero-cloud, sub-second web architecture + 5 automated local growth engines designed to capture, close, and retain high-ticket clients on autopilot.
        </p>

        {/* ─── INFLUENCER REEL / PR SOCIAL PROOF CONTAINER ─── */}
        <div className="max-w-2xl mx-auto mt-10">
          <div className="relative rounded-3xl border border-white/15 bg-[#09090f]/90 backdrop-blur-2xl p-4 sm:p-6 shadow-2xl shadow-[#ccff00]/5 group overflow-hidden">
            
            {/* Ambient Corner Flare */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#ccff00]/15 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ccff00] via-emerald-400 to-teal-400 p-0.5">
                  <div className="w-full h-full bg-[#050508] rounded-full flex items-center justify-center font-black text-xs text-white">
                    {handle.slice(0, 2).toUpperCase()}
                  </div>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-white text-sm">@{handle}</span>
                    <Award size={13} className="text-[#ccff00]" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Instagram Creator & Founder</span>
                </div>
              </div>

              <span className="text-[10px] font-mono font-bold text-[#ccff00] bg-[#ccff00]/10 border border-[#ccff00]/25 px-2.5 py-1 rounded-lg">
                VERIFIED PARTNER
              </span>
            </div>

            {/* Reel Video Simulation / Embed Stage */}
            <div className="relative aspect-[9/12] sm:aspect-video rounded-2xl bg-[#050508] border border-white/10 flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />

              {/* Background Backdrop Texture */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.1)_0%,transparent_70%)]" />

              <div className="relative z-20 text-center space-y-4 px-6">
                <div className="w-16 h-16 rounded-full bg-[#ccff00]/20 border border-[#ccff00]/50 flex items-center justify-center text-[#ccff00] mx-auto shadow-xl shadow-[#ccff00]/20 group-hover:scale-110 transition-transform">
                  <Play size={24} className="fill-[#ccff00] translate-x-0.5" />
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
                <span className="text-[#ccff00] font-bold">EXORRHIZA OS</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── THE 5-ENGINE VIP ALLOCATION STACK ─── */}
        <div className="pt-16 max-w-4xl mx-auto text-left space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-[#ccff00] uppercase tracking-widest font-mono">Everything Included Under VIP Access</span>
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
              <div key={i} className="p-5 rounded-2xl bg-[#09090f] border border-white/[0.08] flex items-start gap-3.5 hover:border-[#ccff00]/30 transition-all shadow-md">
                <CheckCircle2 size={18} className="text-[#ccff00] shrink-0 mt-0.5" />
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
            className="w-full h-14 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(204,255,0,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <MessageCircle size={18} /> Claim VIP ₹9,999 Pass via WhatsApp <ArrowRight size={16} />
          </a>

          <p className="text-[11px] font-mono text-slate-500 text-center">
            🔒 Direct developer line. Instant activation within 24 hours. Zero subscription fees.
          </p>
        </div>
      </section>

      {/* ─── FLOATING VIP ACTION BUTTON ─── */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="h-13 px-6 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full flex items-center gap-2.5 shadow-[0_0_30px_rgba(204,255,0,0.4)] hover:scale-105 transition-all cursor-pointer"
        >
          <MessageCircle size={18} />
          <span>Claim VIP @{handle} Pass</span>
        </a>
      </div>

    </main>
  );
}
