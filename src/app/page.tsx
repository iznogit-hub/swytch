"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Terminal, ShieldCheck, CheckCircle2,
  Layout, Zap, Sparkles, Skull, Volume2, VolumeX,
  PlayCircle, Radar, Fingerprint, Globe, Database,
  Lock, Crosshair, Network,
  AlertTriangle,
  ChevronRight,
  Flame,
  Radio,
  Verified,
  Crown,
  Users,
  ArrowRight,
  ShoppingCart,
  Eye
} from "lucide-react";

import { cn } from "@/lib/utils";
import { HeroTicker, ClientLoginButton } from "@/components/landing-client";
import { HackerText } from "@/components/ui/hacker-text";
import { TransitionLink } from "@/components/ui/transition-link";

// Niche Data integrated directly for the Storefront
import { NICHE_DATA } from "@/lib/niche-data"; 

// Register GSAP Plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Helper to calculate the 20% discount on ₹19,999 items
const getDiscountedPrice = (price: number) => {
  if (price === 19999) return 15999; 
  return price;
};

// ────────────────────────────────────────────────
// ENHANCED CINEMATIC VIDEO COMPONENT
// ────────────────────────────────────────────────
function CinematicVideo({ src, className }: { src: string, className?: string }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className={cn("relative group overflow-hidden bg-black w-full h-full", className)}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        className="w-full h-full object-cover object-center scale-105"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      
      <button 
        onClick={toggleMute}
        className="absolute bottom-4 right-4 z-20 bg-black/70 backdrop-blur-lg border border-cyan-500/30 p-2 md:p-3 rounded-xl hover:bg-cyan-950/50 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
      >
        {isMuted ? <VolumeX size={16} className="text-white md:w-5 md:h-5" /> : <Volume2 size={16} className="text-cyan-400 animate-pulse md:w-5 md:h-5" />}
      </button>
    </div>
  );
}

// ────────────────────────────────────────────────
// MAIN LANDING COMPONENT
// ────────────────────────────────────────────────
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    // Random Glitch Effect
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);

    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      
      // Hero Text Entrance
      gsap.fromTo(".hero-title span", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );

      // Standard Vertical Chapter Reveals
      gsap.utils.toArray(".chapter-reveal").forEach((elem: any) => {
        gsap.fromTo(elem, 
          { y: 50, autoAlpha: 0, scale: 0.98 }, 
          { 
            y: 0, autoAlpha: 1, scale: 1, duration: 1, ease: "power3.out",
            scrollTrigger: {
              trigger: elem,
              start: "top 85%",
            }
          }
        );
      });

    }, containerRef);

    return () => {
        ctx.revert();
        clearInterval(glitchInterval);
    };
  }, []);

  return (
    <main ref={containerRef} className={cn(
        "bg-black text-white selection:bg-cyan-500 selection:text-black relative w-full overflow-x-hidden font-sans",
        glitch && "invert hue-rotate-180"
    )}>
      
      {/* 🌐 GLOBAL OVERLAYS (Cyberpunk/Noise Vibe) */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>
      
      {/* ─── CHAPTER 0: HERO ─── */}
      <section className="relative w-full min-h-[100svh] flex flex-col items-center justify-center overflow-hidden border-b border-cyan-500/20 py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <CinematicVideo src="/videos/Master5.mp4" className="w-full h-full opacity-60 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black pointer-events-none" />
        </div>

        {/* 🔴 LIVE INDICATOR */}
        <div className="absolute top-6 left-6 z-50 flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-cyan-600 rounded-md shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-pulse">
              <Radio size={16} className="text-black" />
              <span className="text-xs font-black tracking-widest text-black">LIVE NODE</span>
          </div>
        </div>

        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4 hidden md:block text-center">
          <div className="inline-flex items-center gap-4 px-8 py-3 bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-full shadow-[0_0_30px_rgba(6,182,212,0.15)]">
            <Terminal size={14} className="text-cyan-400 animate-pulse" />
            <HeroTicker />
            <div className="flex items-center gap-2 border-l border-white/10 pl-4 ml-2">
              <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_8px_#06b6d4]" />
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-black">System_Online</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl text-center px-4 mt-10 md:mt-0">
          <div className="flex items-center justify-center gap-3 px-5 py-1.5 border border-cyan-500/50 bg-cyan-950/30 w-fit mx-auto mb-8 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-cyan-300 uppercase font-black">Only 100 Slots Remaining</span>
          </div>

          <h1 className="hero-title text-6xl sm:text-8xl md:text-[11rem] font-black italic leading-[0.8] tracking-tighter uppercase font-orbitron relative mb-8">
            <span className="text-white block drop-shadow-2xl">BUILD YOUR</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-700 drop-shadow-[0_0_60px_rgba(6,182,212,0.4)] block">EMPIRE</span>
          </h1>

          <div className="space-y-6 mb-12">
            <p className="text-xl sm:text-2xl md:text-4xl font-black italic uppercase tracking-[0.15em] text-white drop-shadow-md px-2">
              The Link-In-Bio is <span className="text-cyan-600 line-through decoration-white">Dead</span>. <br className="hidden sm:block"/> <span className="text-cyan-400">Stand out as a Founder.</span>
            </p>
            <p className="text-xs sm:text-sm md:text-base font-mono text-cyan-100/60 uppercase tracking-widest leading-relaxed max-w-3xl mx-auto border-l-2 border-cyan-500/50 pl-6 bg-gradient-to-r from-cyan-950/40 to-transparent py-4 text-left backdrop-blur-sm">
              Stop renting space on standard platforms. We build high-end, custom websites for creators and brands. Join our network and dominate your market.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4">
            <ClientLoginButton label="INITIALIZE LINK" className="relative group h-16 px-12 text-sm bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] shadow-[0_0_40px_rgba(6,182,212,0.5)] transition-all uppercase rounded-xl w-full sm:w-auto overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
            </ClientLoginButton>
            <Link href="#intel" className="h-16 px-10 flex items-center justify-center border-2 border-cyan-500/30 hover:border-cyan-400 bg-black/60 backdrop-blur-xl text-cyan-400 hover:text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all w-full sm:w-auto group shadow-[0_0_20px_rgba(6,182,212,0.1)]">
              HOW_IT_WORKS <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 1: THE MANIFESTO ─── */}
      <section id="intel" className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 chapter-reveal relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest backdrop-blur-md">
              <Terminal size={12}/> Module 01
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black italic uppercase text-white font-orbitron leading-[0.85] tracking-tighter">Complete <span className="text-cyan-500">Control</span>. <br/> Zero Limits.</h2>
            
            <div className="space-y-4 font-mono">
              <div className="bg-black/60 backdrop-blur-xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded-2xl group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3 relative z-10">
                  <ShieldCheck size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 01. You Own Everything
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">We build fast Next.js websites that you own completely. No monthly fees, no hidden limits. Your brand, your rules.</p>
              </div>
              <div className="bg-black/60 backdrop-blur-xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded-2xl group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3 relative z-10">
                  <Layout size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 02. Custom Designs
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">A creator's page needs a different vibe than a software tool. Every website is perfectly designed for your specific audience, building instant trust.</p>
              </div>
              <div className="bg-black/60 backdrop-blur-xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded-2xl group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3 relative z-10">
                  <Zap size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 03. We Handle the Launch
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">No technical skills needed. Just give us your brand details in the dashboard, and our team handles domain linking, hosting, and making your site live.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.3)] border-2 border-cyan-500/40 chapter-reveal">
            <CinematicVideo src="/videos/Master3.mp4" />
            <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none z-20" />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-cyan-500 text-black font-black text-xs px-4 py-1.5 rounded uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.6)]">
                Secure Node
            </div>
          </div>

        </div>
      </section>

      {/* ─── CHAPTER 2: THE SYNDICATE ECOSYSTEM ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_rgba(6,182,212,1)]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <HackerText text="THE EXCLUSIVE NETWORK" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Buying a website gives you lifetime access to our private tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Feature 1: Global Comms */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-cyan-400 transition-all duration-500 chapter-reveal group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <div className="w-14 h-14 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Network size={24} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Live Member Chat</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Access our private global feed. Plan collaborations, share industry tips, and send Network Credits (CR) directly to other founders.
              </p>
              <div className="h-32 bg-black border border-cyan-500/30 rounded-xl p-4 relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                <div className="space-y-3 font-mono text-[9px] opacity-90">
                   <div className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">&gt; USER_01: Anyone working on an e-commerce brand?</div>
                   <div className="text-white/70">&gt; ADMIN: Launching the new store template now.</div>
                   <div className="text-emerald-400 font-bold drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">&gt; SYSTEM: 500 CR transferred successfully.</div>
                </div>
              </div>
            </div>

            {/* Feature 2: Threat Scanner */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-blue-500/50 transition-all duration-500 chapter-reveal group mt-0 lg:mt-8 shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]">
              <div className="w-14 h-14 bg-blue-950/50 border border-blue-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <Crosshair size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Competitor Speed Test</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Run our scanner on competitor websites. Find their weak spots, slow loading times, and outdated technology.
              </p>
              <div className="h-32 bg-black border border-blue-500/30 rounded-xl p-4 relative overflow-hidden flex items-center justify-center shadow-inner">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay animate-pulse" />
                 <div className="text-blue-400 font-mono text-[10px] tracking-widest text-center uppercase font-black drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]">
                   <AlertTriangle size={18} className="mx-auto mb-2" />
                   Analyzing Target Node
                 </div>
              </div>
            </div>

            {/* Feature 3: Dossier */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-cyan-400 transition-all duration-500 chapter-reveal group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <div className="w-14 h-14 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Fingerprint size={24} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">User Profile & Avatars</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Customize your profile dashboard. Spend earned credits in our store to unlock rare and premium avatar skins.
              </p>
              <div className="h-32 flex gap-3 overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                 <div className="w-20 h-full bg-black border-2 border-cyan-400 rounded-lg shrink-0 relative overflow-hidden shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                   <Image src="/avatars/boss_1.jpg" alt="Avatar" fill className="object-cover" />
                 </div>
                 <div className="w-20 h-full bg-black border border-white/20 rounded-lg shrink-0 relative overflow-hidden grayscale">
                   <Image src="/avatars/cyber_1.jpg" alt="Avatar" fill className="object-cover opacity-50" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 3: THE ARMORY (STOREFRONT) ─── */}
      <section className="relative w-full bg-transparent overflow-hidden border-b border-cyan-500/20 py-24 md:py-32 px-4 md:px-8 z-10">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="mb-16 chapter-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
                <Database size={12}/> Module 02
              </div>
              <h2 className="text-5xl sm:text-6xl md:text-8xl font-black italic uppercase text-white font-orbitron mb-2 tracking-tighter">Matrix <span className="text-cyan-500">Registry</span></h2>
              <p className="text-cyan-100/60 font-mono text-xs md:text-sm tracking-widest uppercase text-left">Choose your starting architecture. Limited nodes available.</p>
            </div>
            <div className="bg-cyan-950/30 border border-cyan-500/50 px-5 py-3 rounded-xl text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <Lock size={14} /> Encrypted Access Only
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any], i) => {
              const Icon = niche.icon;
              const isDiscounted = niche.basePrice === 19999;
              const currentPrice = getDiscountedPrice(niche.basePrice);

              return (
                <div key={i} className={`w-full bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-[2.5rem] flex flex-col group hover:border-cyan-400 transition-all duration-500 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:shadow-[0_0_60px_rgba(6,182,212,0.3)] chapter-reveal`}>
                  
                  {/* 🟢 16:9 VIDEO CONTAINER */}
                  <div className="relative w-full aspect-video overflow-hidden border-b border-cyan-500/20 shrink-0 bg-black">
                    <video 
                      src={niche.videoSrc} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-70 group-hover:opacity-100 mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    
                    {isDiscounted && (
                      <div className="absolute top-6 right-6 bg-cyan-600 text-black text-[10px] font-black px-4 py-2 rounded-lg uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.6)] flex items-center gap-2 z-30 animate-pulse">
                        <Zap size={14} /> FLASH OVERRIDE
                      </div>
                    )}

                    <div className={`absolute top-6 left-6 p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-cyan-500/50 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]`}>
                      <Icon size={28} />
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20">
                       <span className="bg-cyan-950/80 backdrop-blur-md px-3 py-1.5 rounded text-[9px] font-mono text-cyan-300 uppercase tracking-widest border border-cyan-500/40">Sector: {niche.category.split('/')[0]}</span>
                       <div className="text-right">
                          <div className="text-[10px] font-mono text-cyan-500/70 uppercase tracking-widest leading-none mb-1">Acquisition Cost</div>
                          <div className="text-3xl font-black italic text-white leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">₹{currentPrice.toLocaleString()}</div>
                       </div>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-8 flex-1 flex flex-col relative z-10">
                    <div className="mb-4">
                      <h4 className="text-3xl md:text-4xl font-black italic uppercase text-white tracking-tighter leading-none mb-2">{niche.label}</h4>
                      <p className="text-xs font-mono text-neutral-400 leading-relaxed line-clamp-2 uppercase tracking-wider">{niche.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-cyan-500/20">
                      <Link 
                        href={`/niche/${nicheId}/demo`}
                        className="flex items-center justify-center gap-3 h-14 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/10 hover:border-cyan-500/50 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                      >
                        <PlayCircle size={18} className="text-cyan-400" /> DATA STREAM
                      </Link>
                      <ClientLoginButton 
                        label="ACQUIRE NOW" 
                        variant="outline" 
                        className="h-14 text-[10px] border-cyan-500/50 text-cyan-400 hover:bg-cyan-600 hover:text-black hover:border-cyan-600 rounded-xl font-black tracking-widest transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]" 
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 4: ELITE SYNDICATE NODES ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
              <Crown size={12}/> Module 03
            </div>
            <HackerText text="ELITE SYNDICATE NODES" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Witness the architecture utilized by top network warlords.
            </p>
          </div>

          <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-[3rem] p-8 md:p-12 shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden chapter-reveal group">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-600/10 blur-[100px] rounded-full pointer-events-none transition-opacity group-hover:bg-pink-600/20" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Visual Side */}
                <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-[2rem] overflow-hidden border-2 border-pink-500/30 shadow-[0_0_30px_rgba(236,72,153,0.2)]">
                    <div className="absolute inset-0 bg-neutral-950">
                        <video src="/videos/naina.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 mix-blend-screen" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                        <div className="flex items-center gap-2 mb-2 drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">
                            <Verified className="text-pink-500" size={20} />
                            <span className="text-white font-black italic tracking-widest uppercase text-xl">@nonaberrry</span>
                        </div>
                        <span className="bg-pink-950/80 text-pink-400 border border-pink-500/50 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase shadow-[0_0_10px_rgba(236,72,153,0.3)]">Sector Warlord</span>
                    </div>
                </div>

                {/* Content Side */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-4 tracking-tighter drop-shadow-md">Naina's Network Empire</h3>
                        <p className="text-xs font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
                            See how one of our top ambassadors utilizes the Loyalties Network architecture to bypass algorithm restrictions, own her audience, and secure exclusive syndicate access.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-black/50 border border-white/10 p-5 rounded-2xl hover:border-pink-500/30 transition-colors">
                            <div className="text-pink-500 mb-2"><Users size={20} /></div>
                            <div className="text-2xl font-black text-white italic drop-shadow-md">Millions Wroldwide</div>
                            <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Community</div>
                        </div>
                        <div className="bg-black/50 border border-white/10 p-5 rounded-2xl hover:border-pink-500/30 transition-colors">
                            <div className="text-pink-500 mb-2"><Zap size={20} /></div>
                            <div className="text-2xl font-black text-white italic drop-shadow-md">99.9%</div>
                            <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Node Uptime</div>
                        </div>
                    </div>

                    <TransitionLink href="/naina" className="inline-flex h-16 px-10 items-center justify-center bg-pink-600 hover:bg-pink-500 text-white font-black italic uppercase tracking-[0.2em] rounded-2xl transition-all shadow-[0_0_30px_rgba(236,72,153,0.4)] w-full sm:w-auto relative overflow-hidden group/btn">
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
                        <span className="relative z-10 flex items-center gap-3 drop-shadow-md">
                            Infiltrate Naina's Node <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                    </TransitionLink>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 5: DEPLOYMENT PROTOCOL ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
              <Terminal size={12}/> Module 04
            </div>
            <HackerText text="DEPLOYMENT PROTOCOL" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm tracking-widest uppercase max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              The step-by-step process to initialize your node.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 chapter-reveal relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-0 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            {[
              { step: "01", title: "Select Architecture", desc: "Pick a website template from our store. A 15-minute timer will hold your spot." },
              { step: "02", title: "Transfer Funds", desc: "Scan the encrypted QR code, pay via UPI, and await system clearance." },
              { step: "03", title: "Configure Node", desc: "Access command center. Upload your assets and bind your custom domain." },
              { step: "04", title: "Go Live", desc: "System syncs your domain and deploys your Next.js application globally." },
            ].map((s, i) => (
              <div key={i} className="bg-black/80 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-3xl relative group hover:border-cyan-400 transition-all duration-300 z-10 shadow-[0_0_20px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]">
                <div className="w-16 h-16 bg-cyan-950/50 border border-cyan-400 rounded-2xl flex items-center justify-center text-xl font-black italic text-cyan-400 font-orbitron mb-6 shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-110 transition-transform">
                  {s.step}
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wide mb-3 italic">{s.title}</h3>
                <p className="text-[11px] font-mono text-neutral-400 leading-relaxed text-left uppercase tracking-wider">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="pt-24 md:pt-32 pb-16 bg-black relative px-4 md:px-8 text-center overflow-hidden z-10">
        <div className="absolute inset-0 pointer-events-none z-0">
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-cyan-600/10 blur-[150px] rounded-full mix-blend-screen" />
        </div>
        
        <div className="max-w-4xl mx-auto space-y-10 relative z-10 chapter-reveal">
          <div className="w-24 h-24 bg-black/80 backdrop-blur-xl border-2 border-cyan-500/50 flex items-center justify-center mx-auto rounded-3xl shadow-[0_0_40px_rgba(6,182,212,0.3)]">
              <Skull size={40} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          </div>
          
          <div>
            <h2 className="text-6xl md:text-9xl font-black italic uppercase text-white tracking-tighter font-orbitron leading-none mb-6 drop-shadow-2xl">
              Join The <br/><span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-cyan-700">Network</span>
            </h2>
            <p className="text-cyan-200/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-mono uppercase tracking-[0.2em] text-center border-y border-cyan-500/20 py-4">
              Get your custom website and join the community. Registrations are closing soon.
            </p>
          </div>

          <ClientLoginButton label="INITIALIZE LINK" className="relative group h-16 w-full sm:w-auto px-16 text-sm bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_40px_rgba(6,182,212,0.5)] overflow-hidden">
             <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
          </ClientLoginButton>
        </div>
      </footer>

      {/* FOOTER TICKER */}
      <div className="w-full bg-black/80 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-40 relative">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-sm font-black italic text-cyan-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                        LOYALTIES NETWORK DOMINATES THE GRID
                    </span>
                    <Flame size={16} className="text-blue-500" />
                    <span className="text-sm font-mono text-white/60">
                        JOIN THE REVOLUTION
                    </span>
                    <Skull size={16} className="text-cyan-700" />
                    <span className="text-sm font-black italic text-white uppercase tracking-widest">
                        DEPLOYMENT READY
                    </span>
                    <Flame size={16} className="text-cyan-400" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}