"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Zap, Bot, Sparkles, ArrowRight, CheckCircle2, 
  Layers, Lock, Play, ChevronRight, MapPin, 
  ShieldCheck, Globe, Star, Users, MessageCircle, 
  Compass, Radio, Crown, Cpu, Terminal, ArrowUpRight
} from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

// ─── 4-PHASE AI DISTRIBUTION PIPELINE DATA ───
const AI_PIPELINE_STAGES = [
  {
    step: "01",
    phase: "BUILD",
    badge: "100/100 SPEED",
    title: "Deploy Industry Frameworks",
    desc: "Instant provision of high-converting Next.js 16 frameworks tailored for 26+ local subcultures (Tattoo, Boba, Gym, Interior Design, Speakeasy).",
    actionLabel: "Explore 26+ Frameworks",
    actionLink: "/dashboard",
  },
  {
    step: "02",
    phase: "DIAGNOSE",
    badge: "0-COST RADAR",
    title: "Google Maps & Ad Audits",
    desc: "Automated real-time diagnostic reports analyzing mobile PageSpeed, schema errors, and Meta Ad Library status to generate proof-packed pitches.",
    actionLabel: "Trigger Live Audit",
    actionLink: "/dashboard",
  },
  {
    step: "03",
    phase: "DISTRIBUTE",
    badge: "ANTI-BAN JITTER",
    title: "Spintax & VIP PR Broadcast",
    desc: "Headless WhatsApp & Telegram outreach with 3-12 min human jitter delays and dynamic VIP PR gateways (/vip/[handle]) converting social proof into inbound clients.",
    actionLabel: "Launch PR Broadcaster",
    actionLink: "/overseer",
  },
  {
    step: "04",
    phase: "CLOSE & RETAIN",
    badge: "AUTONOMOUS CRM",
    title: "5 Growth Retention Engines",
    desc: "Offline-first invisible CRM that converts intent into ₹9,999 UPI payouts, digital stamp cards, and automated VIP review boosters on autopilot.",
    actionLabel: "Open Growth Engines",
    actionLink: "/dashboard",
  }
];

// ─── 1-CLICK AI ADVISOR PROMPT CHIPS ───
const ADVISOR_PROMPTS = [
  { label: "Close ₹15,000 Local Retainers", query: "How do I pitch local business owners without cold calling?" },
  { label: "Launch Cafe Loyalty Program", query: "What is the best WhatsApp loyalty setup for a cafe?" },
  { label: "Broadcast Influencer Reel", query: "How do I turn an Instagram Reel into group inbound leads?" },
  { label: "Overcome 'Too Expensive' Objection", query: "How to handle pricing pushback for local website build?" },
];

export default function LandingPage() {
  const { play } = useSfx();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#050508] text-slate-100 font-sans selection:bg-[#ccff00] selection:text-black relative overflow-x-hidden">
      
      {/* ─── AMBIENT BACKGROUND GLOWS ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-[#ccff00]/10 via-purple-600/5 to-transparent blur-[140px]" />
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-[#ccff00]/5 blur-[160px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/10 blur-[150px]" />
      </div>

      {/* ─── STICKY ADVISOR & SUPPORT ACTION ─── */}
      <Link 
        href="/advisor"
        className={cn(
          "fixed bottom-6 right-6 z-[100] bg-[#ccff00] hover:bg-[#d8ff33] text-black px-5 py-3 rounded-full shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:scale-105 active:scale-95 transition-all duration-300 group flex items-center gap-2.5 font-black text-xs cursor-pointer",
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}
      >
        <div className="w-2 h-2 rounded-full bg-black animate-pulse" />
        <Bot size={18} />
        <span>Ask AI Advisor</span>
      </Link>

      {/* ─── TOP NAVBAR ─── */}
      <header className="sticky top-0 z-50 px-6 py-4 flex justify-between items-center bg-[#050508]/85 backdrop-blur-2xl border-b border-white/[0.08]">
        <Link href="/" className="flex items-center gap-3 text-white font-bold text-lg cursor-pointer group">
          <div className="w-10 h-10 rounded-2xl bg-[#0c0e14] border border-[#ccff00]/30 flex items-center justify-center text-[#ccff00] shadow-[0_0_15px_rgba(204,255,0,0.15)] group-hover:scale-105 transition-transform">
            <Zap size={20} /> 
          </div>
          <div className="flex flex-col">
            <span className="font-display tracking-tight font-extrabold text-base leading-none text-white group-hover:text-[#ccff00] transition-colors">
              EXORRHIZA
            </span>
            <span className="text-[9px] text-[#ccff00] font-mono font-bold tracking-widest mt-1">BY LOYALTIES SPACE</span>
          </div>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-xs font-semibold text-slate-400">
          <Link href="/advisor" className="hover:text-[#ccff00] text-[#ccff00] font-mono flex items-center gap-1 transition-colors">
            <Bot size={14} /> AI Advisor
          </Link>
          <a href="#pipeline" className="hover:text-white transition-colors hidden md:block">Pipeline</a>
          <a href="#frameworks" className="hover:text-white transition-colors hidden md:block">Frameworks</a>
          <a href="#playbooks" className="hover:text-white transition-colors hidden md:block">Playbooks</a>
          <Link href="/vip/naina" className="hover:text-[#ccff00] transition-colors hidden sm:flex items-center gap-1 text-slate-300">
            <Crown size={12} className="text-[#ccff00]" /> VIP PR Drop
          </Link>
          
          <div className="h-4 w-px bg-white/10 hidden md:block" />
          <Link href="/auth/login" className="hover:text-white transition-colors hidden sm:block font-mono">Sign In</Link>
          <Link href="/dashboard" className="bg-[#ccff00] hover:bg-[#d8ff33] text-black px-5 py-2.5 rounded-full transition-all font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:scale-[1.02] active:scale-[0.98]">
            Access OS
          </Link>
        </nav>
      </header>

      {/* ─── HERO: THE AUTONOMOUS LOCAL GROWTH OS ─── */}
      <section className="relative pt-20 sm:pt-28 pb-16 px-6 flex flex-col items-center justify-center text-center z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-full text-xs font-bold text-[#ccff00] backdrop-blur-md">
            <Sparkles size={14} className="text-[#ccff00] animate-pulse" />
            <span>EXORRHIZA // AUTONOMOUS LOCAL BUSINESS INTELLIGENCE OS</span>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display leading-[1.1]">
              The Autonomous <span className="lime-accent-text">AI Growth Engine.</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-300 tracking-tight font-display">
              From Local Lead Discovery to ₹9,999 Closed Deals on Autopilot.
            </h2>
          </div>
          
          <p className="text-base sm:text-lg text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed pt-2">
            Zero-cloud automated diagnostic audits (Google PageSpeed + Meta Ads), intent-first Spintax outreach, safe anti-ban group distribution, and 5 retention growth engines.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full sm:w-auto">
            <Link href="/advisor" className="w-full sm:w-auto h-13 px-8 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full transition-all shadow-[0_0_30px_rgba(204,255,0,0.35)] flex items-center justify-center gap-2 group hover:scale-105 active:scale-95 cursor-pointer">
              <Bot size={18} /> Open 1-Click AI Advisor <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
            
            <Link 
              href="/niche/tattoo/demo"
              className="w-full sm:w-auto h-13 px-8 bg-[#09090f] hover:bg-white/[0.08] text-slate-200 hover:text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all border border-white/10 flex items-center justify-center gap-2 shadow-sm"
            >
              <Play size={16} className="text-[#ccff00] fill-[#ccff00]" /> Test Growth Simulator
            </Link>
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 max-w-3xl mx-auto border-t border-white/[0.08]">
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-white font-display">100/100</span>
              <p className="text-[11px] font-mono text-slate-400">Mobile PageSpeed</p>
            </div>
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-[#ccff00] font-display">₹0</span>
              <p className="text-[11px] font-mono text-slate-400">Cloud Subscriptions</p>
            </div>
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-white font-display">30-Day</span>
              <p className="text-[11px] font-mono text-slate-400">Idempotency Guard</p>
            </div>
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-[#ccff00] font-display">20+</span>
              <p className="text-[11px] font-mono text-slate-400">Active Playbooks</p>
            </div>
          </div>

        </div>
      </section>

      {/* ─── SECTION 2: THE 4-PHASE AI DISTRIBUTION PIPELINE ─── */}
      <section id="pipeline" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#ccff00] uppercase tracking-widest bg-[#ccff00]/10 border border-[#ccff00]/20 px-3.5 py-1.5 rounded-full font-mono">
            <Cpu size={14} /> End-to-End Execution Flow
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display">
            The 4-Phase AI Distribution Pipeline
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Everything is engineered directly into the operating system. Zero complex setup — click, customize, and execute.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AI_PIPELINE_STAGES.map((stage, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl bg-[#09090f] border border-white/[0.08] hover:border-[#ccff00]/40 transition-all flex flex-col justify-between space-y-6 shadow-xl group hover:scale-[1.02] duration-300"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold text-[#ccff00]">{stage.step} // {stage.phase}</span>
                  <span className="text-[10px] font-mono bg-white/[0.06] text-slate-300 px-2 py-0.5 rounded-md border border-white/10 font-bold">
                    {stage.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-display group-hover:text-[#ccff00] transition-colors">
                  {stage.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {stage.desc}
                </p>
              </div>

              <Link
                href={stage.actionLink}
                className="h-10 w-full rounded-full bg-white/[0.06] hover:bg-[#ccff00] text-slate-200 hover:text-black font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all border border-white/10"
              >
                <span>{stage.actionLabel}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 3: 1-CLICK AI ADVISOR PROMPT PREVIEW ─── */}
      <section className="py-20 px-6 max-w-6xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#09090f] via-[#0d0e17] to-[#09090f] border border-[#ccff00]/30 shadow-2xl shadow-[#ccff00]/5 flex flex-col lg:flex-row items-center gap-8 justify-between">
          <div className="space-y-4 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] text-[10px] font-mono uppercase tracking-widest font-bold">
              <Bot size={12} /> ZERO-TYPING COPILOT
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Consult the AURA AI Growth Architect
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              No need to prompt-engineer. Select your business domain and click preset tactical decision trees to diagnose conversion bottlenecks, review objection scripts, and generate instant Spintax outreach copy.
            </p>
            <div className="pt-2">
              <Link 
                href="/advisor" 
                className="inline-flex h-11 px-6 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full items-center gap-2 shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all cursor-pointer hover:scale-105"
              >
                Launch Fullscreen Advisor <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-96 space-y-3">
            <span className="text-xs font-mono uppercase text-slate-400 font-bold block">Instant Strategy Triggers:</span>
            {ADVISOR_PROMPTS.map((p, i) => (
              <Link 
                key={i} 
                href="/advisor"
                className="p-3.5 rounded-2xl bg-[#050508] border border-white/10 hover:border-[#ccff00]/50 transition-all flex items-center justify-between text-left group/chip shadow-md"
              >
                <span className="text-xs font-bold text-slate-300 group-hover/chip:text-[#ccff00] transition-colors font-display">
                  {p.label}
                </span>
                <ChevronRight size={14} className="text-slate-500 group-hover/chip:text-[#ccff00] group-hover/chip:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: VIP INFLUENCER SOCIAL PROOF GATEWAY ─── */}
      <section className="py-20 px-6 max-w-6xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0c0d15] to-[#08080d] border border-[#ccff00]/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] text-[10px] font-mono uppercase tracking-widest font-bold">
              <Crown size={12} /> INFLUENCER PR MULTIPLIER
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              VIP PR Gateways & Safe Group Broadcasting
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              When an influencer praises your brand, generate a dedicated dynamic route (<strong className="text-white">/vip/[handle]</strong>). Safe Spintax templates drop organic peer discovery copy into dozens of networking groups with randomized 3–12 min delays.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link 
                href="/vip/naina"
                className="h-10 px-5 rounded-full bg-white/[0.06] hover:bg-white/10 text-white font-bold text-xs flex items-center gap-1.5 border border-white/15 transition-all"
              >
                <ArrowUpRight size={14} className="text-[#ccff00]" /> Preview /vip/naina
              </Link>
              <Link 
                href="/overseer"
                className="h-10 px-6 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full flex items-center gap-1.5 shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all cursor-pointer hover:scale-105"
              >
                <Zap size={14} /> Open Broadcaster Cockpit
              </Link>
            </div>
          </div>

          <div className="w-full md:w-80 p-6 rounded-2xl bg-[#050508] border border-white/10 space-y-4 font-mono text-xs shadow-xl">
            <div className="flex justify-between items-center border-b border-white/[0.08] pb-2">
              <span className="text-slate-400">Target Influencer</span>
              <span className="text-[#ccff00] font-bold">@naina (800k)</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/[0.08] pb-2">
              <span className="text-slate-400">Active Groups</span>
              <span className="text-white font-bold">50+ Synced</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/[0.08] pb-2">
              <span className="text-slate-400">Safety Pacing</span>
              <span className="text-[#ccff00] font-bold">3–12m Jitter</span>
            </div>
            <div className="flex justify-between items-center text-emerald-400">
              <span>Risk Rating</span>
              <span className="font-bold">0.0% Anti-Ban</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER CTA ─── */}
      <section className="py-24 px-6 text-center border-t border-white/[0.08] relative z-10 bg-[#050508]/80">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
            Ready to Deploy Your <span className="lime-accent-text">Exorrhiza OS?</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Get instant access to all 26+ frameworks, diagnostic engines, and the zero-cloud distribution pipeline in under 60 seconds.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/dashboard"
              className="h-13 px-10 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full transition-all shadow-[0_0_30px_rgba(204,255,0,0.4)] flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Sparkles size={16} /> Enter Cockpit Now
            </Link>
            <Link 
              href="/advisor"
              className="h-13 px-8 bg-[#09090f] hover:bg-white/[0.08] text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all border border-white/10 flex items-center gap-2"
            >
              <Bot size={16} className="text-[#ccff00]" /> Explore AI Advisor
            </Link>
          </div>
        </div>
      </section>

      {/* ─── BOTTOM LEGAL / CREDITS BAR ─── */}
      <footer className="py-6 border-t border-white/[0.06] text-center text-xs font-mono text-slate-500 bg-[#030305]">
        <p>© 2026 Exorrhiza by Loyalties Space. Built with Next.js 16 SSR & Zero-Cloud Automation Architecture.</p>
      </footer>

    </div>
  );
}