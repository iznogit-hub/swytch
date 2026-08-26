"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Globe, ArrowRight, LayoutGrid, CheckCircle2, 
  BookOpen, LayoutTemplate, TrendingUp, Zap, Sparkles,
  Phone, Instagram, Users, Verified,
  Database, ShieldCheck, ArrowUpRight, Cpu, Layers,
  Compass, Play, Star, ChevronRight, MessageSquare,
  Bot, Award, Crown, Radar, Terminal, RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSfx } from "@/hooks/use-sfx";

const SHOWCASE_ARCHITECTURES = [
  { id: "ai_agency", title: "AI Automation Agency", category: "Tech & B2B", image: "/images/sectors/saas.png", price: "14,999", badge: "AI Powered" },
  { id: "esports", title: "Esports Org & Gaming", category: "Gaming", image: "/images/sectors/esports.png", price: "12,999", badge: "High FPS" },
  { id: "meme_merch", title: "Streetwear & Merch", category: "E-Commerce", image: "/images/sectors/clothing.png", price: "8,999", badge: "Direct UPI" },
  { id: "mech_keyboard", title: "Custom Keyboards", category: "E-Commerce", image: "/images/sectors/keyboard.png", price: "9,999", badge: "3D Specs" },
  { id: "dance", title: "Dance Studio & Academy", category: "Entertainment", image: "/images/sectors/dance.png", price: "7,999", badge: "Auto Booking" },
  { id: "musician", title: "Artist & Music Portfolio", category: "Music", image: "/images/sectors/music.png", price: "5,999", badge: "Media Player" },
  { id: "film_camera", title: "Wedding Photographers", category: "Photography", image: "/images/sectors/camera.png", price: "5,999", badge: "4K Showcase" },
  { id: "tattoo", title: "Tattoo Studio & Ink", category: "Local Business", image: "/images/sectors/tattoo.png", price: "6,999", badge: "Local SEO" },
];

const AI_PIPELINE_STAGES = [
  {
    step: "01",
    phase: "BUILD",
    title: "Sub-Second Next.js Container",
    desc: "100/100 Google PageSpeed mobile architectures. Pre-compiled zero-cloud templates with direct 0% commission UPI checkout.",
    badge: "100% Zero-Cloud",
    color: "from-blue-500 to-indigo-600",
    actionLink: "/niche/tattoo/demo",
    actionLabel: "Test Live Demo"
  },
  {
    step: "02",
    phase: "DIAGNOSE",
    title: "Free Automated God-Mode Audit",
    desc: "Autonomous diagnostic engine runs free Google PageSpeed + Meta Ad Library + Google review sentiment analysis on any local business.",
    badge: "100% Free APIs",
    color: "from-indigo-500 to-purple-600",
    actionLink: "/overseer",
    actionLabel: "View Diagnostic Engine"
  },
  {
    step: "03",
    phase: "DISTRIBUTE",
    title: "Spintax & Safe WhatsApp Dispatch",
    desc: "Headless Baileys Node daemon dispatches hyper-personalized diagnostic pitches with 3-7 min human jitter & 30-day anti-spam guard.",
    badge: "Anti-Ban Protection",
    color: "from-purple-500 to-pink-600",
    actionLink: "/overseer",
    actionLabel: "Open Outreach Cockpit"
  },
  {
    step: "04",
    phase: "CLOSE & RETAIN",
    title: "Autonomous LLM Closer + 5 Engines",
    desc: "Classifies inbound WhatsApp intent, serves live demo links, generates instant ₹9,999 Razorpay checkouts, and deploys 5 growth retention engines.",
    badge: "24/7 AI Closing",
    color: "from-emerald-500 to-teal-600",
    actionLink: "/advisor",
    actionLabel: "Ask AI Copilot"
  },
];

const TOP_PLAYBOOKS = [
  { id: "maps-dominator", title: "Google Maps Domination", category: "Local SEO", price: "₹49", image: "/images/playbooks/thumb (5).jpg", desc: "Local shops ko Google Maps pe #1 rank karwayein aur ₹15k-₹25k per client charge karein." },
  { id: "cafe-loyalties", title: "Cafe Loyalty Setup", category: "Local Business", price: "₹49", image: "/images/playbooks/thumb (3).jpg", desc: "Local cafes ke liye WhatsApp loyalty program banayein aur recurring retainers close karein." },
  { id: "cold-dm", title: "Outbound Lead Gen", category: "Client Acquisition", price: "₹49", image: "/images/playbooks/thumb (4).jpg", desc: "Value-first DMs se foreign clients close karein. High-ticket editing aur design deals." },
  { id: "meme-agency", title: "Meme Marketing Strategy", category: "Social Reach", price: "₹49", image: "/images/playbooks/thumb (2).jpg", desc: "Memes se brand banayein. Cult audience banakar promotions ke liye ₹10k-50k charge karein." },
];

export default function LandingPage() {
  const { play } = useSfx();
  const [mounted, setMounted] = useState(false);
  const [activePipelineStep, setActivePipelineStep] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-[#08090e] text-slate-100 font-sans overflow-x-hidden selection:bg-indigo-600 selection:text-white relative">
      
      {/* ─── AMBIENT BACKGROUND GLOWS ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-indigo-600/15 via-purple-600/5 to-transparent blur-[120px]" />
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/8 blur-[140px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 blur-[140px]" />
      </div>

      {/* ─── STICKY ADVISOR & SUPPORT ACTION ─── */}
      <Link 
        href="/advisor"
        className={cn(
          "fixed bottom-6 right-6 z-[100] bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 text-white px-5 py-3 rounded-full shadow-2xl hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300 group flex items-center gap-2.5 border border-indigo-400/40 font-bold text-xs",
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}
      >
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <Bot size={18} />
        <span>Ask AI Advisor</span>
      </Link>

      {/* ─── TOP NAVBAR ─── */}
      <header className="sticky top-0 z-50 px-6 py-4 flex justify-between items-center bg-[#08090e]/80 backdrop-blur-xl border-b border-white/[0.08]">
        <Link href="/" className="flex items-center gap-3 text-white font-bold text-lg cursor-pointer group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-inner group-hover:scale-105 transition-transform">
            <LayoutGrid size={20} /> 
          </div>
          <div className="flex flex-col">
            <span className="font-display tracking-tight font-extrabold text-base leading-none text-white">Loyalties Network</span>
            <span className="text-[10px] text-indigo-400 font-mono font-medium tracking-widest mt-1">AUTONOMOUS OS v3.2</span>
          </div>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-xs font-semibold text-slate-400">
          <Link href="/advisor" className="hover:text-indigo-300 text-indigo-400 font-mono flex items-center gap-1">
            <Bot size={14} /> AI Advisor
          </Link>
          <a href="#pipeline" className="hover:text-indigo-400 transition-colors hidden md:block">AI Pipeline</a>
          <a href="#frameworks" className="hover:text-indigo-400 transition-colors hidden md:block">Frameworks</a>
          <a href="#playbooks" className="hover:text-indigo-400 transition-colors hidden md:block">Playbooks</a>
          <Link href="/vip/naina" className="hover:text-pink-400 transition-colors hidden sm:flex items-center gap-1 text-pink-400">
            <Crown size={12} /> VIP PR Drop
          </Link>
          
          <div className="h-4 w-px bg-white/10 hidden md:block" />
          <Link href="/auth/login" className="hover:text-white transition-colors hidden sm:block">Sign In</Link>
          <Link href="/dashboard" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl transition-all font-semibold shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98]">
            Access Empire
          </Link>
        </nav>
      </header>

      {/* ─── HERO: THE AUTONOMOUS LOCAL GROWTH OS ─── */}
      <section className="relative pt-20 sm:pt-28 pb-16 px-6 flex flex-col items-center justify-center text-center z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-xs font-semibold text-indigo-300 backdrop-blur-md">
            <Sparkles size={14} className="text-indigo-400 animate-pulse" />
            <span>ZERO-CLOUD INTENT-FIRST LOCAL BUSINESS OPERATING SYSTEM</span>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display leading-[1.1]">
              The Autonomous <span className="aurora-accent-text">AI Growth Engine.</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-300 tracking-tight font-display">
              From Local Lead Discovery to ₹9,999 Closed Deals on Autopilot.
            </h2>
          </div>
          
          <p className="text-base sm:text-lg text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed pt-2">
            Free automated diagnostic audits (Google PageSpeed + Meta Ads), intent-first Spintax outreach, safe anti-ban WhatsApp dispatching, and 5 retention growth engines.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full sm:w-auto">
            <Link href="/advisor" className="w-full sm:w-auto h-13 px-8 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm rounded-xl transition-all shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 group hover:scale-105 active:scale-95">
              <Bot size={18} /> Open 1-Click AI Advisor <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
            
            <Link 
              href="/niche/tattoo/demo"
              className="w-full sm:w-auto h-13 px-8 bg-[#0e121b] hover:bg-white/[0.08] text-slate-200 hover:text-white font-semibold text-sm rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2"
            >
              <Play size={16} className="text-emerald-400 fill-emerald-400" /> Test Growth Simulator
            </Link>
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 max-w-3xl mx-auto border-t border-white/[0.08]">
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-white font-display">100/100</span>
              <p className="text-[11px] font-mono text-slate-400">Mobile PageSpeed</p>
            </div>
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-emerald-400 font-display">₹0</span>
              <p className="text-[11px] font-mono text-slate-400">Cloud SaaS Subscriptions</p>
            </div>
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-indigo-400 font-display">30-Day</span>
              <p className="text-[11px] font-mono text-slate-400">Idempotency Guard</p>
            </div>
            <div className="text-left space-y-0.5">
              <span className="text-2xl font-extrabold text-purple-400 font-display">20+</span>
              <p className="text-[11px] font-mono text-slate-400">Active Playbooks</p>
            </div>
          </div>

        </div>
      </section>

      {/* ─── SECTION 2: THE 4-PHASE AI DISTRIBUTION PIPELINE ─── */}
      <section id="pipeline" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full">
            <Cpu size={14} /> End-to-End Execution Flow
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display">
            The 4-Phase AI Distribution Pipeline
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Everything is engineered directly into the system. Zero complex setup — just click and execute.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AI_PIPELINE_STAGES.map((stage, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl bg-[#0e121b] border border-white/[0.08] hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-6 shadow-xl group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold text-indigo-400">{stage.step} // {stage.phase}</span>
                  <span className="text-[10px] font-mono bg-white/[0.06] text-slate-300 px-2 py-0.5 rounded-md border border-white/10">
                    {stage.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-display group-hover:text-indigo-300 transition-colors">
                  {stage.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {stage.desc}
                </p>
              </div>

              <Link
                href={stage.actionLink}
                className="h-10 w-full rounded-xl bg-white/[0.06] hover:bg-indigo-600 text-slate-200 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-white/10"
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
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0e121b] to-[#121724] border border-indigo-500/30 shadow-2xl shadow-indigo-500/10 flex flex-col lg:flex-row items-center gap-8 justify-between">
          <div className="space-y-4 max-w-xl text-left">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shrink-0">
                <Image src="/avatars/cyber_1.jpg" alt="AURA AI" fill className="object-cover" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider block">AURA // LOYALTIES AI</span>
                <span className="text-base font-extrabold text-white font-display">No Prompts Needed. 1-Click Options.</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Need guidance on closing a ₹15k SEO client, drafting an anti-bounce Spintax message, or handling the &quot;Too Expensive&quot; objection? Our built-in AI copilot provides instant decision paths and scripts.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Close ₹15k Local SEO",
                "Explain 5 Growth Engines",
                "Craft Tattoo Spintax Pitch",
                "Handle 'Too Expensive'",
              ].map((chip, i) => (
                <Link
                  key={i}
                  href="/advisor"
                  className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-indigo-600/30 text-indigo-300 text-[11px] font-mono border border-indigo-500/20 transition-colors"
                >
                  ⚡ {chip}
                </Link>
              ))}
            </div>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <Link
              href="/advisor"
              className="h-14 px-8 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/25 hover:scale-105 transition-all"
            >
              <Bot size={18} /> Launch AI Advisor Hub <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: SHOWCASE FRAMEWORKS ─── */}
      <section id="frameworks" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full">
            <Globe size={14} /> Live Niche Frameworks
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display">
            Sub-Second Niche Architectures
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Pre-compiled Next.js 16 templates tailored to specific high-ticket Indian verticals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHOWCASE_ARCHITECTURES.map((item) => (
            <div key={item.id} className="p-5 rounded-3xl bg-[#0e121b] border border-white/[0.08] hover:border-indigo-500/30 transition-all flex flex-col justify-between space-y-4 group">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">{item.category}</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">{item.badge}</span>
                </div>
                <h3 className="text-base font-bold text-white font-display">{item.title}</h3>
              </div>

              <div className="flex gap-2 pt-2 border-t border-white/[0.06]">
                <Link 
                  href={`/niche/${item.id}/demo`}
                  className="flex-1 h-9 rounded-xl bg-white/[0.06] hover:bg-white text-slate-200 hover:text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Play size={12} className="text-emerald-400 fill-emerald-400" /> Test Demo
                </Link>
                <Link
                  href="/auth/login"
                  className="h-9 px-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white font-bold text-xs flex items-center justify-center border border-indigo-500/30 transition-all"
                >
                  Deploy
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 5: STRATEGY PLAYBOOKS ─── */}
      <section id="playbooks" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full">
            <BookOpen size={14} /> Tactical Playbooks
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display">
            Interactive Growth Blueprints
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Tactical Q&A training that directly transitions into 1-click execution hooks inside your dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOP_PLAYBOOKS.map((pb) => (
            <div key={pb.id} className="p-6 rounded-3xl bg-[#0e121b] border border-white/[0.08] hover:border-indigo-500/30 transition-all flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-indigo-300 uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg block w-fit mb-3">
                  {pb.category}
                </span>
                <h3 className="text-base font-bold text-white font-display mb-2">{pb.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">{pb.desc}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                <span className="font-bold text-base text-emerald-400 font-display">{pb.price}</span>
                <Link 
                  href="/dashboard" 
                  className="bg-white/[0.06] hover:bg-indigo-600 text-slate-200 hover:text-white font-semibold text-xs px-4 py-2 rounded-xl transition-all border border-white/10"
                >
                  Unlock Guide
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <section className="py-24 px-6 relative z-10 border-t border-white/[0.08] bg-gradient-to-b from-[#08090e] to-[#0c101a]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-white">
            Ready To Launch Your Autonomous Empire?
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            Get your fast, custom website live in under 24 hours. Full developer support and AI Copilot guidance included.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/auth/login" className="h-13 px-10 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm rounded-xl transition-all shadow-xl shadow-indigo-500/25 flex items-center gap-2 hover:scale-105 active:scale-95">
              Get Started Now <ArrowRight size={16} />
            </Link>
            <Link href="/advisor" className="h-13 px-8 bg-[#0e121b] hover:bg-white/[0.08] text-slate-200 hover:text-white font-semibold text-sm rounded-xl transition-all border border-white/10 flex items-center gap-2">
              <Bot size={16} /> Explore AI Advisor
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-12 px-6 border-t border-white/[0.08] bg-[#06080d] text-center text-xs text-slate-500 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Globe size={18} className="text-indigo-400" />
          <span className="font-bold text-sm text-white font-display">Loyalties Network</span>
        </div>
        <p>
          EMPOWERING INDIAN ENTREPRENEURS & FOUNDERS. © {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  );
}