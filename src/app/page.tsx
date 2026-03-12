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

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-background text-white selection:bg-cyan-500 selection:text-black relative w-full overflow-x-hidden font-sans">
      
      {/* 🌐 GLOBAL OVERLAYS */}
      <div className="fixed inset-0 pointer-events-none z-40">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.12] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(6,182,212,0.05)_1px,transparent_1px)] [background-size:40px_40px] opacity-40" />
      </div>
      
      {/* ─── CHAPTER 0: HERO ─── */}
      <section className="relative w-full min-h-[100svh] flex flex-col items-center justify-center overflow-hidden border-b border-white/5 py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <CinematicVideo src="/videos/Master5.mp4" className="w-full h-full opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none" />
        </div>

        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4 hidden md:block text-center">
          <div className="inline-flex items-center gap-4 px-8 py-3 bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-full">
            <Terminal size={14} className="text-cyan-500 animate-pulse" />
            <HeroTicker />
            <div className="flex items-center gap-2 border-l border-white/10 pl-4 ml-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-black">System_Online</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl text-center px-4 mt-10 md:mt-0">
          <div className="flex items-center justify-center gap-3 px-5 py-1.5 border border-red-500/30 bg-red-950/20 w-fit mx-auto mb-8 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(239,68,68,0.2)]">
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-red-400 uppercase font-black">Only 100 Slots Remaining</span>
          </div>

          <h1 className="hero-title text-6xl sm:text-8xl md:text-[11rem] font-black leading-[0.85] tracking-tighter uppercase font-orbitron relative mb-8">
            <span className="text-white block drop-shadow-2xl">BUILD YOUR</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 drop-shadow-[0_0_60px_rgba(6,182,212,0.4)] block">EMPIRE</span>
          </h1>

          <div className="space-y-6 mb-12">
            <p className="text-xl sm:text-2xl md:text-4xl font-black uppercase tracking-[0.15em] text-white drop-shadow-md px-2">
              The Link-In-Bio is <span className="text-red-600">Dead</span>. <br className="hidden sm:block"/> <span className="text-cyan-400">Stand out as a Founder.</span>
            </p>
            <p className="text-xs sm:text-sm md:text-base font-mono text-neutral-400 leading-relaxed max-w-3xl mx-auto border-l-2 border-cyan-500/50 pl-6 bg-gradient-to-r from-cyan-950/20 to-transparent py-4 text-left backdrop-blur-sm">
              Stop renting space on standard platforms. We build high-end, custom websites for creators and brands. Join our network and dominate your market.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4">
            <ClientLoginButton label="GET STARTED NOW" className="h-16 px-12 text-sm bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:-translate-y-1 transition-all uppercase rounded-xl w-full sm:w-auto" />
            <Link href="#intel" className="h-16 px-10 flex items-center justify-center border border-white/10 hover:border-cyan-500/50 bg-black/50 backdrop-blur-md text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all w-full sm:w-auto group">
              HOW_IT_WORKS <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform text-cyan-500" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 1: THE MANIFESTO ─── */}
      <section id="intel" className="relative py-24 md:py-32 bg-background border-b border-white/5 px-4 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 chapter-reveal relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/30 border border-cyan-900/50 rounded-md text-[10px] font-mono text-cyan-500 uppercase tracking-widest">
              <Terminal size={12}/> Module 01
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-white font-orbitron leading-[0.9]">Complete <span className="text-cyan-500">Control</span>. <br/> Zero Limits.</h2>
            
            <div className="space-y-4 font-mono">
              <div className="bg-neutral-950/80 backdrop-blur-xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded-2xl group shadow-xl">
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3">
                  <ShieldCheck size={18} className="text-cyan-500 group-hover:scale-110 transition-transform"/> 01. You Own Everything
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7">We build fast Next.js websites that you own completely. No monthly fees, no hidden limits. Your brand, your rules.</p>
              </div>
              <div className="bg-neutral-950/80 backdrop-blur-xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded-2xl group shadow-xl">
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3">
                  <Layout size={18} className="text-cyan-500 group-hover:scale-110 transition-transform"/> 02. Custom Designs
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7">A creator's page needs a different vibe than a software tool. Every website is perfectly designed for your specific audience, building instant trust.</p>
              </div>
              <div className="bg-neutral-950/80 backdrop-blur-xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded-2xl group shadow-xl">
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3">
                  <Zap size={18} className="text-cyan-500 group-hover:scale-110 transition-transform"/> 03. We Handle the Launch
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7">No technical skills needed. Just give us your brand details in the dashboard, and our team handles domain linking, hosting, and making your site live.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.15)] border border-white/10 chapter-reveal">
            <CinematicVideo src="/videos/Master3.mp4" />
            <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none z-20" />
          </div>

        </div>
      </section>

      {/* ─── CHAPTER 2: THE SYNDICATE ECOSYSTEM ─── */}
      <section className="relative py-24 md:py-32 bg-neutral-950 border-b border-white/5 px-4 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <HackerText text="THE EXCLUSIVE NETWORK" className="text-3xl md:text-5xl font-black uppercase text-white font-orbitron mb-4" />
            <p className="text-neutral-400 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center">
              Buying a website gives you lifetime access to our private tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Feature 1: Global Comms */}
            <div className="bg-black border border-white/10 rounded-3xl p-8 flex flex-col hover:border-cyan-500/40 transition-colors chapter-reveal group">
              <div className="w-14 h-14 bg-cyan-950/30 border border-cyan-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Network size={24} className="text-cyan-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3">Live Member Chat</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1">
                Access our private global feed. Plan collaborations, share industry tips, and send Network Credits (CR) directly to other founders.
              </p>
              <div className="h-32 bg-neutral-900 border border-white/5 rounded-xl p-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent z-10" />
                <div className="space-y-3 font-mono text-[9px] opacity-70">
                   <div className="text-cyan-400">&gt; USER_01: Anyone working on an e-commerce brand?</div>
                   <div className="text-neutral-400">&gt; ADMIN: Launching the new store template now.</div>
                   <div className="text-emerald-400">&gt; SYSTEM: 500 CR transferred successfully.</div>
                </div>
              </div>
            </div>

            {/* Feature 2: Threat Scanner */}
            <div className="bg-black border border-white/10 rounded-3xl p-8 flex flex-col hover:border-red-500/40 transition-colors chapter-reveal group mt-0 lg:mt-8">
              <div className="w-14 h-14 bg-red-950/20 border border-red-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Crosshair size={24} className="text-red-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3">Competitor Speed Test</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1">
                Run our scanner on competitor websites. Find their weak spots, slow loading times, and outdated technology.
              </p>
              <div className="h-32 bg-neutral-900 border border-white/5 rounded-xl p-4 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay animate-pulse" />
                 <div className="text-red-500 font-mono text-[10px] tracking-widest text-center uppercase font-black">
                   <AlertTriangle size={18} className="mx-auto mb-2" />
                   Performance issue detected
                 </div>
              </div>
            </div>

            {/* Feature 3: Dossier */}
            <div className="bg-black border border-white/10 rounded-3xl p-8 flex flex-col hover:border-purple-500/40 transition-colors chapter-reveal group">
              <div className="w-14 h-14 bg-purple-950/20 border border-purple-900/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                <Fingerprint size={24} className="text-purple-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3">User Profile & Avatars</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1">
                Customize your profile dashboard. Spend earned credits in our store to unlock rare and premium avatar skins.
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

      {/* ─── CHAPTER 3: THE ARMORY (70% VISIBILITY VIDEO LAYOUT) ─── */}
      <section className="relative w-full bg-black overflow-hidden border-b border-white/5 py-24 md:py-32 px-4 md:px-8">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="mb-16 chapter-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/30 border border-cyan-900/50 rounded-md text-[10px] font-mono text-cyan-500 uppercase tracking-widest mb-4">
                <Database size={12}/> Module 02
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase text-white font-orbitron mb-2">Website Templates</h2>
              <p className="text-neutral-400 font-mono text-xs md:text-sm tracking-widest uppercase text-left">Choose your starting website design. Only a few spots available per batch.</p>
            </div>
            <div className="bg-red-950/20 border border-red-900/30 px-5 py-3 rounded-xl text-xs font-mono text-red-400 uppercase tracking-widest flex items-center gap-2">
              <Lock size={14} /> Only Verified Users past this point
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any], i) => {
              const Icon = niche.icon;
              const isDiscounted = niche.basePrice === 19999;
              const currentPrice = getDiscountedPrice(niche.basePrice);

              return (
                <div key={i} className={`w-full bg-neutral-950 border border-white/10 rounded-[2.5rem] flex flex-col group hover:${niche.borderColor} transition-all duration-500 relative overflow-hidden shadow-2xl chapter-reveal`}>
                  
                  {/* 🟢 16:9 VIDEO CONTAINER (70% VISIBILITY) */}
                  <div className="relative w-full aspect-video overflow-hidden border-b border-white/5 shrink-0 bg-black">
                    <video 
                      src={niche.videoSrc} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100 grayscale-[0.3] group-hover:grayscale-0"
                    />
                    {/* Subtle bottom gradient to allow text to read without obscuring the video */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-40" />
                    
                    <div className={`absolute top-6 left-6 p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 ${niche.textColor} shadow-2xl`}>
                      <Icon size={28} />
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-20">
                       <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded text-[9px] font-mono text-white/50 uppercase tracking-widest border border-white/5">Category: {niche.category.split('/')[0]}</span>
                       <div className="text-right">
                          <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest leading-none mb-1">Total Price</div>
                          <div className="text-2xl font-black text-white leading-none">₹{currentPrice.toLocaleString()}</div>
                       </div>
                    </div>
                  </div>

                  {/* Content Body (Condensed) */}
                  <div className="p-8 flex-1 flex flex-col relative z-10">
                    <div className="mb-4">
                      <h4 className="text-3xl font-black uppercase text-white tracking-tighter leading-none mb-2">{niche.label}</h4>
                      <p className="text-[11px] font-mono text-neutral-400 leading-relaxed line-clamp-2">{niche.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-white/5">
                      <Link 
                        href={`/niche/${nicheId}/demo`}
                        className="flex items-center justify-center gap-3 h-14 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
                      >
                        <PlayCircle size={18} className="text-cyan-500" /> View Demo
                      </Link>
                      <ClientLoginButton 
                        label="BUY NOW" 
                        variant="outline" 
                        className="h-14 text-[10px] border-cyan-500/50 text-cyan-400 hover:bg-cyan-600 hover:text-black hover:border-cyan-600 rounded-2xl font-black tracking-widest transition-all" 
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 4: DEPLOYMENT PROTOCOL ─── */}
      <section className="relative py-24 md:py-32 bg-neutral-950 border-b border-white/5 px-4 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <HackerText text="HOW TO LAUNCH" className="text-3xl md:text-5xl font-black uppercase text-white font-orbitron mb-4" />
            <p className="text-neutral-400 font-mono text-xs md:text-sm tracking-widest uppercase max-w-2xl mx-auto text-center">
              The step-by-step process from buying a template to taking your website live.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 chapter-reveal relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent z-0" />
            {[
              { step: "01", title: "Choose Design", desc: "Pick a website template from our store. A 15-minute timer will hold your spot." },
              { step: "02", title: "Make Payment", desc: "Scan the QR code, pay via UPI, and your order will be verified by our team." },
              { step: "03", title: "Add Your Details", desc: "Go to your dashboard. Upload your logo, add your content, and connect your domain name." },
              { step: "04", title: "Go Live", desc: "Our team links your domain and makes your Next.js website live on fast global servers." },
            ].map((s, i) => (
              <div key={i} className="bg-black border border-white/5 p-8 rounded-3xl relative group hover:border-cyan-500/40 transition-all z-10 shadow-lg">
                <div className="w-16 h-16 bg-cyan-950/20 border border-cyan-900/50 rounded-2xl flex items-center justify-center text-xl font-black text-cyan-500 font-orbitron mb-6 shadow-inner group-hover:scale-110 transition-transform">
                  {s.step}
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wide mb-3">{s.title}</h3>
                <p className="text-xs font-mono text-neutral-400 leading-relaxed text-left">{s.desc}</p>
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
              Join The <br/><span className="text-cyan-400">Network</span>
            </h2>
            <p className="text-neutral-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-mono uppercase tracking-[0.1em] text-center">
              Get your custom website and join the community. Registrations are closing soon.
            </p>
          </div>

          <ClientLoginButton label="GET STARTED NOW" className="h-16 w-full sm:w-auto px-16 text-sm bg-white hover:bg-neutral-200 text-black font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]" />
          
          <div className="pt-24 text-[9px] font-mono text-neutral-600 tracking-[0.4em] uppercase border-t border-white/5 mt-16 text-center">
            © 2026 LOYALTIES NETWORK // ALL RIGHTS RESERVED
          </div>
        </div>
      </footer>
    </main>
  );
}