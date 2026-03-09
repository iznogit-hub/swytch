"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import {
  Terminal, ShieldCheck, CheckCircle2, ShieldAlert, BarChart, Activity,
  Layers, Target, Globe as GlobeIcon, Users, Search, Radar, Cpu, Layout,
  Clock, Crosshair, Skull, Coins, Zap, ChevronRight, ArrowUpRight
} from "lucide-react";

import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import { Ping } from "@/components/ui/ping";
import VideoStage from "@/components/canvas/video-stage";

import { HeroTicker, ClientLoginButton, HeroBackground } from "@/components/landing-client";
import { FAQ_ITEMS } from "@/lib/landing-data";
import { CAMPAIGN_PACKAGES, MarketingPackage } from "@/lib/niche-data";

const AMMO_CRATES = [
  { id: "pack_starter", name: "Starter Cache", amount: 30, price: 2999, tag: "ENTRY", perks: ["Fund your Brand Identity", "Unlocks your Free Website", "Instant UPI Delivery", "Basic SEO Setup"] },
  { id: "pack_growth", name: "Growth Wallet", amount: 150, price: 14999, tag: "POPULAR", limited: true, perks: ["Run Viral Content Campaigns", "Execute PR Articles", "Priority Support", "Credits never expire"] },
  { id: "pack_sovereign", name: "Premium Reserve", amount: 500, price: 49999, tag: "PREMIUM", perks: ["Top-Tier News PR", "Global Ads Retargeting", "Full Market Domination", "Direct Founder Access"] },
];

// ────────────────────────────────────────────────
// SECTION COMPONENTS
// ────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative w-full h-[100svh] min-h-[800px] flex flex-col items-center justify-center overflow-hidden border-b border-white/5 p-4 isolate bg-background">
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <Image src="/images/hero-bg.jpg" alt="Hero Background" fill className="object-cover opacity-0 mix-blend-screen" priority />
        <div className="absolute inset-0 translate-y-[10%] scale-105 opacity-70" style={{ transform: "translateZ(-30px) scale(1.05)" }}>
          <HeroBackground />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.06),transparent_60%)] animate-slow-pulse" />
      </div>

      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
        <div className="flex items-center justify-center gap-3 px-8 py-2 bg-card/80 backdrop-blur-xl border border-primary/20 shadow-[0_0_30px_rgba(0,245,255,0.1)] rounded-full">
          <Terminal size={14} className="text-primary animate-pulse shrink-0" />
          <HeroTicker />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-5xl text-center px-4 mt-12 md:mt-0">
        <div className="flex items-center justify-center gap-3 px-6 py-2 border border-primary/30 bg-primary/5 w-fit mx-auto mb-8 rounded-full backdrop-blur-sm">
          <div className="text-primary scale-110">
            <Ping />
          </div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">System: Online & Ready</span>
        </div>

        <h1 className="text-6xl md:text-[9rem] font-black leading-[0.8] tracking-tighter uppercase font-orbitron relative z-10 glitch-text">
          <span className="text-white">LOYAL</span>
          <span className="text-primary drop-shadow-[0_0_30px_rgba(0,245,255,0.4)]">TIES</span>
        </h1>

        <div className="mt-12 space-y-6">
            <p className="text-xl md:text-3xl font-bold uppercase tracking-[0.2em] text-white">
              Stop Paying Agency <span className="text-destructive">Retainers.</span>
            </p>
            <p className="text-sm md:text-lg font-mono text-neutral-400 leading-relaxed max-w-2xl mx-auto border-l border-primary/30 pl-6 bg-black/40 p-4 backdrop-blur-sm">
              We build your premium Next.js website <span className="text-white font-bold underline decoration-primary">completely free</span>. 
              You only pay for the marketing campaigns you choose to run.
            </p>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 relative z-20">
            <ClientLoginButton label="CLAIM FREE WEBSITE" className="h-16 px-12 text-lg bg-primary text-black font-black hover:shadow-[0_0_40px_rgba(0,245,255,0.3)] transition-all" />
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full border border-white/5 backdrop-blur-md">
                <ShieldCheck size={14} className="text-primary" /> Google Login Required
            </div>
        </div>
      </div>
    </section>
  );
}

function ManifestoSection() {
  return (
    <section className="relative py-24 bg-background text-center px-6 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Image src="/images/inner-circle-bg.jpg" alt="Inner Circle" fill className="object-cover opacity-[0.07] mix-blend-overlay grayscale" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.08),transparent_70%)] translate-y-[5%] opacity-80" />
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <Skull size={48} className="text-secondary mx-auto mb-8 animate-pulse drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]" />
        <h2 className="text-3xl md:text-6xl font-black uppercase mb-12 text-white glitch-text font-orbitron drop-shadow-md">The Old Way is Broken.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left font-mono">
          <div className="bg-card/80 backdrop-blur-md p-8 border border-white/5 hover:border-destructive/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]">
            <h3 className="text-destructive font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><ShieldAlert size={16}/> 01. Time is Money</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">Agencies waste your time with endless meetings and calls. We don't do meetings. You select a service from your dashboard, and we deliver it.</p>
          </div>
          <div className="bg-card/80 backdrop-blur-md p-8 border border-white/5 hover:border-destructive/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]">
            <h3 className="text-destructive font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><ShieldAlert size={16}/> 02. Retainers are a Trap</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">Never pay a fixed monthly fee just to keep an agency "available". You buy credits when you need them. If you take a break, your money stays safe in your wallet.</p>
          </div>
          <div className="bg-card/80 backdrop-blur-md p-8 border border-white/5 hover:border-destructive/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]">
            <h3 className="text-destructive font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><ShieldAlert size={16}/> 03. Full Transparency</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">No hidden fees. No confusing reports. You can track exactly what our team is doing through a live progress bar on your dashboard.</p>
          </div>
          <div className="bg-card/80 backdrop-blur-md p-8 border border-white/5 hover:border-destructive/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]">
            <h3 className="text-destructive font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><ShieldAlert size={16}/> 04. You Own Everything</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">Agencies hold your website code hostage so you can't leave. We build your base website for free and give you full ownership.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrojanHorseSection() {
  return (
    <section className="relative py-32 bg-background border-b border-white/5 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Image src="/images/sectors/coding.jpg" alt="Coding Background" fill className="object-cover opacity-[0.03] grayscale mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="order-2 lg:order-1 relative aspect-video border border-white/10 group overflow-hidden bg-card rounded-xl">
           <Image 
            src="/images/sectors/tech.jpg" 
            alt="Loyalties Architecture" 
            fill
            className="object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
           <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/80 backdrop-blur-md border border-primary/20 rounded-lg">
              <div className="flex justify-between items-end">
                  <div>
                      <div className="text-[10px] font-mono text-primary uppercase mb-1">Standard Agency Cost</div>
                      <div className="text-xl md:text-2xl font-black text-white uppercase">OUR PRICE: FREE</div>
                  </div>
                  <div className="text-2xl font-black text-white/30 line-through">₹50,000</div>
              </div>
           </div>
        </div>

        <div className="order-1 lg:order-2 space-y-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10 border border-primary/30 mb-2 shadow-[0_0_20px_rgba(0,245,255,0.15)]">
            <Layout size={28} className="text-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white leading-none font-orbitron">
            Why is the website <span className="text-primary drop-shadow-[0_0_15px_rgba(0,245,255,0.5)]">Free?</span>
          </h2>
          <p className="text-neutral-400 font-mono text-sm leading-relaxed">
            Other agencies charge ₹50,000 just to set up a basic website. We build your high-speed, modern Next.js website completely for free.
          </p>
          <p className="text-neutral-300 font-mono text-sm leading-relaxed border-l-2 border-primary pl-4 bg-card/50 p-4 backdrop-blur-sm">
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
  );
}

function ArsenalSection({ groupedPackages }: { groupedPackages: Record<string, MarketingPackage[]> }) {
  return (
    <section className="relative py-24 md:py-32 bg-background px-6 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.04),transparent_70%)] opacity-70" />
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center mb-24">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-lg bg-secondary/10 border border-secondary/50 mb-6 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
            <Target size={36} className="text-secondary" />
          </div>
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white glitch-text font-orbitron">
            Marketing <span className="text-secondary drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">Services.</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mt-6 font-mono tracking-wide">
            Choose a service, pay with your credits, and our team in Meerut starts working instantly. No monthly contracts.
          </p>
        </div>

        <div className="space-y-32">
          {Object.entries(groupedPackages).map(([category, pkgs]) => (
            <div key={category} className="relative">
              
              <div className="flex items-center gap-6 mb-12 border-b border-white/10 pb-6">
                <div className="w-12 h-12 bg-card border border-secondary/50 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.2)] rounded-lg">
                  <Crosshair size={24} className="text-secondary" />
                </div>
                <h3 className="text-3xl md:text-5xl font-black uppercase text-white tracking-widest font-orbitron">
                  {category}
                </h3>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {pkgs.map((pkg) => (
                  <div key={pkg.id} className="bg-card border border-white/10 rounded-xl flex flex-col group hover:border-secondary/50 transition-all shadow-xl relative overflow-hidden hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]">
                    
                    <div className="absolute inset-0 z-0 opacity-[0.03] group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
                       {pkg.imageSrc && <Image src={pkg.imageSrc} alt={pkg.name} fill className="object-cover grayscale" />}
                       <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                    </div>

                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity z-10">
                      <Target size={120} className="text-secondary" />
                    </div>

                    <div className="p-8 md:p-10 flex-1 relative z-10">
                      <h4 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wide mb-4 group-hover:text-secondary transition-colors">{pkg.name}</h4>
                      <p className="text-sm font-mono text-neutral-300 mb-8 h-16 leading-relaxed drop-shadow-md">{pkg.description}</p>

                      <div className="space-y-6">
                        <div>
                          <div className="text-[10px] font-mono text-secondary uppercase tracking-widest mb-3 bg-secondary/10 w-fit px-2 py-1 rounded">What You Get</div>
                          <ul className="space-y-2 bg-black/40 p-4 rounded-lg backdrop-blur-sm border border-white/5">
                            {pkg.features.map((feature: string, i: number) => (
                              <li key={i} className="flex items-start gap-3">
                                <CheckCircle2 size={16} className="text-primary shrink-0" />
                                <span className="text-xs font-mono text-neutral-200">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-8 bg-black/70 backdrop-blur-md border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-20">
                      <div>
                        <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Credit Cost</div>
                        <div className="flex items-center gap-3">
                          <Coins size={28} className="text-primary" />
                          <span className="text-5xl font-black text-primary leading-none tracking-tighter">{pkg.costCR}</span>
                        </div>
                      </div>
                      
                      <div className="w-full sm:w-auto text-right">
                        <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-3 flex items-center sm:justify-end gap-2">
                          <Clock size={14} /> Time Needed: {pkg.estimatedHours}H
                        </div>
                        <ClientLoginButton label="BUY THIS SERVICE" variant="outline" className="w-full sm:w-auto text-xs py-4 border-secondary/50 text-secondary hover:bg-secondary/20 rounded-lg tracking-[0.2em]" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function EcosystemSection() {
  return (
    <section className="relative py-24 md:py-32 bg-background px-6 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Image src="/images/radar-bg.jpg" alt="Radar System" fill className="object-cover opacity-[0.05] mix-blend-screen grayscale" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05),transparent_70%)] translate-y-[8%] opacity-80" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10 border border-primary/30 mb-6 shadow-[0_0_20px_rgba(0,245,255,0.15)]">
            <GlobeIcon size={28} className="text-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white leading-none mb-6 font-orbitron">
            Everything in <span className="text-primary drop-shadow-[0_0_15px_rgba(0,245,255,0.5)]">One Place.</span>
          </h2>
          <p className="text-neutral-300 text-lg leading-relaxed mb-8 font-mono bg-card/50 p-4 border-l-2 border-primary backdrop-blur-sm">
            Your free dashboard comes packed with tools to spy on competitors, invite friends for free credits, and track your business growth.
          </p>

          <div className="space-y-4 font-mono text-sm">
            <div className="flex items-center gap-4 bg-card/80 backdrop-blur-md border border-white/5 p-4 rounded-lg">
              <Radar className="text-primary shrink-0" /> 
              <div><span className="text-white font-bold">Live Progress:</span> See what our team is working on right now.</div>
            </div>
            <div className="flex items-center gap-4 bg-card/80 backdrop-blur-md border border-secondary/30 p-4 rounded-lg">
              <Search className="text-secondary shrink-0" /> 
              <div><span className="text-secondary font-bold">Competitor Research:</span> We analyze rival websites to help you beat them.</div>
            </div>
            <div className="flex items-center gap-4 bg-card/80 backdrop-blur-md border border-accent/30 p-4 rounded-lg">
              <Users className="text-accent shrink-0" /> 
              <div><span className="text-accent font-bold">Earn Free Credits:</span> Invite friends and get free ammo when they join.</div>
            </div>
          </div>
        </div>

        <div className="relative perspective-1000 hidden md:block">
          <div className="transform rotate-y-[-10deg] rotate-x-[5deg] bg-card/90 backdrop-blur-xl border border-primary/30 p-6 shadow-[0_0_50px_rgba(0,245,255,0.15)] rounded-xl">
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
              <div className="font-black uppercase tracking-widest text-white flex items-center gap-2">
                <Activity size={18} className="text-primary" /> FREE TOOLS
              </div>
              <div className="text-[10px] font-mono text-primary bg-primary/10 px-3 py-1 border border-primary/20 rounded">
                Available Now
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-background border border-white/5 p-4 flex items-center justify-between rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/20 border border-secondary/30 flex items-center justify-center rounded">
                    <Search size={20} className="text-secondary" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm uppercase">Run Website Check</div>
                    <div className="text-[10px] font-mono text-neutral-500 mt-1">Find SEO problems</div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/30 p-4 flex items-center justify-between rounded-lg shadow-inner">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 border border-primary/30 flex items-center justify-center rounded">
                    <Users size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-primary text-sm uppercase">Share with Friends</div>
                    <div className="text-[10px] font-mono text-neutral-500 mt-1">loyalties.io/ref/invite</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-black text-accent">+50 Free Credits</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="relative py-32 bg-background px-6 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
         <Image src="/images/admin-bg.jpg" alt="Admin Terminal" fill className="object-cover opacity-[0.03] mix-blend-screen grayscale" />
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05),transparent_70%)]" />
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white font-orbitron glitch-text">The 48-Hour Promise.</h2>
          <p className="text-neutral-400 mt-4 text-lg font-mono">Watch your website being built live.</p>
        </div>
        
        <div className="bg-card/90 backdrop-blur-xl border-2 border-primary/20 p-8 md:p-20 relative overflow-hidden shadow-[0_0_50px_rgba(0,245,255,0.1)] text-center rounded-3xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.1)_0%,transparent_70%)]" />
          <div className="inline-flex items-center gap-3 bg-primary/10 border border-primary/30 px-8 py-3 mb-10 relative z-10 rounded-full">
            <div className="w-3 h-3 bg-primary animate-pulse rounded-full" />
            <span className="font-mono text-sm uppercase tracking-[0.2em] text-primary">LIVE TIMER</span>
          </div>
          <div className="text-6xl md:text-9xl font-black text-white tabular-nums tracking-tighter font-orbitron relative z-10 mb-10 drop-shadow-[0_0_20px_rgba(0,245,255,0.5)]">
            47h 59m 59s
          </div>
          <div className="max-w-3xl mx-auto text-neutral-300 font-mono text-sm leading-relaxed relative z-10 border-t border-white/10 pt-8">
            Once you submit your brand name, our team gets to work. You will see a live 48-hour countdown timer on your screen. When it hits zero, your website is live and ready for customers.
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardPreviewSection() {
  return (
    <section className="relative py-32 bg-background px-6 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Image src="/images/dashboard-bg.jpg" alt="Dashboard Elements" fill className="object-cover opacity-[0.05] mix-blend-screen grayscale" />
        <div className="absolute inset-0 bg-white/5 animate-[scanline_4s_linear_infinite]" />
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-center relative z-10">
        <div>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 leading-none text-white font-orbitron">See Proof of Work.</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-card flex items-center justify-center shrink-0 border border-primary/30 rounded-lg shadow-[0_0_15px_rgba(0,245,255,0.2)]">
                <BarChart className="text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold uppercase mb-2 text-white">Track Every Rupee</h4>
                <p className="text-neutral-400 text-sm font-mono leading-relaxed bg-card/50 p-3 rounded border border-white/5 backdrop-blur-sm">Our platform shows you exactly where your money goes. No guessing, no confusing invoices.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-card flex items-center justify-center shrink-0 border border-primary/30 rounded-lg shadow-[0_0_15px_rgba(0,245,255,0.2)]">
                <CheckCircle2 className="text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold uppercase mb-2 text-white">Direct Proof Links</h4>
                <p className="text-neutral-400 text-sm font-mono leading-relaxed bg-card/50 p-3 rounded border border-white/5 backdrop-blur-sm">When we finish a job (like a PR article), we post the live link directly to your dashboard so you can verify it.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative p-4 border border-white/10 shadow-[0_0_50px_rgba(0,245,255,0.1)] overflow-hidden bg-card/80 backdrop-blur-xl rounded-2xl">
          <div className="bg-background border border-white/5 p-8 relative z-10 rounded-xl">
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 bg-primary animate-pulse rounded-full" />
                 <span className="font-mono text-xs uppercase text-primary tracking-widest">Live Progress</span>
              </div>
              <div className="text-xl font-black text-white font-mono">Cost: 150 CR</div>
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
  );
}

function CreditEconomySection() {
  return (
    <section className="relative py-32 bg-card border-b border-white/5 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Image src="/images/store-bg.jpg" alt="Marketplace" fill className="object-cover opacity-[0.02] mix-blend-screen" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-7xl font-black uppercase mb-12 text-white font-orbitron drop-shadow-md">How Payment Works</h2>
        <div className="bg-background/90 backdrop-blur-xl border border-white/10 p-8 md:p-16 text-left shadow-2xl rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-primary font-mono text-xs uppercase tracking-widest mb-4 bg-primary/10 w-fit px-3 py-1 rounded">The Credit System</h4>
              <p className="text-neutral-300 text-sm leading-relaxed font-mono">
                Instead of paying us a blind monthly fee, you buy <span className="text-white font-bold">Credits (1 CR = ₹100).</span><br/><br/>
                You add money to your wallet easily using UPI. You only spend credits when you click "Buy" on a specific marketing service. It is safe, transparent, and fair.
              </p>
            </div>
            <ul className="space-y-4 font-mono bg-card/50 p-6 rounded-xl border border-white/5">
              {[
                "No Monthly Contracts",
                "Credits Never Expire",
                "Earn Credits via Referrals",
                "Pay easily with UPI",
                "Track every Rupee spent"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-bold uppercase text-white">
                  <CheckCircle2 size={16} className="text-primary shrink-0" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section className="relative py-32 bg-background border-b border-white/5 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <Image src="/images/store-bg.jpg" alt="Store Atmosphere" fill className="object-cover opacity-[0.03] mix-blend-overlay grayscale" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/30 blur-[150px] rounded-full" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-7xl font-black uppercase text-white font-orbitron tracking-tighter">Buy Credits</h2>
          <p className="text-primary font-mono text-xs uppercase tracking-[0.4em] bg-primary/10 w-fit mx-auto px-4 py-2 rounded-full border border-primary/20">1 Credit = ₹100</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {AMMO_CRATES.map((pack) => (
            <div key={pack.id} className={cn(
              "relative p-10 bg-card/80 backdrop-blur-md border flex flex-col transition-all rounded-2xl group",
              pack.limited ? "border-primary shadow-[0_0_50px_rgba(0,245,255,0.15)] scale-105 z-10 bg-card" : "border-white/10 hover:border-primary/50"
            )}>
              {pack.limited && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-black px-4 py-1.5 uppercase tracking-widest whitespace-nowrap rounded-full shadow-[0_0_15px_rgba(0,245,255,0.5)]">Most Popular</div>
              )}
              <h3 className="text-xl font-black uppercase text-white mb-2">{pack.name}</h3>
              <div className="text-5xl font-black text-primary tracking-tighter mb-8 pb-8 border-b border-white/10 drop-shadow-md">
                {pack.amount} <span className="text-xl">Credits</span>
              </div>
              
              <ul className="space-y-4 mb-12 flex-1">
                {pack.perks.map((perk, j) => (
                  <li key={j} className="flex items-start gap-3 text-[10px] font-mono text-neutral-300 uppercase tracking-widest">
                    <ArrowUpRight size={14} className="text-primary shrink-0" /> {perk}
                  </li>
                ))}
              </ul>
              
              <ClientLoginButton label="BUY CREDITS" className={cn(
                "w-full h-14 font-black uppercase text-xs tracking-[0.2em] rounded-lg transition-all",
                pack.limited ? "bg-primary text-black hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,245,255,0.3)]" : "bg-background border border-white/20 text-white hover:border-primary hover:text-primary"
              )} />
              
              <div className="mt-4 text-center">
                 <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">₹{pack.price.toLocaleString()} + Tax</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="relative py-32 bg-card border-b border-white/5 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
         <Image src="/images/sectors/general.jpg" alt="Data" fill className="object-cover opacity-[0.02] mix-blend-overlay grayscale" />
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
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
  );
}

function FooterSection() {
  return (
    <footer className="py-32 bg-background relative px-6 text-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
         <Image src="/images/signup-bg.jpg" alt="Final Uplink" fill className="object-cover opacity-[0.05] mix-blend-screen grayscale" />
         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary to-secondary blur-[120px] rounded-full opacity-30" />
      </div>
      
      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        <div className="w-20 h-20 bg-card border border-primary/30 flex items-center justify-center mx-auto rounded-2xl shadow-[0_0_30px_rgba(0,245,255,0.1)]">
            <Skull size={40} className="text-primary animate-pulse" />
        </div>
        <h2 className="text-5xl md:text-7xl font-black uppercase text-white tracking-tighter font-orbitron drop-shadow-lg">Ready to Start?</h2>
        <p className="text-neutral-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-mono bg-card/40 p-6 rounded-xl border border-white/5 backdrop-blur-md">
          Get your premium business website built for free today. Stop paying high agency fees and start spending only on results.
        </p>
        <ClientLoginButton label="CREATE FREE ACCOUNT" className="h-16 px-12 text-sm bg-primary text-black font-black tracking-[0.2em] uppercase shadow-[0_0_40px_rgba(0,245,255,0.3)] hover:scale-105 transition-all rounded-lg" />
        
        <div className="pt-20 text-[9px] font-mono text-neutral-600 tracking-[0.5em] uppercase border-t border-white/5 mt-12">
          © 2026 LOYALTIES INDIA // MARKETING NETWORK
        </div>
      </div>
    </footer>
  );
}

// ────────────────────────────────────────────────
// MAIN COMPONENT
// ────────────────────────────────────────────────

export default function Home() {
  const groupedPackages = useMemo(() => {
    return Object.values(CAMPAIGN_PACKAGES).reduce((acc: Record<string, MarketingPackage[]>, pkg: MarketingPackage) => {
      if (!acc[pkg.category]) acc[pkg.category] = [];
      acc[pkg.category].push(pkg);
      return acc;
    }, {});
  }, []);

  return (
    <main className="bg-background text-white selection:bg-primary selection:text-black pb-20 relative">
      {/* Global CSS noise overlay for extra terminal texture */}
      <div className="fixed inset-0 pointer-events-none bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay z-50" />
      <HeroSection />
      <ManifestoSection />
      <TrojanHorseSection />
      <ArsenalSection groupedPackages={groupedPackages} />
      <EcosystemSection />
      <ProcessSection />
      <DashboardPreviewSection />
      <CreditEconomySection />
      <PricingSection />
      <FaqSection />
      <FooterSection />
    </main>
  );
}