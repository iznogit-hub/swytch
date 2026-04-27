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
  AlertTriangle, ChevronRight, Flame, Radio,
  Verified, Crown, Users, ArrowRight, ShoppingCart, Eye,
  Phone, TargetIcon, Smartphone, Cpu,
  BookOpen, Component,
  TrendingUp
} from "lucide-react";

import { cn } from "@/lib/utils";
import { HeroTicker, ClientLoginButton } from "@/components/landing-client";
import { HackerText } from "@/components/ui/hacker-text";
import { TransitionLink } from "@/components/ui/transition-link";

// Register GSAP Plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SUPPORT_PHONE = "+919638812047";

// --- STATIC ASSET MAPPINGS (UPDATED PRICING) ---
const SHOWCASE_ARCHITECTURES = [
  { id: "tech_saas", title: "SaaS Startup", category: "Tech", image: "/images/sectors/saas.png", price: "9,999" },
  { id: "b2b_manufacturer", title: "Manufacturers", category: "B2B & Industrial", image: "/images/sectors/business.png", price: "14,999" },
  { id: "boutique_fashion", title: "Fashion Boutiques", category: "E-Commerce", image: "/images/sectors/clothing.png", price: "8,999" },
  { id: "tattoo", title: "Tattoo Studio", category: "Local Business", image: "/images/sectors/tattoo.png", price: "6,999" },
];

const TOP_PLAYBOOKS = [
  { id: "app-review", title: "App Review Hacker", category: "Affiliate Income", price: "₹49", icon: TrendingUp, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20", glow: "shadow-purple-500", desc: "Reels par app reviews banayein aur ₹30k-₹50k/month affiliate commission kamayein." },
  { id: "meme-agency", title: "Meme Marketing Agency", category: "Social Growth", price: "₹49", icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20", glow: "shadow-orange-500", desc: "Memes se brand banayein. Cult audience banakar promotions ke liye ₹10k-50k charge karein." },
  { id: "cafe-loyalties", title: "Cafe SaaS Setup", category: "Local Business", price: "₹49", icon: Smartphone, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20", glow: "shadow-emerald-500", desc: "Local cafes ke liye WhatsApp loyalty programs banayein aur recurring retainers close karein." },
  { id: "cold-dm", title: "Cold DM Mastery", category: "Outbound Sales", price: "₹49", icon: Users, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20", glow: "shadow-cyan-500", desc: "Value-first DMs se foreign clients close karein. High-ticket editing aur design deals." },
];

const UI_LIBRARY = [
  { id: "ui_hero_cyber", name: "Cyberpunk Hero", category: "Hero Sections", icon: Layout },
  { id: "ui_payment_modal", name: "UPI intent Modal", category: "E-Commerce", icon: Smartphone },
  { id: "ui_booking_cal", name: "Booking Calendar", category: "SaaS Tools", icon: TargetIcon },
  { id: "ui_review_slider", name: "Trust Marquee", category: "Social Proof", icon: Users },
  { id: "ui_video_player", name: "Cinematic Player", category: "Media", icon: PlayCircle },
  { id: "ui_pricing_table", name: "High-Ticket Pricing", category: "Sales Funnel", icon: ShieldCheck },
];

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
      
      {/* ─── STICKY CALL INTENT (FLOATING ACTION BUTTON) ─── */}
      <a 
        href={`tel:${SUPPORT_PHONE}`} 
        className="fixed bottom-6 right-6 z-[100] bg-cyan-500 text-black p-4 rounded-full shadow-[0_0_30px_rgba(34,211,238,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group border border-cyan-400"
        title="Call for Setup Help"
      >
        <Phone size={24} className="group-hover:animate-bounce" />
        <span className="absolute right-full mr-4 bg-black/80 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Call An Advisor
        </span>
      </a>

      {/* 🌐 GLOBAL OVERLAYS */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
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
            <Crown size={14} className="text-amber-400" />
            <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-cyan-300 uppercase font-black">MISSION: FINANCIAL FREEDOM</span>
          </div>

          <h1 className="hero-title text-5xl sm:text-7xl md:text-[9rem] font-black italic leading-[0.85] tracking-tighter uppercase font-orbitron relative mb-8">
            <span className="text-white block drop-shadow-2xl">APNA BUSINESS</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-700 drop-shadow-[0_0_60px_rgba(6,182,212,0.4)] block">ONLINE LAO.</span>
          </h1>

          <div className="space-y-6 mb-12">
            <p className="text-xl sm:text-2xl md:text-4xl font-black italic uppercase tracking-[0.15em] text-white drop-shadow-md px-2">
              PEHLA <span className="text-cyan-400">₹10K</span> KAMAO.
            </p>
            <p className="text-xs sm:text-sm md:text-base font-mono text-cyan-100/60 uppercase tracking-widest leading-relaxed max-w-3xl mx-auto border-l-2 border-cyan-500/50 pl-6 bg-gradient-to-r from-cyan-950/40 to-transparent py-4 text-left backdrop-blur-sm">
              Local shop ho ya freelance hustle, apna digital empire banao. Premium websites, proven marketing playbooks, and direct developer support starting at just <strong className="text-white">₹2,999</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4">
            <ClientLoginButton label="START BUILDING" className="relative group h-16 px-12 text-sm bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] shadow-[0_0_40px_rgba(6,182,212,0.5)] transition-all uppercase rounded-xl w-full sm:w-auto overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
            </ClientLoginButton>
            <Link href="#intel" className="h-16 px-10 flex items-center justify-center border-2 border-cyan-500/30 hover:border-cyan-400 bg-black/60 backdrop-blur-xl text-cyan-400 hover:text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all w-full sm:w-auto group shadow-[0_0_20px_rgba(6,182,212,0.1)]">
              HOW_IT_WORKS <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF MARQUEE ─── */}
      <div className="border-b border-cyan-500/20 bg-[#0A0B0E] py-4 overflow-hidden flex whitespace-nowrap relative z-20">
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0A0B0E] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0A0B0E] to-transparent z-10" />
        
        <div className="animate-marquee flex items-center gap-8 text-[10px] font-mono font-black uppercase tracking-widest text-cyan-500/70">
          <span className="flex items-center gap-2 text-emerald-400"><CheckCircle2 size={14}/> Naina made ₹12k selling thrift clothes</span> • 
          <span className="flex items-center gap-2"><Globe size={14}/> 14,202 Active Empires</span> • 
          <span className="flex items-center gap-2 text-cyan-400"><CheckCircle2 size={14}/> Priya closed 3 cafe retainers</span> • 
          <span className="flex items-center gap-2"><TrendingUp size={14}/> Over ₹2M Generated by users</span> • 
          <span className="flex items-center gap-2 text-emerald-400"><CheckCircle2 size={14}/> Naina made ₹12k selling thrift clothes</span> • 
          <span className="flex items-center gap-2"><Globe size={14}/> 14,202 Active Empires</span>
        </div>
      </div>

      {/* ─── CHAPTER 1: THE MANIFESTO ─── */}
      <section id="intel" className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 chapter-reveal relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest backdrop-blur-md">
              <Terminal size={12}/> Module 01
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black italic uppercase text-white font-orbitron leading-[0.85] tracking-tighter">Design. <span className="text-cyan-500">Build.</span> <br/> Dominate.</h2>
            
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
                  <Layout size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 02. Conversion Focused
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">Stop renting space on Instagram. Every architecture is perfectly designed to convert your specific audience into paying customers.</p>
              </div>
              <div className="bg-black/60 backdrop-blur-xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded-2xl group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3 relative z-10">
                  <Zap size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 03. We Handle the Tech
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">No coding skills needed. Just give us your brand details in the dashboard, and our team handles hosting and making your site live.</p>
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

      {/* ─── CHAPTER 2: THE ECOSYSTEM ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_rgba(6,182,212,1)]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <HackerText text="THE HUSTLER TOOLKIT" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Buying a website gives you lifetime access to our private tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-cyan-400 transition-all duration-500 chapter-reveal group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <div className="w-14 h-14 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Users size={24} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Founders Network</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Access our private global feed. Plan collaborations, share industry tips, and send Network Credits (CR) directly to other founders.
              </p>
              <div className="h-32 bg-black border border-cyan-500/30 rounded-xl p-4 relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                <div className="space-y-3 font-mono text-[9px] opacity-90">
                   <div className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">&gt; NAINA_12: Anyone working on an e-commerce brand?</div>
                   <div className="text-white/70">&gt; ADMIN: Launching the new streetwear template now.</div>
                   <div className="text-emerald-400 font-bold drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">&gt; SYSTEM: ₹10k milestone reached by USER_99.</div>
                </div>
              </div>
            </div>

            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-blue-500/50 transition-all duration-500 chapter-reveal group mt-0 lg:mt-8 shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]">
              <div className="w-14 h-14 bg-blue-950/50 border border-blue-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <Crosshair size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Competitor Takedown</h3>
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

            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-cyan-400 transition-all duration-500 chapter-reveal group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <div className="w-14 h-14 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Layout size={24} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Empire Dashboard</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Customize your profile dashboard. Manage your deployed nodes, inject new UI components, and chat directly with developers.
              </p>
              <div className="h-32 flex gap-3 overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                 <div className="w-full h-full bg-black border-2 border-cyan-400 rounded-lg relative overflow-hidden shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                   <Image src="/images/dashboard-bg.jpg" alt="Dashboard" fill className="object-cover opacity-60 mix-blend-screen" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <Lock size={24} className="text-cyan-400" />
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 3: THE ARMORY (ARCHITECTURES) ─── */}
      <section className="relative w-full bg-transparent overflow-hidden border-b border-cyan-500/20 py-24 md:py-32 px-4 md:px-8 z-10">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="mb-16 chapter-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
                <Database size={12}/> Module 02
              </div>
              <h2 className="text-5xl sm:text-6xl md:text-8xl font-black italic uppercase text-white font-orbitron mb-2 tracking-tighter">Matrix <span className="text-cyan-500">Registry</span></h2>
              <p className="text-cyan-100/60 font-mono text-xs md:text-sm tracking-widest uppercase text-left">Choose your starting architecture. Base price ₹2,999.</p>
            </div>
            <div className="bg-cyan-950/30 border border-cyan-500/50 px-5 py-3 rounded-xl text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <Lock size={14} /> Encrypted Access Only
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWCASE_ARCHITECTURES.map((niche, i) => {
              const rarity = i % 3 === 0 ? "LEGENDARY" : i % 2 === 0 ? "EPIC" : "RARE";
              const rarityColor = rarity === "LEGENDARY" ? "text-amber-400 bg-amber-400/10 border-amber-400/30" : rarity === "EPIC" ? "text-purple-400 bg-purple-400/10 border-purple-400/30" : "text-cyan-400 bg-cyan-400/10 border-cyan-400/30";

              return (
                <div key={i} className={`w-full bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-[2.5rem] flex flex-col group hover:border-cyan-400 transition-all duration-500 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:shadow-[0_0_60px_rgba(6,182,212,0.3)] chapter-reveal`}>
                  
                  {/* SPEED OPTIMIZATION: High-res images instead of video */}
                  <div className="relative w-full aspect-video overflow-hidden border-b border-cyan-500/20 shrink-0 bg-black">
                    <img 
                      src={niche.image} 
                      alt={niche.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-70 group-hover:opacity-100 mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    
                    <div className={cn("absolute top-4 right-4 text-[9px] font-black uppercase px-3 py-1 rounded-3xl backdrop-blur-md border shadow-lg z-20", rarityColor)}>
                      {rarity}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end z-20">
                       <span className="bg-cyan-950/80 backdrop-blur-md px-3 py-1.5 rounded text-[9px] font-mono text-cyan-300 uppercase tracking-widest border border-cyan-500/40">{niche.category}</span>
                       <div className="text-right">
                          <div className="text-3xl font-black italic text-white leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">₹{niche.price}</div>
                       </div>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col relative z-10">
                    <div className="mb-4">
                      <h4 className="text-2xl font-black italic uppercase text-white tracking-tighter leading-none mb-2">{niche.title}</h4>
                    </div>
                    
                    <div className="mt-auto pt-6 border-t border-cyan-500/20">
                      <ClientLoginButton 
                        label="ACQUIRE NOW" 
                        variant="outline" 
                        className="w-full h-12 text-[10px] border-cyan-500/50 text-cyan-400 hover:bg-cyan-600 hover:text-black hover:border-cyan-600 rounded-xl font-black tracking-widest transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]" 
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          
          <div className="mt-12 text-center">
             <Link href="/auth/login" className="inline-flex h-12 px-8 items-center justify-center gap-2 border border-cyan-500/30 text-cyan-400 text-[10px] uppercase font-black tracking-widest rounded-xl hover:bg-cyan-500/10 transition-all">
               Browse All Architectures <ArrowRight size={14} />
             </Link>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 4: UI LIBRARY (INJECTABLES) ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
              <Component size={12}/> Module 03
            </div>
            <HackerText text="UI LIBRARY" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Premium components you can inject into any architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 chapter-reveal">
            {UI_LIBRARY.map((ui, i) => (
               <div key={i} className="bg-black/40 border border-white/10 hover:border-cyan-500/40 p-6 rounded-[2rem] flex items-center gap-6 group transition-all cursor-pointer">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-900/50 transition-all">
                     <ui.icon size={24} className="text-cyan-400" />
                  </div>
                  <div>
                     <h4 className="text-white font-black uppercase tracking-wider">{ui.name}</h4>
                     <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-1">{ui.category}</p>
                  </div>
               </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <Link href="/auth/login" className="inline-flex h-12 px-8 items-center justify-center gap-2 border border-cyan-500/30 text-cyan-400 text-[10px] uppercase font-black tracking-widest rounded-xl hover:bg-cyan-500/10 transition-all">
               Access Full Library <ArrowRight size={14} />
             </Link>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 5: PLAYBOOKS (VAULT) ─── */}
      <section id="playbooks" className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
              <BookOpen size={12}/> Module 04
            </div>
            <HackerText text="STRATEGY PLAYBOOKS" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Sirf website mat banao, use market karna seekho.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 chapter-reveal">
            {TOP_PLAYBOOKS.map((pb) => (
              <div key={pb.id} className={cn("p-8 rounded-[2.5rem] bg-black/60 backdrop-blur-xl border border-cyan-500/30 transition-all duration-500 group relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:shadow-[0_0_50px_rgba(6,182,212,0.3)] hover:-translate-y-2")}>
                 <div className={cn("absolute -top-10 -right-10 w-48 h-48 blur-[80px] rounded-full opacity-20 group-hover:opacity-50 transition-all duration-700", pb.bg)} />
                 
                 <div className={cn("w-16 h-16 rounded-3xl bg-black border border-white/10 flex items-center justify-center mb-8 shadow-inner relative z-10 group-hover:scale-110 transition-transform", pb.color)}>
                   <pb.icon size={28} />
                 </div>
                 
                 <div className="relative z-10">
                   <h3 className="text-xl font-black text-white mb-2 uppercase italic leading-tight">{pb.title}</h3>
                   <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-5">{pb.category}</p>
                   <p className="text-xs text-zinc-400 line-clamp-3 mb-8 leading-relaxed font-medium uppercase tracking-wider">{pb.desc}</p>
                 </div>

                 <div className="flex items-center justify-between border-t border-white/10 pt-6 relative z-10">
                    <span className="font-black text-2xl text-white">{pb.price}</span>
                    <Link href="/auth/login" className={cn("text-[10px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl transition-colors border shadow-inner text-cyan-400 border-cyan-500/50 hover:bg-cyan-500 hover:text-black")}>
                      UNLOCK
                    </Link>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 6: DEPLOYMENT PROTOCOL ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
              <Terminal size={12}/> Protocol
            </div>
            <HackerText text="DEPLOYMENT SEQUENCE" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm tracking-widest uppercase max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              From Idea to Live Node in 24 Hours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 chapter-reveal relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-0 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            {[
              { step: "01", title: "Select Architecture", desc: "Pick a website template from our store. Fast loading, responsive, and ready." },
              { step: "02", title: "Transfer Funds", desc: "Pay the ₹2,999 base fee via our secure, encrypted UPI gateway." },
              { step: "03", title: "Configure Node", desc: "Provide your brand name, colors, and custom domain in the dashboard." },
              { step: "04", title: "Go Live & Profit", desc: "Our developers sync your domain and deploy your Next.js application globally." },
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

          <ClientLoginButton label="INITIALIZE DEPLOYMENT" className="relative group h-16 w-full sm:w-auto px-16 text-sm bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_40px_rgba(6,182,212,0.5)] overflow-hidden">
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
                    <span className="text-sm font-mono text-white/60 uppercase">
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

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}} />
    </main>
  );
}