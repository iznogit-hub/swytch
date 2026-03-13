"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image"; 
import { 
  Instagram, Crown, ArrowRight, Zap, Globe, 
  Skull, Flame, Trophy, Users, Radio, MessageCircle,
  Diamond, Play, Verified, Heart, ShieldCheck, Layout, Network, Code2
} from "lucide-react";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import { TransitionLink } from "@/components/ui/transition-link";
import { useSfx } from "@/hooks/use-sfx";
import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";
import VideoStage from "@/components/canvas/video-stage";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- AMBASSADOR INTEL ---
const AMBASSADOR = {
  name: "NAINA", 
  handle: "@nonaberrry", 
  role: "SYNDICATE AMBASSADOR",
  sector: "ALPHA_NODE",
  discountCode: "NAINA20",
  stats: {
    reach: "Millions Globally",
    uptime: "99.9%",
    rank: "ELITE TIER",
    networkVal: "₹1.2M",
  }
};

const INITIAL_CHAT = [
  { user: "RECRUIT_47", msg: "NAINA'S NEW WEBSITE ARCHITECTURE LOOKS INSANE 🔥", color: "text-white" },
  { user: "SHADOW_UNIT", msg: "HOW DO I CLAIM THE 20% OFF???", color: "text-yellow-400" },
  { user: "NEON_VIPER", msg: "JUST DITCHED WORDPRESS FOR THIS. NEVER LOOKING BACK.", color: "text-emerald-400 font-bold" },
  { user: "GRID_RUNNER", msg: "NEXT.JS SPEEDS ARE UNREAL 🚀", color: "text-cyan-400" },
  { user: "VOID_WALKER", msg: "JOINED THE SYNDICATE! LFG", color: "text-pink-400 font-bold" },
];

export default function AmbassadorProfilePage() {
  const { play } = useSfx();
  const [liveViewers, setLiveViewers] = useState(8402);
  const [chat, setChat] = useState(INITIAL_CHAT);
  const [glitch, setGlitch] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 1. LIVE SIMULATION
  useEffect(() => {
    // Viewers Fluctuation
    const viewerInterval = setInterval(() => {
      setLiveViewers(prev => prev + Math.floor(Math.random() * 30) - 10);
    }, 2000);

    // Chat Spam
    const chatInterval = setInterval(() => {
      const newMsg = {
        user: `UNIT_${Math.floor(Math.random() * 9999)}`,
        msg: ["LOADS SO FAST 🚀", `USING CODE ${AMBASSADOR.discountCode} RN`, "NO MORE RENTING SPACE", "JOIN THE NETWORK", "W", "100% OWNERSHIP = FREEDOM"][Math.floor(Math.random() * 6)],
        color: Math.random() > 0.8 ? "text-cyan-400" : "text-white/80"
      };
      setChat(prev => [...prev.slice(-15), newMsg]); 
      
      // Auto-scroll
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 1200);

    // Random Glitch
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.1) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);

    return () => {
      clearInterval(viewerInterval);
      clearInterval(chatInterval);
      clearInterval(glitchInterval);
    };
  }, []);

  return (
    <main className={cn(
        "relative min-h-screen bg-black text-white font-sans overflow-x-hidden flex flex-col selection:bg-cyan-500 selection:text-black",
        glitch && "invert hue-rotate-180"
    )}>
      
      {/* 📽️ BACKGROUND VIDEO STAGE */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         {/* Naina's Background Video */}
         <VideoStage src="/videos/naina.mp4" overlayOpacity={0.7} />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/90" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
         {/* Cyan/Pink glows to match the aesthetic */}
         <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-pink-600/10 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      {/* 🔴 LIVE INDICATOR */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-cyan-600 rounded-md shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-pulse">
            <Radio size={16} className="text-black" />
            <span className="text-xs font-black tracking-widest text-black">ONLINE</span>
        </div>
        <div className="px-4 py-2 bg-black/60 backdrop-blur-md rounded-md border border-white/10 flex items-center gap-2">
            <Users size={16} className="text-cyan-400" />
            <span className="text-xs font-mono font-bold text-white">{liveViewers.toLocaleString()}</span>
        </div>
      </div>

      {/* 📱 CHAT OVERLAY (Desktop) */}
      <div className="fixed bottom-32 left-6 z-40 w-80 h-72 hidden md:flex flex-col justify-end mask-gradient-b pointer-events-none">
         <div ref={scrollRef} className="overflow-hidden space-y-2 pb-2 h-full flex flex-col justify-end">
            {chat.map((c, i) => (
                <div key={i} className="text-xs font-mono bg-black/50 backdrop-blur-md p-2.5 rounded-lg border border-white/5 animate-in slide-in-from-left-4 fade-in shadow-lg">
                    <span className="opacity-50 mr-2">{c.user}:</span>
                    <span className={c.color}>{c.msg}</span>
                </div>
            ))}
         </div>
      </div>

      {/* 👑 HERO CONTENT */}
      <section className="relative z-30 flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center border-b border-cyan-500/20">
        
        {/* AVATAR RING */}
        <div className="relative mb-8 group">
            <div className="absolute inset-0 bg-cyan-500 blur-[60px] opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full p-2 border-4 border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.5)]">
                <div className="w-full h-full rounded-full overflow-hidden relative bg-black">
                    <video 
                        src="/videos/naina.mp4" 
                        autoPlay 
                        loop 
                        muted 
                        playsInline 
                        className="w-full h-full object-cover mix-blend-screen opacity-90 group-hover:scale-105 transition-transform duration-700"
                    />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black font-black text-xs px-4 py-1.5 rounded uppercase tracking-widest flex items-center gap-1 shadow-[0_0_15px_rgba(250,204,21,0.6)]">
                    <Crown size={14} /> Founder
                </div>
            </div>
        </div>

        {/* IDENTITY */}
        <div className="space-y-4 mb-12">
            <div className="flex items-center justify-center gap-2 text-cyan-400 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
                <Verified size={24} className="fill-cyan-500 text-black" />
                <HackerText text={AMBASSADOR.handle} className="text-xl md:text-2xl font-mono tracking-widest uppercase" />
            </div>
            <h1 className="text-6xl md:text-9xl font-black italic uppercase leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-200 drop-shadow-2xl">
                {AMBASSADOR.name}
            </h1>
            <p className="text-sm md:text-xl font-mono text-cyan-200/80 uppercase tracking-[0.2em] bg-black/40 backdrop-blur-md px-6 py-2 rounded-full inline-block border border-cyan-500/30">
                {AMBASSADOR.role} • {AMBASSADOR.sector}
            </p>
        </div>

        {/* STATS ROW */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mb-16 relative z-10">
            {[
                { label: "Community", val: AMBASSADOR.stats.reach, icon: <Globe size={16} /> },
                { label: "Node Uptime", val: AMBASSADOR.stats.uptime, icon: <Zap size={16} /> },
                { label: "Clearance", val: AMBASSADOR.stats.rank, icon: <ShieldCheck size={16} /> },
                { label: "Network TVL", val: AMBASSADOR.stats.networkVal, icon: <Diamond size={16} /> },
            ].map((stat, i) => (
                <div key={i} className="bg-black/60 border border-cyan-500/20 backdrop-blur-xl p-5 rounded-2xl flex flex-col items-center justify-center hover:border-cyan-400 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.1)] group">
                    <div className="text-cyan-400 mb-2 group-hover:scale-110 transition-transform">{stat.icon}</div>
                    <div className="text-2xl md:text-4xl font-black italic text-white drop-shadow-md">{stat.val}</div>
                    <div className="text-[9px] font-mono text-cyan-200/50 uppercase tracking-widest">{stat.label}</div>
                </div>
            ))}
        </div>

        {/* ACTION MATRIX WITH DISCOUNT AFFILIATE PITCH */}
        <div className="flex flex-col items-center w-full max-w-2xl gap-6">
            
            {/* Discount Banner Alert */}
            <div className="w-full bg-cyan-950/40 border border-cyan-500/50 text-cyan-400 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-center gap-3 animate-pulse shadow-[0_0_30px_rgba(6,182,212,0.2)] backdrop-blur-md">
                <Zap size={20} className="drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]" /> 
                <span className="text-sm md:text-base font-black uppercase tracking-widest italic">
                  Use Code <span className="bg-cyan-500 text-black px-2 py-0.5 rounded mx-1">{AMBASSADOR.discountCode}</span> For 20% Off All Nodes
                </span>
            </div>

            <div className="flex flex-col md:flex-row gap-4 w-full">
                <MagneticWrapper className="flex-1">
                    <TransitionLink 
                        href={`/auth/signup?ref=${AMBASSADOR.discountCode}`}
                        onClick={() => play("success")}
                        className="group relative w-full h-20 bg-cyan-600 hover:bg-cyan-500 flex items-center justify-center gap-4 overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(6,182,212,0.4)] transition-all border border-cyan-400"
                    >
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
                        <span className="text-xl md:text-2xl font-black italic uppercase tracking-widest text-black relative z-10 drop-shadow-md">
                            Build Your Empire
                        </span>
                        <ArrowRight size={28} className="text-black relative z-10 group-hover:translate-x-2 transition-transform" />
                    </TransitionLink>
                </MagneticWrapper>

                <MagneticWrapper className="w-full md:w-auto">
                    <button 
                        onClick={() => window.open(`https://www.instagram.com/${AMBASSADOR.handle.replace('@', '')}`, '_blank')}
                        className="w-full md:w-24 h-20 bg-black/60 border-2 border-cyan-500/30 hover:border-cyan-400 flex items-center justify-center rounded-2xl backdrop-blur-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.1)] group"
                    >
                        <Instagram size={28} className="text-cyan-400 group-hover:scale-110 transition-transform drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]" />
                    </button>
                </MagneticWrapper>
            </div>
        </div>

      </section>

      {/* 🚀 SECONDARY LANDING PAGE: THE LOYALTIES PITCH */}
      <section className="relative z-30 w-full max-w-6xl mx-auto px-6 py-32 flex flex-col items-center">
         
         <div className="text-center mb-16">
            <HackerText text="WHY I MOVED TO THE NETWORK" className="text-3xl md:text-5xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-500 mb-4 font-orbitron drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-3xl mx-auto text-center border-b border-cyan-500/20 pb-4">
               Stop renting space on Web2. I build my digital real estate on the Loyalties Network. Here is why you should too.
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {/* Feature 1 */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-500 p-8 rounded-3xl group shadow-[0_0_30px_rgba(6,182,212,0.05)]">
               <div className="w-14 h-14 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:scale-110 transition-transform">
                  <Code2 size={24} className="text-cyan-400" />
               </div>
               <h3 className="text-xl font-black text-white uppercase tracking-widest mb-3 italic">Custom Next.js Nodes</h3>
               <p className="text-[11px] font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
                  No more cheap link-in-bios or bloated WordPress templates. Get a high-end, custom-coded architecture deployed directly to global edge servers.
               </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-500 p-8 rounded-3xl group shadow-[0_0_30px_rgba(6,182,212,0.05)]">
               <div className="w-14 h-14 bg-emerald-950/50 border border-emerald-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform">
                  <ShieldCheck size={24} className="text-emerald-400" />
               </div>
               <h3 className="text-xl font-black text-white uppercase tracking-widest mb-3 italic">Total Sovereignty</h3>
               <p className="text-[11px] font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
                  Algorithms change. Platforms ban users. When you own a node on this network, you own the code, the domain, and your audience data. Zero platform risk.
               </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-500 p-8 rounded-3xl group shadow-[0_0_30px_rgba(6,182,212,0.05)]">
               <div className="w-14 h-14 bg-purple-950/50 border border-purple-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(168,85,247,0.3)] group-hover:scale-110 transition-transform">
                  <Network size={24} className="text-purple-400" />
               </div>
               <h3 className="text-xl font-black text-white uppercase tracking-widest mb-3 italic">The Founder Syndicate</h3>
               <p className="text-[11px] font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
                  It's not just hosting. Acquiring a site grants you access to the private Founders Network ledger—allowing direct networking and peer-to-peer credit transfers.
               </p>
            </div>
         </div>

         <div className="mt-20">
            <TransitionLink 
                href={`/auth/signup?ref=${AMBASSADOR.discountCode}`}
                className="group relative inline-flex h-16 px-12 items-center justify-center bg-cyan-600 text-black font-black italic uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:bg-cyan-500 transition-all"
            >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite] rounded-2xl" />
                <span className="relative z-10 flex items-center gap-3">
                   Claim Your 20% Discount <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
            </TransitionLink>
         </div>
      </section>

      {/* FOOTER TICKER */}
      <div className="fixed bottom-0 w-full bg-cyan-950/80 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-50">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-sm font-black italic text-cyan-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
                        {AMBASSADOR.name} DOMINATES THE GRID
                    </span>
                    <Flame size={16} className="text-yellow-500" />
                    <span className="text-sm font-mono text-white/60">
                        20% DISCOUNT ACTIVE FOR RECRUITS // CODE: {AMBASSADOR.discountCode}
                    </span>
                    <Skull size={16} className="text-white/40" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}