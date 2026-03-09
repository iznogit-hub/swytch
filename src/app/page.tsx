"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Terminal, ShieldCheck, CheckCircle2, ShieldAlert, BarChart, Activity,
  Target, Globe as GlobeIcon, Users, Search, Radar, Layout,
  Clock, Crosshair, Skull, Coins, PlayCircle, Volume2, VolumeX,
  Zap, ArrowRight, Sparkles, Star, ArrowUpRight
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Ping } from "@/components/ui/ping";
import { HeroTicker, ClientLoginButton } from "@/components/landing-client";
import { FAQ_ITEMS } from "@/lib/landing-data";
import { CAMPAIGN_PACKAGES, MarketingPackage } from "@/lib/niche-data";

// Register GSAP Plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const AMMO_CRATES = [
  { id: "pack_starter", name: "Starter Cache", amount: 30, price: 2999, tag: "ENTRY", perks: ["Fund your Brand Identity", "Unlocks your Free Website", "Instant UPI Delivery", "Basic SEO Setup"] },
  { id: "pack_growth", name: "Growth Wallet", amount: 150, price: 14999, tag: "POPULAR", limited: true, perks: ["Run Viral Content Campaigns", "Execute PR Articles", "Priority Support", "Credits never expire"] },
  { id: "pack_sovereign", name: "Premium Reserve", amount: 500, price: 49999, tag: "PREMIUM", perks: ["Top-Tier News PR", "Global Ads Retargeting", "Full Market Domination", "Direct Founder Access"] },
];

// ────────────────────────────────────────────────
// ENHANCED CINEMATIC VIDEO COMPONENT
// ────────────────────────────────────────────────
function CinematicVideo({ src, className, overlayText = "" }: { src: string, className?: string, overlayText?: string }) {
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => setProgress(video.currentTime / (video.duration || 1));
    video.addEventListener('timeupdate', updateProgress);
    return () => video.removeEventListener('timeupdate', updateProgress);
  }, []);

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
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      
      {/* Overlay Text */}
      {overlayText && (
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="text-center text-white/90 font-orbitron text-4xl md:text-6xl tracking-widest drop-shadow-[0_0_20px_rgba(0,245,255,0.8)] opacity-50 group-hover:opacity-100 transition-opacity duration-700">
            {overlayText}
          </div>
        </div>
      )}
      
      {/* Audio Toggle */}
      <button 
        onClick={toggleMute}
        className="absolute bottom-6 right-6 z-20 bg-black/70 backdrop-blur-lg border border-primary/30 p-3 rounded-full hover:bg-primary/20 transition-all"
      >
        {isMuted ? <VolumeX size={20} className="text-white" /> : <Volume2 size={20} className="text-primary animate-pulse" />}
      </button>

      {/* HUD Progress */}
      <div className="absolute top-6 left-6 z-20 flex flex-col gap-2 bg-black/60 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-destructive rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <span className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">Encrypted Stream</span>
        </div>
        <div className="h-0.5 bg-white/20 rounded-full overflow-hidden w-24">
          <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────
// MAIN LANDING COMPONENT
// ────────────────────────────────────────────────
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);

  const groupedPackages = useMemo(() => {
    return Object.values(CAMPAIGN_PACKAGES).reduce((acc: Record<string, MarketingPackage[]>, pkg: MarketingPackage) => {
      if (!acc[pkg.category]) acc[pkg.category] = [];
      acc[pkg.category].push(pkg);
      return acc;
    }, {});
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      
      // 1. Hero Entrance Animations
      gsap.fromTo(".hero-title span", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );

      // 2. Standard Vertical Chapter Reveals
      gsap.utils.toArray(".chapter-reveal").forEach((elem: any) => {
        gsap.fromTo(elem, 
          { y: 50, autoAlpha: 0 }, 
          { 
            y: 0, autoAlpha: 1, duration: 1, ease: "power3.out",
            scrollTrigger: {
              trigger: elem,
              start: "top 85%",
            }
          }
        );
      });

      // 3. The Horizontal Scroll Pin (The Secret Path)
      const packagesContainer = document.querySelector("#packages-horizontal");
      if (horizontalSectionRef.current && packagesContainer) {
        
        // Calculate the exact distance to scroll horizontally
        const getScrollAmount = () => {
          let packagesWidth = packagesContainer.scrollWidth;
          return -(packagesWidth - window.innerWidth);
        };

        const tween = gsap.to(packagesContainer, {
          x: getScrollAmount,
          ease: "none"
        });

        ScrollTrigger.create({
          trigger: horizontalSectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount() * -1}`, // Pin duration matches scroll width
          pin: true,
          animation: tween,
          scrub: 1,
          invalidateOnRefresh: true, // Recalculates on resize
        });
      }

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-background text-white selection:bg-primary selection:text-black relative w-full overflow-hidden">
      
      {/* Global Ethereal Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:50px_50px] opacity-20" />
      </div>
      
      {/* ─── CHAPTER 0: HERO PORTAL ─── */}
      <section className="relative w-full h-[100svh] min-h-[800px] flex items-center justify-center overflow-hidden border-b border-white/5">
        
        {/* SWAPPED TO MASTER 5 VIDEO AND REMOVED STATIC IMAGE */}
        <div className="absolute inset-0 z-0">
          <CinematicVideo src="/videos/Master5.mp4" className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/40 to-black/90 pointer-events-none" />
        </div>

        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4">
          <div className="flex items-center justify-center gap-4 px-8 py-3 bg-black/80 backdrop-blur-2xl border border-primary/20 shadow-[0_0_40px_rgba(0,245,255,0.2)] rounded-full">
            <Terminal size={16} className="text-primary animate-pulse" />
            <HeroTicker />
            <Sparkles size={16} className="text-secondary animate-pulse" />
          </div>
        </div>

        <div className="relative z-10 w-full max-w-6xl text-center px-4 mt-16 md:mt-0">
          <div className="flex items-center justify-center gap-4 px-8 py-3 border border-primary/30 bg-primary/10 w-fit mx-auto mb-12 rounded-full backdrop-blur-lg">
            <Ping />
            <span className="font-mono text-sm tracking-[0.4em] text-primary uppercase">Portal: Activated</span>
          </div>

          <h1 className="hero-title text-6xl md:text-[10rem] font-black leading-[0.8] tracking-tighter uppercase font-orbitron relative glitch-text mb-8">
            <span className="text-white block drop-shadow-md">LOYAL</span>
            <span className="text-primary drop-shadow-[0_0_50px_rgba(0,245,255,0.4)] block">TIES</span>
          </h1>

          <div className="space-y-6 mb-12">
            <p className="text-xl md:text-3xl font-bold uppercase tracking-[0.2em] text-white drop-shadow-md">
              Stop Paying Agency <span className="text-destructive">Retainers.</span>
            </p>
            <p className="text-sm md:text-lg font-mono text-neutral-300 leading-relaxed max-w-2xl mx-auto border-l-4 border-primary/40 pl-6 bg-black/60 p-6 backdrop-blur-md rounded-xl shadow-xl">
              We build your premium Next.js website <span className="text-white font-bold underline decoration-primary">completely free</span>. You only pay for the marketing campaigns you choose to run.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <ClientLoginButton label="CROSS THE THRESHOLD" className="h-16 px-12 text-lg bg-gradient-to-r from-primary to-secondary text-black font-black shadow-[0_0_40px_rgba(0,245,255,0.3)] hover:scale-105 transition-all" />
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2 bg-black/60 px-6 py-4 rounded-full border border-white/10 backdrop-blur-lg">
              <ShieldCheck size={16} className="text-primary" /> Secure Auth
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 1: THE AWAKENING (Manifesto) ─── */}
      <section className="relative py-32 bg-background border-b border-white/5 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image src="/images/inner-circle-bg.jpg" alt="Inner Circle" fill className="object-cover opacity-[0.05] mix-blend-overlay grayscale" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.08),transparent_70%)] opacity-80" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 chapter-reveal relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 bg-primary/15 border border-primary/40 px-4 py-2 rounded-full">
              <span className="font-mono text-xs text-primary uppercase tracking-[0.3em]">Transmission 01</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase text-white font-orbitron leading-none">The <span className="text-destructive">Broken</span> Way.</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono">
              <div className="bg-card/80 backdrop-blur-md p-6 border border-white/5 hover:border-destructive/50 transition-all duration-300 rounded-xl">
                <h3 className="text-destructive font-bold uppercase tracking-widest mb-3 flex items-center gap-2"><ShieldAlert size={16}/> 01. Time is Money</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">Agencies waste your time with endless meetings and calls. We don't do meetings. You select a service from your dashboard, and we deliver it.</p>
              </div>
              <div className="bg-card/80 backdrop-blur-md p-6 border border-white/5 hover:border-destructive/50 transition-all duration-300 rounded-xl">
                <h3 className="text-destructive font-bold uppercase tracking-widest mb-3 flex items-center gap-2"><ShieldAlert size={16}/> 02. Retainers Trap</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">Never pay a fixed monthly fee just to keep an agency "available". You buy credits when you need them. If you take a break, your money stays safe.</p>
              </div>
              <div className="bg-card/80 backdrop-blur-md p-6 border border-white/5 hover:border-destructive/50 transition-all duration-300 rounded-xl">
                <h3 className="text-destructive font-bold uppercase tracking-widest mb-3 flex items-center gap-2"><ShieldAlert size={16}/> 03. Transparency</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">No hidden fees. No confusing reports. You can track exactly what our team is doing through a live progress bar on your dashboard.</p>
              </div>
              <div className="bg-card/80 backdrop-blur-md p-6 border border-white/5 hover:border-destructive/50 transition-all duration-300 rounded-xl">
                <h3 className="text-destructive font-bold uppercase tracking-widest mb-3 flex items-center gap-2"><ShieldAlert size={16}/> 04. Hostage Code</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">Agencies hold your website code hostage so you can't leave. We build your base website for free and give you full ownership.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(239,68,68,0.15)] border border-white/10 chapter-reveal">
            <CinematicVideo src="/videos/Master3.mp4" />
          </div>

        </div>
      </section>

      {/* ─── CHAPTER 2: THE ILLUSION (Trojan Horse) ─── */}
      <section className="relative py-32 bg-background border-b border-white/5 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image src="/images/sectors/coding.jpg" alt="Coding Background" fill className="object-cover opacity-[0.03] grayscale mix-blend-overlay" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative aspect-video rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,245,255,0.15)] border border-white/10 chapter-reveal">
            <CinematicVideo src="/videos/Master1.mp4" />
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/80 backdrop-blur-md border border-primary/20 rounded-lg z-20 pointer-events-none">
              <div className="flex justify-between items-end">
                  <div>
                      <div className="text-[10px] font-mono text-primary uppercase mb-1">Standard Agency Cost</div>
                      <div className="text-xl md:text-2xl font-black text-white uppercase">OUR PRICE: FREE</div>
                  </div>
                  <div className="text-2xl font-black text-white/30 line-through">₹50,000</div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8 chapter-reveal">
            <div className="inline-flex items-center gap-3 bg-primary/15 border border-primary/40 px-4 py-2 rounded-full">
              <span className="font-mono text-xs text-primary uppercase tracking-[0.3em]">Transmission 02</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase text-white leading-none font-orbitron">
              Why is the website <span className="text-primary drop-shadow-[0_0_15px_rgba(0,245,255,0.5)]">Free?</span>
            </h2>
            <p className="text-neutral-400 font-mono text-sm leading-relaxed">
              Other agencies charge ₹50,000 just to set up a basic website. We build your high-speed, modern Next.js website completely for free.
            </p>
            <p className="text-neutral-300 font-mono text-sm leading-relaxed border-l-2 border-primary pl-4 bg-card/50 p-4 backdrop-blur-sm rounded-r-lg">
              <span className="text-white font-bold">The Catch?</span> There isn't one. We know a website without traffic is useless. We build the site for free, knowing you'll love the platform and hire us for your marketing later.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
               {["React 19 Tech", "Fast Loading Speed", "Dark-Mode Design", "Basic SEO Ready"].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-[10px] font-bold text-neutral-300 uppercase tracking-widest bg-card border border-white/5 p-4 rounded backdrop-blur-md">
                      <CheckCircle2 size={14} className="text-primary shrink-0" /> {item}
                  </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 3: THE SECRET PATH (Pinned Horizontal Scroll Arsenal) ─── */}
      <section ref={horizontalSectionRef} className="relative w-full h-screen bg-black overflow-hidden border-b border-white/5 flex flex-col justify-center">
        
        <div className="absolute inset-0 opacity-40">
          <CinematicVideo src="/videos/Master2.mp4" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full">
          <div className="px-6 md:px-12 mb-12 max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-3 bg-primary/15 border border-primary/40 px-4 py-2 rounded-full mb-6">
              <span className="font-mono text-xs text-primary uppercase tracking-[0.3em]">Transmission 03</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase text-white font-orbitron mb-4">The Secret Path</h2>
            <p className="text-neutral-300 font-mono max-w-2xl text-lg">Choose a service, pay with your credits, and our team in Meerut starts working instantly. No monthly contracts. Swipe your arsenal.</p>
          </div>

          <div className="flex overflow-hidden pl-6 md:pl-12 pb-12">
            <div id="packages-horizontal" className="flex gap-8 w-max pr-[50vw]">
              {Object.entries(groupedPackages).flatMap(([category, pkgs]) => 
                pkgs.map((pkg, pkgIndex) => (
                  <div key={`${category}-${pkgIndex}`} className="w-[340px] md:w-[400px] shrink-0 bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col group hover:border-primary/50 transition-all">
                    <h4 className="text-xl font-black uppercase text-white mb-2">{pkg.name}</h4>
                    <span className="text-xs font-mono text-secondary uppercase tracking-widest mb-6 block flex items-center gap-2"><Crosshair size={14}/> {category}</span>
                    <p className="text-sm font-mono text-neutral-400 mb-8 h-16">{pkg.description}</p>
                    <ul className="space-y-3 mb-8 flex-1">
                      {pkg.features.slice(0, 4).map((feature: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-xs font-mono text-neutral-300">
                          <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-6 border-t border-white/10">
                      <div>
                        <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1 flex items-center gap-2"><Clock size={12}/> {pkg.estimatedHours}H</div>
                        <div className="flex items-center gap-2">
                          <Coins size={20} className="text-primary" />
                          <span className="text-3xl font-black text-primary">{pkg.costCR}</span>
                        </div>
                      </div>
                      <ClientLoginButton label="DEPLOY" variant="outline" className="px-6 py-2 border-primary/50 text-primary hover:bg-primary/20" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 4: THE CLOCK (Process) ─── */}
      <section className="relative w-full h-[80svh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <CinematicVideo src="/videos/Master5.mp4" />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center chapter-reveal max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full mb-8">
            <span className="font-mono text-xs text-primary uppercase tracking-[0.2em]">Transmission 04</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white font-orbitron mb-4">The 48-Hour Promise.</h2>
          <p className="text-neutral-400 font-mono text-lg mb-8 uppercase tracking-widest">Watch your website being built live.</p>
          <div className="text-7xl md:text-[10rem] font-black text-primary tabular-nums tracking-tighter drop-shadow-[0_0_40px_rgba(0,245,255,0.4)] leading-none mb-8">
            47h:59m
          </div>
          <p className="text-neutral-300 font-mono text-sm leading-relaxed bg-black/50 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
            Once you submit your brand name, our team gets to work. You will see a live 48-hour countdown timer on your screen. When it hits zero, your website is live and ready for customers.
          </p>
        </div>
      </section>

      {/* ─── CHAPTER 5: TRUE KINGS (Dashboard & Ecosystem) ─── */}
      <section className="relative py-32 bg-background border-b border-white/5 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image src="/images/radar-bg.jpg" alt="Radar System" fill className="object-cover opacity-[0.05] mix-blend-screen grayscale" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05),transparent_70%)] translate-y-[8%] opacity-80" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-8 chapter-reveal">
            <div className="inline-flex items-center gap-3 bg-primary/15 border border-primary/40 px-4 py-2 rounded-full">
              <span className="font-mono text-xs text-primary uppercase tracking-[0.3em]">Transmission 05</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase text-white font-orbitron leading-none">One <span className="text-primary">Command</span> Center.</h2>
            <p className="text-neutral-300 font-mono text-base leading-relaxed bg-card/50 p-4 border-l-2 border-primary backdrop-blur-sm rounded-r-lg">
              Your free dashboard comes packed with tools to spy on competitors, invite friends for free credits, and track your business growth. See proof of work instantly.
            </p>
            
            <div className="space-y-4">
              <div className="bg-card/40 backdrop-blur-md border border-white/5 p-4 rounded-xl flex gap-4 hover:border-primary/30 transition-all">
                <BarChart className="text-primary shrink-0 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-sm font-bold uppercase text-white mb-1">Track Every Rupee</h4>
                  <p className="text-neutral-400 text-xs font-mono">Our platform shows you exactly where your money goes. No guessing, no confusing invoices.</p>
                </div>
              </div>
              <div className="bg-card/40 backdrop-blur-md border border-white/5 p-4 rounded-xl flex gap-4 hover:border-primary/30 transition-all">
                <CheckCircle2 className="text-primary shrink-0 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-sm font-bold uppercase text-white mb-1">Direct Proof Links</h4>
                  <p className="text-neutral-400 text-xs font-mono">When we finish a job (like a PR article), we post the live link directly to your dashboard.</p>
                </div>
              </div>
              <div className="bg-card/40 backdrop-blur-md border border-secondary/30 p-4 rounded-xl flex gap-4 hover:border-secondary/50 transition-all">
                <Search className="text-secondary shrink-0 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-sm font-bold uppercase text-white mb-1">Competitor Research</h4>
                  <p className="text-neutral-400 text-xs font-mono">Run website checks. We analyze rival domains to help you beat them.</p>
                </div>
              </div>
              <div className="bg-card/40 backdrop-blur-md border border-accent/30 p-4 rounded-xl flex gap-4 hover:border-accent/50 transition-all">
                <Users className="text-accent shrink-0 w-6 h-6 mt-1" />
                <div>
                  <h4 className="text-sm font-bold uppercase text-white mb-1">Earn Free Credits</h4>
                  <p className="text-neutral-400 text-xs font-mono">Invite friends (loyalties.io/ref/invite) and get free ammo when they join.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,245,255,0.15)] border border-white/10 chapter-reveal">
            <CinematicVideo src="/videos/Master4.mp4" />
            
            {/* The Dashboard Preview UI Overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-6 border border-white/10 shadow-[0_0_50px_rgba(0,245,255,0.1)] overflow-hidden bg-black/80 backdrop-blur-xl rounded-2xl z-20 pointer-events-none">
              <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                   <div className="w-3 h-3 bg-primary animate-pulse rounded-full" />
                   <span className="font-mono text-xs uppercase text-primary tracking-widest">Live Progress</span>
                </div>
                <div className="text-lg font-black text-white font-mono">Cost: 150 CR</div>
              </div>
              <div className="space-y-4">
                <div className="h-2 w-full bg-neutral-900 overflow-hidden rounded-full">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary w-[70%] relative overflow-hidden rounded-full shadow-[0_0_10px_rgba(0,245,255,0.5)]">
                     <div className="absolute inset-0 bg-white/20 w-full animate-[scanline_2s_linear_infinite]" />
                  </div>
                </div>
                <div className="flex justify-between text-[10px] font-mono text-neutral-400 uppercase">
                  <span>Task: Publish News Article</span>
                  <span className="text-primary font-bold">STATUS: 70% Done</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 6: ESCAPE (Economy & Pricing) ─── */}
      <section className="relative py-32 bg-card border-b border-white/5 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image src="/images/store-bg.jpg" alt="Marketplace" fill className="object-cover opacity-[0.02] mix-blend-screen" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/30 blur-[150px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-5 chapter-reveal">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-3 py-1 rounded-full mb-6">
                <span className="font-mono text-xs text-primary uppercase tracking-[0.2em]">Transmission 06</span>
              </div>
              <h2 className="text-4xl md:text-7xl font-black uppercase text-white font-orbitron mb-6 leading-none">How Payment Works.</h2>
              
              <div className="bg-background/90 backdrop-blur-xl border border-white/10 p-6 shadow-2xl rounded-2xl mb-8">
                <h4 className="text-primary font-mono text-xs uppercase tracking-widest mb-4 bg-primary/10 w-fit px-3 py-1 rounded">The Credit System</h4>
                <p className="text-neutral-300 text-sm leading-relaxed font-mono mb-4">
                  Instead of paying us a blind monthly fee, you buy <span className="text-white font-bold">Credits (1 CR = ₹100).</span> You add money to your wallet easily using UPI. You only spend credits when you click "Buy" on a specific service.
                </p>
                <ul className="space-y-3 font-mono bg-card/50 p-4 rounded-xl border border-white/5">
                  {[
                    "No Monthly Contracts",
                    "Credits Never Expire",
                    "Earn Credits via Referrals",
                    "Pay easily with UPI",
                    "Track every Rupee spent"
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-3 text-[10px] font-bold uppercase text-white">
                      <CheckCircle2 size={14} className="text-primary shrink-0" /> {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 chapter-reveal aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <CinematicVideo src="/videos/Master6.mp4" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 chapter-reveal">
            {AMMO_CRATES.map((pack) => (
              <div key={pack.id} className={cn(
                "p-8 border flex flex-col transition-all rounded-3xl group bg-background/50 backdrop-blur-sm",
                pack.limited ? "border-primary shadow-[0_0_40px_rgba(0,245,255,0.15)] scale-105 z-10 bg-background" : "border-white/10 hover:border-primary/50"
              )}>
                {pack.limited && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-black px-4 py-1.5 uppercase tracking-widest whitespace-nowrap rounded-full shadow-[0_0_15px_rgba(0,245,255,0.5)]">Most Popular</div>
                )}
                <h3 className="text-xl font-black uppercase text-white mb-4">{pack.name}</h3>
                <div className="text-5xl font-black text-primary tracking-tighter mb-8 border-b border-white/10 pb-6">
                  {pack.amount} <span className="text-xl">CR</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {pack.perks.map((perk, j) => (
                    <li key={j} className="flex items-start gap-3 text-[10px] font-mono text-neutral-300 uppercase tracking-widest">
                      <ArrowUpRight size={14} className="text-primary shrink-0" /> {perk}
                    </li>
                  ))}
                </ul>
                <ClientLoginButton label="BUY CREDITS" className={cn(
                  "w-full h-14 font-black uppercase text-xs tracking-widest rounded-xl transition-all",
                  pack.limited ? "bg-primary text-black hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,245,255,0.3)]" : "bg-transparent border border-white/20 text-white hover:border-primary hover:text-primary"
                )} />
                <div className="mt-6 text-center">
                   <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">₹{pack.price.toLocaleString()} + Tax</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ SECTION ─── */}
      <section className="relative py-32 bg-card border-b border-white/5 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
           <Image src="/images/sectors/general.jpg" alt="Data" fill className="object-cover opacity-[0.02] mix-blend-overlay grayscale" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 chapter-reveal">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase text-white font-orbitron">Questions & Answers</h2>
          </div>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="bg-background/80 backdrop-blur-sm border border-white/5 p-6 md:p-8 group rounded-xl hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,245,255,0.05)]">
                <div className="font-bold text-base md:text-lg flex items-start gap-4 text-white uppercase tracking-wide">
                  <span className="text-primary font-mono shrink-0 bg-primary/10 px-2 rounded">[{i+1}]</span>
                  {item.q}
                </div>
                <div className="mt-4 md:mt-6 text-neutral-400 font-mono text-xs md:text-sm leading-relaxed pl-12 border-l-2 border-card ml-3">
                  {item.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-32 bg-background relative px-6 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
           <Image src="/images/signup-bg.jpg" alt="Final Uplink" fill className="object-cover opacity-[0.05] mix-blend-screen grayscale" />
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary to-secondary blur-[150px] rounded-full opacity-20" />
        </div>
        
        <div className="max-w-4xl mx-auto space-y-12 relative z-10 chapter-reveal">
          <div className="w-20 h-20 bg-card border border-primary/30 flex items-center justify-center mx-auto rounded-3xl shadow-[0_0_30px_rgba(0,245,255,0.1)]">
              <Skull size={40} className="text-primary animate-pulse" />
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase text-white tracking-tighter font-orbitron drop-shadow-lg">Ready to Start?</h2>
          <p className="text-neutral-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-mono bg-card/40 p-6 rounded-2xl border border-white/5 backdrop-blur-md">
            Get your premium business website built for free today. Stop paying high agency fees and start spending only on results.
          </p>
          <ClientLoginButton label="CREATE FREE ACCOUNT" className="h-16 px-12 text-sm bg-primary text-black font-black tracking-[0.2em] uppercase shadow-[0_0_40px_rgba(0,245,255,0.3)] hover:scale-105 transition-all rounded-xl" />
          
          <div className="pt-20 text-[10px] font-mono text-neutral-600 tracking-[0.5em] uppercase border-t border-white/5 mt-12">
            © 2026 LOYALTIES INDIA // MARKETING NETWORK
          </div>
        </div>
      </footer>
    </main>
  );
}