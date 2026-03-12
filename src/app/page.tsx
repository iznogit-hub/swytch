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
  ChevronRight
} from "lucide-react";

import { cn } from "@/lib/utils";
import { HeroTicker, ClientLoginButton } from "@/components/landing-client";
import { HackerText } from "@/components/ui/hacker-text";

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
        className="absolute bottom-4 right-4 z-20 bg-black/70 backdrop-blur-lg border border-cyan-500/30 p-2 md:p-3 rounded-xl hover:bg-cyan-950/50 transition-all"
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

  useEffect(() => {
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
          { y: 50, autoAlpha: 0, scale: 0.95 }, 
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

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-background text-white selection:bg-cyan-500 selection:text-black relative w-full overflow-x-hidden font-sans">
      
      {/* 🌐 GLOBAL ETHEREAL OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-40">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(6,182,212,0.05)_1px,transparent_1px)] [background-size:40px_40px] opacity-50" />
      </div>
      
      {/* ─── CHAPTER 0: HERO ─── */}
      <section className="relative w-full min-h-[100svh] flex flex-col items-center justify-center overflow-hidden border-b border-white/5 py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <CinematicVideo src="/videos/Master5.mp4" className="w-full h-full opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none" />
        </div>

        {/* Live Network Ticker */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4 hidden md:block">
          <div className="flex items-center justify-center gap-4 px-8 py-3 bg-black/60 backdrop-blur-xl border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.1)] rounded-full">
            <Terminal size={14} className="text-cyan-500 animate-pulse" />
            <HeroTicker />
            <div className="flex items-center gap-2 border-l border-white/10 pl-4 ml-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">Network Secure</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl text-center px-4 mt-10 md:mt-0">
          <div className="flex items-center justify-center gap-3 px-5 py-1.5 border border-red-500/30 bg-red-950/20 w-fit mx-auto mb-8 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(239,68,68,0.2)]">
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-red-400 uppercase font-bold">Batch 01: 100 Spots Remaining</span>
          </div>

          <h1 className="hero-title text-6xl sm:text-8xl md:text-[11rem] font-black leading-[0.85] tracking-tighter uppercase font-orbitron relative mb-8">
            <span className="text-white block drop-shadow-2xl">OWN YOUR</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-[0_0_60px_rgba(6,182,212,0.4)] block">EMPIRE</span>
          </h1>

          <div className="space-y-6 mb-12">
            <p className="text-xl sm:text-2xl md:text-4xl font-black uppercase tracking-[0.15em] text-white drop-shadow-md">
              Stop renting a link-in-bio. <br className="hidden sm:block"/> <span className="text-cyan-400">Start acting like a Founder.</span>
            </p>
            <p className="text-xs sm:text-sm md:text-base font-mono text-neutral-400 leading-relaxed max-w-3xl mx-auto border-l-2 border-cyan-500/50 pl-6 bg-gradient-to-r from-cyan-950/20 to-transparent py-4 text-left backdrop-blur-sm">
              We engineer bespoke, high-performance digital infrastructure for creators, syndicates, and hype brands. Claim your architecture, plug into the network, and dominate your sector.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4">
            <ClientLoginButton label="ENTER THE ARMORY" className="h-16 px-12 text-sm bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)] hover:-translate-y-1 transition-all uppercase rounded-xl w-full sm:w-auto" />
            <Link href="#intel" className="h-16 px-10 flex items-center justify-center border border-white/10 hover:border-cyan-500/50 bg-black/50 backdrop-blur-md text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl transition-all w-full sm:w-auto group">
              View Intel <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform text-cyan-500" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 1: THE MANIFESTO ─── */}
      <section id="intel" className="relative py-24 md:py-32 bg-black border-b border-white/5 px-4 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 chapter-reveal relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/30 border border-cyan-900/50 rounded-md text-[10px] font-mono text-cyan-500 uppercase tracking-widest">
              <Terminal size={12}/> Transmission 01
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-white font-orbitron leading-[0.9]">The Rented Web is <span className="text-red-500">Dead</span>.</h2>
            
            <div className="space-y-4 font-mono">
              <div className="bg-neutral-950/80 backdrop-blur-xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded-2xl group">
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3">
                  <ShieldCheck size={18} className="text-cyan-500 group-hover:scale-110 transition-transform"/> 01. True Ownership
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7">You have the audience, but you don't own the platform. We build a standalone, ultra-fast Next.js application that you completely control. No middlemen.</p>
              </div>
              <div className="bg-neutral-950/80 backdrop-blur-xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded-2xl group">
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3">
                  <Layout size={18} className="text-cyan-500 group-hover:scale-110 transition-transform"/> 02. Sector Specific
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7">A streetwear drop site needs different architecture than an AI Automation agency. We don't do generic templates. Every build is engineered for your specific subculture.</p>
              </div>
              <div className="bg-neutral-950/80 backdrop-blur-xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded-2xl group">
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3">
                  <Zap size={18} className="text-cyan-500 group-hover:scale-110 transition-transform"/> 03. Tactical Deployment
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7">No drag-and-drop builders. No technical headaches. Provide your brand assets through your Command Center, point your domain, and we deploy you to the edge.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.15)] border border-white/10 chapter-reveal">
            <CinematicVideo src="/videos/Master3.mp4" />
            <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none z-20" />
          </div>

        </div>
      </section>

      {/* ─── NEW: THE ECOSYSTEM (Showcasing Inside the App) ─── */}
      <section className="relative py-24 md:py-32 bg-neutral-950 border-b border-white/5 px-4 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <HackerText text="BEYOND THE ARCHITECTURE" className="text-3xl md:text-5xl font-black uppercase text-white font-orbitron mb-4" />
            <p className="text-neutral-400 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto">
              Buying a build grants you permanent access to the Founder's Network. 
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Feature 1: Global Comms */}
            <div className="bg-black border border-white/10 rounded-3xl p-8 flex flex-col hover:border-cyan-500/40 transition-colors chapter-reveal group">
              <div className="w-14 h-14 bg-cyan-950/30 border border-cyan-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Network size={24} className="text-cyan-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3">The Syndicate</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1">
                Access our highly-classified global chat. Coordinate drops, share intel, and wire Network Credits (CR) peer-to-peer to other verified founders.
              </p>
              <div className="h-32 bg-neutral-950 border border-white/5 rounded-xl p-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent z-10" />
                <div className="space-y-3 font-mono text-[9px] opacity-70">
                   <div className="text-cyan-400">&gt; GHOST_01: Anyone active in Tokyo?</div>
                   <div className="text-neutral-400">&gt; ARCHITECT: Deploying the e-commerce payload.</div>
                   <div className="text-emerald-400">&gt; SYSTEM: 500 CR transferred securely.</div>
                </div>
              </div>
            </div>

            {/* Feature 2: Threat Scanner */}
            <div className="bg-black border border-white/10 rounded-3xl p-8 flex flex-col hover:border-red-500/40 transition-colors chapter-reveal group mt-0 lg:mt-8">
              <div className="w-14 h-14 bg-red-950/20 border border-red-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Crosshair size={24} className="text-red-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3">Offensive Recon</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1">
                Utilize our Threat Scanner to ping competitor domains. Uncover their architectural flaws, legacy bloatware, and speed latencies.
              </p>
              <div className="h-32 bg-neutral-950 border border-white/5 rounded-xl p-4 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay animate-pulse" />
                 <div className="text-red-500 font-mono text-[10px] tracking-widest text-center">
                   <AlertTriangle size={16} className="mx-auto mb-2" />
                   TARGET VULNERABILITY DETECTED
                 </div>
              </div>
            </div>

            {/* Feature 3: Dossier */}
            <div className="bg-black border border-white/10 rounded-3xl p-8 flex flex-col hover:border-purple-500/40 transition-colors chapter-reveal group">
              <div className="w-14 h-14 bg-purple-950/20 border border-purple-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Fingerprint size={24} className="text-purple-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3">Identity Vault</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1">
                Customize your operative Dossier. Spend earned credits in the Black Market to unlock Mythic and Legendary network avatars.
              </p>
              <div className="h-32 flex gap-3 overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                 <div className="w-20 h-full bg-neutral-900 border-2 border-yellow-500/50 rounded-lg shrink-0 relative overflow-hidden shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                   <Image src="/avatars/boss_1.jpg" alt="Avatar" fill className="object-cover" />
                 </div>
                 <div className="w-20 h-full bg-neutral-900 border border-white/10 rounded-lg shrink-0 relative overflow-hidden grayscale">
                   <Image src="/avatars/cyber_1.jpg" alt="Avatar" fill className="object-cover" />
                 </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── CHAPTER 2: THE ARMORY (Storefront Grid) ─── */}
      <section className="relative w-full bg-black overflow-hidden border-b border-white/5 py-24 md:py-32 px-4 md:px-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-900/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="mb-16 chapter-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/30 border border-cyan-900/50 rounded-md text-[10px] font-mono text-cyan-500 uppercase tracking-widest mb-4">
                <Database size={12}/> Transmission 02
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-white font-orbitron mb-2">Digital Armory</h2>
              <p className="text-neutral-400 font-mono text-xs md:text-sm tracking-widest uppercase">Select your base architecture. Limited allocation.</p>
            </div>
            <div className="bg-red-950/20 border border-red-900/30 px-5 py-3 rounded-xl text-xs font-mono text-red-400 uppercase tracking-widest flex items-center gap-2">
              <Lock size={14} /> Only Verified Access Past This Point
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any], i) => {
              const Icon = niche.icon;
              const isDiscounted = niche.basePrice === 19999;
              const currentPrice = getDiscountedPrice(niche.basePrice);

              return (
                <div key={i} className={`w-full bg-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-[2rem] flex flex-col group hover:${niche.borderColor} transition-all duration-500 relative overflow-hidden shadow-xl chapter-reveal`}>
                  
                  {/* Image Header */}
                  <div className="relative w-full h-48 overflow-hidden border-b border-white/5 shrink-0">
                    <Image 
                      src={niche.imageSrc} 
                      alt={niche.label} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                    
                    <div className={`absolute bottom-4 left-6 p-3 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 ${niche.textColor} group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon size={24} />
                    </div>

                    <div className={`absolute -top-10 -right-10 w-40 h-40 ${niche.glowColor} blur-[80px] opacity-10 group-hover:opacity-40 transition-opacity`} />
                  </div>

                  {/* Content Body */}
                  <div className="p-6 md:p-8 flex-1 flex flex-col relative z-10">
                    <div className="mb-6">
                      <h4 className="text-xl md:text-2xl font-black uppercase text-white leading-none tracking-wide mb-1.5">{niche.label}</h4>
                      <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-[0.2em]">{niche.category}</span>
                    </div>
                    
                    <p className="text-xs font-mono text-neutral-400 mb-8 flex-1 leading-relaxed">{niche.description}</p>
                    
                    {/* Features List */}
                    <div className="bg-black/50 border border-white/5 rounded-xl p-4 mb-8">
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-[0.2em] mb-3 block">Included Modules:</span>
                      <ul className="space-y-2.5">
                        {niche.features.map((feature: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-3 text-[10px] md:text-xs font-mono text-neutral-300">
                            <CheckCircle2 size={14} className={`${niche.textColor} shrink-0 mt-0.5`} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer / Actions */}
                    <div className="flex flex-col gap-5 mt-auto pt-6 border-t border-white/5">
                      <div>
                        <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Acquisition Cost</div>
                        {isDiscounted ? (
                          <div className="flex items-end gap-3">
                            <span className="text-sm font-mono text-neutral-500 line-through mb-0.5">₹{niche.basePrice.toLocaleString()}</span>
                            <span className="text-2xl md:text-3xl font-black text-emerald-400 leading-none">₹{currentPrice.toLocaleString()}</span>
                          </div>
                        ) : (
                          <div className="text-2xl md:text-3xl font-black text-white leading-none">₹{currentPrice.toLocaleString()}</div>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <Link 
                          href={`/niche/${nicheId}/demo`}
                          className="flex items-center justify-center gap-2 h-12 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-colors shadow-inner"
                        >
                          <PlayCircle size={16} /> Live Demo
                        </Link>
                        <ClientLoginButton 
                          label="CLAIM TICKET" 
                          variant="outline" 
                          className="h-12 text-[10px] border-cyan-500/50 text-cyan-400 hover:bg-cyan-950/30 hover:text-white rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 3: THE DEPLOYMENT PROCESS ─── */}
      <section className="relative py-24 md:py-32 bg-neutral-950 border-b border-white/5 px-4 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <HackerText text="DEPLOYMENT PROTOCOL" className="text-3xl md:text-5xl font-black uppercase text-white font-orbitron mb-4" />
            <p className="text-neutral-400 font-mono text-xs md:text-sm tracking-widest uppercase max-w-2xl mx-auto">
              From acquisition to a live Vercel edge deployment in under 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 chapter-reveal relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent z-0" />

            {[
              { step: "01", title: "Acquire Architecture", desc: "Select your niche from the armory. A timer locks your ticket." },
              { step: "02", title: "Secure Funds", desc: "Scan the QR, wire the build fee via UPI, and submit UTR for clearance." },
              { step: "03", title: "Command Sync", desc: "Access the Dossier. Provide brand assets and point your DNS." },
              { step: "04", title: "Edge Deployment", desc: "We link your domain and deploy the app globally via Vercel." },
            ].map((s, i) => (
              <div key={i} className="bg-black border border-white/5 p-8 rounded-3xl relative group hover:border-cyan-500/40 transition-all z-10 shadow-lg">
                <div className="w-16 h-16 bg-cyan-950/20 border border-cyan-900/50 rounded-2xl flex items-center justify-center text-xl font-black text-cyan-500 font-orbitron mb-6 shadow-inner group-hover:scale-110 transition-transform">
                  {s.step}
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wide mb-3">{s.title}</h3>
                <p className="text-xs font-mono text-neutral-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-24 md:py-32 bg-black relative px-4 md:px-8 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[300px] bg-cyan-600/10 blur-[150px] rounded-full" />
        </div>
        
        <div className="max-w-4xl mx-auto space-y-10 relative z-10 chapter-reveal">
          <div className="w-20 h-20 bg-neutral-950 border border-white/10 flex items-center justify-center mx-auto rounded-3xl shadow-2xl">
              <Skull size={36} className="text-white opacity-80" />
          </div>
          
          <div>
            <h2 className="text-5xl md:text-8xl font-black uppercase text-white tracking-tighter font-orbitron leading-none mb-6">
              Enter The <br/><span className="text-cyan-400">Syndicate</span>
            </h2>
            <p className="text-neutral-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-mono uppercase tracking-[0.1em]">
              The era of generic SaaS subscriptions is over. Secure your custom infrastructure before Batch 01 closes.
            </p>
          </div>

          <ClientLoginButton label="INITIATE UPLINK" className="h-16 w-full sm:w-auto px-16 text-sm bg-white hover:bg-neutral-200 text-black font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]" />
          
          <div className="pt-24 text-[9px] font-mono text-neutral-600 tracking-[0.4em] uppercase border-t border-white/5 mt-16">
            © 2026 LOYALTIES NETWORK // BATCH 01 CLASSIFIED
          </div>
        </div>
      </footer>
    </main>
  );
}