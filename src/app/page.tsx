"use client";

import React from "react";
import Image from "next/image";
import { 
  Terminal, ShieldCheck, CheckCircle2, ShieldAlert, BarChart, 
  Network, Eye as Visibility, Activity, ShoppingCart, Layers, 
  LinkIcon, Gamepad2, Share2, Target, Radio, Megaphone, Zap, 
  Coins, Globe as GlobeIcon, Users, Search, Radar,
  Cpu,
  Layout
} from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

// Import interactive components
import { HeroTicker, ClientLoginButton, HeroBackground } from "@/components/landing-client";
import { FAQ_ITEMS } from "@/lib/landing-data";
import VideoStage from "@/components/canvas/video-stage";

// === SIMPLIFIED ECONOMY DATA ===
const CREDIT_PACKS = [
  { id: "pack_starter", name: "Starter Pack", amount: 30, price: 2999, tag: "ENTRY", perks: ["Perfect for Influencer Marketing", "Unlocks your Free Website", "Instant UPI delivery", "Access to basic analytics"] },
  { id: "pack_growth", name: "Growth Wallet", amount: 100, price: 7999, tag: "POPULAR", limited: true, perks: ["Run continuous Ad Campaigns", "Enough for E-commerce setup", "Priority WhatsApp Support", "Credits never expire"] },
  { id: "pack_sovereign", name: "Sovereign Cache", amount: 250, price: 14999, tag: "PREMIUM", perks: ["Unlock 3D Website features", "Massive PR Distributions", "Full Market Domination", "Direct access to founders"] },
];

const FREE_TEMPLATES = [
  { id: "tech-empire", title: "TECH STARTUP", desc: "Sleek SaaS & Software design", src: "/videos/templates/tech-empire.mp4" },
  { id: "fashion-realm", title: "FASHION BRAND", desc: "Luxury e-commerce aesthetic", src: "/videos/templates/fashion-realm.mp4" },
  { id: "web3-vault", title: "WEB3 & CRYPTO", desc: "Dark, modern digital vibe", src: "/videos/templates/web3-vault.mp4" },
  { id: "fitness-forge", title: "FITNESS & COACHING", desc: "High-energy platform", src: "/videos/templates/fitness-forge.mp4" },
];

const WEB_UPGRADES = [
  { id: "upg_ecommerce", name: "E-Commerce Engine", desc: "Full Store + Payment Gateway Setup", icon: ShoppingCart, cost: 20 },
  { id: "upg_portal", name: "Member Portal", desc: "Paywalls & User Login Dashboards", icon: Layers, cost: 25 },
  { id: "upg_web3", name: "Web3 Protocol", desc: "Wallet Logins + Smart Contracts", icon: LinkIcon, cost: 45 },
  { id: "upg_unity", name: "Unity 3D Design", desc: "Immersive 3D Graphics Integration", icon: Gamepad2, cost: 60 },
];

const MARKETING_PROTOCOL = [
  { 
    id: "mkt_pr_std", 
    name: "Standard PR Articles", 
    desc: "Publish your brand on 50+ news websites.", 
    icon: Share2, cost: 15,
    deliverables: ["Article written by our expert team", "Published on 50+ Indian & Global sites", "Guaranteed Google News indexing", "Great for SEO and Google Rankings"],
    stats: { velocity: 40, authority: 50, longevity: 90, color: "bg-cyan-500" }
  },
  { 
    id: "mkt_surge", 
    name: "Influencer Marketing", 
    desc: "Get shoutouts from top Instagram & Twitter pages.", 
    icon: Target, cost: 25,
    deliverables: ["We find the best creators for your niche", "Coordinated shoutouts on social media", "Direct links to your website", "Est. 10k-25k real views"],
    stats: { velocity: 95, authority: 40, longevity: 20, color: "bg-orange-500" }
  },
  { 
    id: "mkt_pr_prem", 
    name: "Premium Global PR", 
    desc: "Get featured on top-tier financial publications.", 
    icon: Radio, cost: 35,
    deliverables: ["Feature on Yahoo Finance & Bloomberg", "Distribution across US/UK networks", "Builds massive trust with investors", "Permanent high-quality SEO links"],
    stats: { velocity: 60, authority: 100, longevity: 100, color: "bg-purple-500" }
  },
  { 
    id: "mkt_ads", 
    name: "Performance Ads", 
    desc: "1 Month of expert Facebook & Google Ads management.", 
    icon: Megaphone, cost: 40,
    deliverables: ["Custom video and image ad creation", "Targeted Facebook, Instagram & Google Ads", "Testing to find the best customers", "Full sales tracking setup"],
    stats: { velocity: 85, authority: 30, longevity: 60, color: "bg-green-500" }
  },
];

export default function Home() {
  return (
    <main className="bg-black text-white font-sans overflow-x-hidden selection:bg-cyan-600 selection:text-white pb-20">
      <HeroSection />
      <NetworkPulseSection />
      <FoundationSection />
      <ArsenalSection />
      <EcosystemSection /> {/* NEW: Replaced Warzone with Tools & Network */}
      <ProcessSection />
      <DashboardPreviewSection />
      <CreditEconomySection />
      <PricingSection />
      <ManifestoSection />
      <FaqSection />
      <FooterSection />
    </main>
  );
}

// ==========================================
// 1. HERO
// ==========================================
function HeroSection() {
  return (
    <section className="relative w-full h-[100svh] min-h-[650px] flex flex-col items-center justify-center overflow-hidden border-b border-cyan-900/50 p-4 isolate transform-gpu bg-black">
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <HeroBackground />
      </div>

      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
        <div className="flex items-center justify-center gap-3 px-4 md:px-8 py-2 bg-black border border-cyan-500/50 shadow-[0_0_20px_rgba(8,145,178,0.2)] rounded-full md:rounded-none">
          <Terminal size={14} className="text-cyan-500 animate-pulse shrink-0" />
          <HeroTicker />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl bg-black/80 p-8 md:p-12 border-2 border-cyan-600 shadow-[0_0_50px_rgba(8,145,178,0.3)] text-center mt-12 md:mt-0 backdrop-blur-sm rounded-3xl md:rounded-none">
        <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-[0.03] pointer-events-none mix-blend-screen" />
        
        <div className="flex items-center justify-center gap-2 px-4 py-1.5 border border-cyan-500/30 bg-cyan-950/30 w-fit mx-auto mb-6 relative z-10 rounded-full md:rounded-none">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
          <span className="font-mono text-[10px] tracking-widest text-cyan-400 uppercase">System Status: Online</span>
        </div>

        <h1 className="text-5xl md:text-[7.5rem] font-black leading-[0.85] tracking-tighter uppercase drop-shadow-2xl font-orbitron glitch-text relative z-10">
          <span className="text-white">LOYALTIES</span>
        </h1>

        <p className="text-lg md:text-2xl font-bold text-white uppercase tracking-widest mt-6 border-y border-cyan-900/50 py-4 relative z-10">
          Transparent Marketing & Web Development.
        </p>

        <p className="text-sm md:text-lg font-mono text-neutral-400 leading-relaxed px-4 md:px-12 mt-6 relative z-10">
          We build your premium Next.js website <span className="text-cyan-400 font-bold bg-cyan-950/50 px-2 py-0.5 border border-cyan-900">completely free</span>.<br className="hidden md:block" />
          Scale with E-Commerce, PR Articles, and Ads using our simple Credit System.
        </p>

        <div className="w-full max-w-md mx-auto pt-8 flex justify-center relative z-20">
           <ClientLoginButton />
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 2. NETWORK PULSE
// ==========================================
function NetworkPulseSection() {
  return (
    <section className="relative z-20 py-12 border-y border-white/10 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { label: "Active Brands", val: "114+", sub: "Live on our Network", icon: Activity },
          { label: "PR Connections", val: "500+", sub: "News Outlets Available", icon: Radio },
          { label: "Delivery Time", val: "48h", sub: "For Website Builds", icon: Zap },
          { label: "Transparency", val: "100%", sub: "Tracked on Dashboard", icon: ShieldCheck }
        ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left group">
            <stat.icon className="text-cyan-600 mb-2 group-hover:text-cyan-400 transition-colors" size={24} />
            <span className="text-3xl md:text-4xl font-black text-white">{stat.val}</span>
            <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest mt-1">{stat.label}</span>
            <span className="text-[9px] font-mono text-neutral-600 uppercase mt-0.5">{stat.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ==========================================
// 3. FREE FOUNDATION (Templates)
// ==========================================
function FoundationSection() {
  return (
    <section className="relative z-20 py-24 bg-black border-b border-white/5 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-950/30 border border-cyan-500/50 mb-6">
            <Layout size={28} className="text-cyan-400" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white">The Free Foundation.</h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-lg">Every business needs a strong base. Create your account, pick one of our premium designs, and we build it for zero cost.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FREE_TEMPLATES.map((tmpl) => (
            <div key={tmpl.id} className="group relative h-64 overflow-hidden rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all shadow-lg">
              <video 
                src={tmpl.src} autoPlay loop muted playsInline 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                <div className="font-black uppercase text-xl text-white drop-shadow-md">{tmpl.title}</div>
                <div className="text-xs text-cyan-400 font-mono mt-1 drop-shadow-md">{tmpl.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 4. THE ARSENAL (Marketing & Upgrades)
// ==========================================
function ArsenalSection() {
  return (
    <section className="relative z-20 py-24 md:py-32 bg-neutral-950 px-6 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-950/30 border border-purple-500/50 mb-6">
            <Target size={28} className="text-purple-400" />
          </div>
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white">Grow Your Brand.</h2>
          <p className="text-sm md:text-xl text-neutral-400 max-w-3xl mx-auto mt-4">A beautiful website is useless without visitors. Buy credits and launch these high-impact marketing campaigns directly from your dashboard.</p>
        </div>

        {/* Marketing Campaigns */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-purple-950/30 border border-purple-500/30 text-purple-400 font-mono text-xs uppercase tracking-widest mb-6 rounded-lg">
            <Megaphone size={14} className="animate-pulse" /> Marketing Campaigns
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MARKETING_PROTOCOL.map((item) => (
              <div key={item.id} className="bg-black border border-white/10 rounded-3xl flex flex-col group hover:border-purple-500/50 transition-all shadow-xl">
                <div className="p-6 md:p-8 flex-1">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 bg-purple-950/30 rounded-2xl border border-purple-900/50 flex items-center justify-center shrink-0">
                        <item.icon size={28} className="text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-black uppercase text-white">{item.name}</h3>
                      <p className="text-xs font-mono text-neutral-400 mt-1">{item.desc}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-4">What We Do:</h4>
                      <ul className="space-y-3">
                        {item.deliverables.map((task, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-xs font-mono text-neutral-300 leading-tight">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 bg-neutral-900/50 p-4 rounded-2xl border border-white/5">
                      <div>
                        <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Traffic Speed</span><span>{item.stats.velocity}%</span></div>
                        <Progress value={item.stats.velocity} className="h-1.5 bg-black [&>div]:bg-orange-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Brand Trust</span><span>{item.stats.authority}%</span></div>
                        <Progress value={item.stats.authority} className="h-1.5 bg-black [&>div]:bg-purple-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Long-Term Value</span><span>{item.stats.longevity}%</span></div>
                        <Progress value={item.stats.longevity} className="h-1.5 bg-black [&>div]:bg-cyan-500" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-neutral-900 border-t border-white/5 flex items-center justify-between rounded-b-3xl">
                  <div className="flex items-center gap-3">
                    <Coins size={24} className="text-cyan-500" />
                    <span className="text-4xl font-black text-cyan-400 leading-none">{item.cost}</span>
                  </div>
                  <div className="text-[10px] font-mono text-neutral-500 uppercase flex items-center gap-2">
                    <Zap size={12} className="text-yellow-500"/> One-Click Setup
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Development Addons */}
        <div>
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-950/30 border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest mb-6 rounded-lg">
            <Cpu size={14} className="animate-pulse" /> Website Add-ons
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {WEB_UPGRADES.map((item) => (
              <div key={item.id} className="bg-black border border-white/10 p-6 flex flex-col gap-4 group hover:border-blue-500/50 transition-all rounded-2xl shadow-lg">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-blue-950/30 rounded-xl">
                    <item.icon size={24} className="text-blue-500" />
                  </div>
                  <span className="text-xl font-black text-cyan-400">{item.cost} CR</span>
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase">{item.name}</h4>
                  <p className="text-[10px] font-mono text-neutral-500 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// ==========================================
// 5. THE ECOSYSTEM (Replaces Gamified Warzone)
// ==========================================
function EcosystemSection() {
  return (
    <section className="relative z-20 py-24 md:py-32 bg-black px-6 border-b border-cyan-900/30 overflow-hidden">
      
      {/* Background FX */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05),transparent_70%)]" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-600 to-transparent opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Info */}
        <div>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-950/30 border border-cyan-600/50 mb-6">
            <GlobeIcon size={28} className="text-cyan-500" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white leading-none mb-6">
            More than an agency. <span className="text-cyan-500">A Network.</span>
          </h2>
          <p className="text-neutral-400 text-lg leading-relaxed mb-8">
            Your dashboard comes packed with tools to help you study the market, see what other founders are building, and earn credits for free.
          </p>

          <div className="space-y-4 font-mono text-sm">
            <div className="flex items-center gap-4 bg-neutral-950 border border-white/10 p-4 rounded-xl">
              <Radar className="text-cyan-500" /> 
              <div><span className="text-white font-bold">Live Network Map:</span> See global brand deployments in real-time.</div>
            </div>
            <div className="flex items-center gap-4 bg-neutral-950 border border-purple-900/50 p-4 rounded-xl">
              <Search className="text-purple-400" /> 
              <div><span className="text-purple-400 font-bold">Competitor Scan:</span> Analyze rival websites to find their weaknesses.</div>
            </div>
            <div className="flex items-center gap-4 bg-neutral-950 border border-yellow-600/30 p-4 rounded-xl">
              <Users className="text-yellow-500" /> 
              <div><span className="text-yellow-500 font-bold">Referral Program:</span> Invite friends and earn credits when they launch.</div>
            </div>
          </div>
        </div>

        {/* Right Mock UI */}
        <div className="relative perspective-1000">
          <div className="transform rotate-y-[-10deg] rotate-x-[5deg] bg-neutral-950 border border-cyan-900/50 rounded-3xl p-6 shadow-[0_0_50px_rgba(6,182,212,0.15)]">
            
            {/* Mock Header */}
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
              <div className="font-black uppercase tracking-widest text-white flex items-center gap-2">
                <Activity size={18} className="text-cyan-500" /> SYSTEM TOOLS
              </div>
              <div className="text-[10px] font-mono text-neutral-500 bg-black px-3 py-1 rounded-full border border-white/10">
                All Systems Online
              </div>
            </div>

            {/* Mock Tools */}
            <div className="space-y-4">
              <div className="bg-black border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-950/30 rounded-xl border border-purple-900/50 flex items-center justify-center">
                    <Search size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm uppercase">Competitor Intel</div>
                    <div className="text-[10px] font-mono text-neutral-500 mt-1">Scan SEO & Speed</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-mono text-purple-400 uppercase bg-purple-950/50 border border-purple-900 px-3 py-1.5 rounded-lg">Run Scan</div>
                </div>
              </div>

              <div className="bg-cyan-950/20 border border-cyan-900/50 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-950/50 rounded-xl flex items-center justify-center">
                    <Users size={20} className="text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-bold text-cyan-400 text-sm uppercase">Your Invite Link</div>
                    <div className="text-[10px] font-mono text-neutral-500 mt-1">loyalties.io/ref/you</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-black text-yellow-500">+50 CR</div>
                  <div className="text-[9px] font-mono text-cyan-400 uppercase mt-1">Per Signup</div>
                </div>
              </div>
            </div>

          </div>
          
          {/* Decorative floating elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-600/20 blur-2xl rounded-full pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-600/20 blur-3xl rounded-full pointer-events-none" />
        </div>

      </div>
    </section>
  );
}

// ==========================================
// 6. PROCESS (48 Hour Protocol)
// ==========================================
function ProcessSection() {
  return (
    <section className="relative z-20 py-32 bg-neutral-950 px-6 border-b border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white">The 48-Hour Guarantee.</h2>
          <p className="text-neutral-400 mt-4 text-lg">Watch your website being built in real-time.</p>
        </div>
        
        <div className="bg-black border border-cyan-500/30 p-8 md:p-12 relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.1)] rounded-3xl text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#06b6d415_0%,transparent_70%)]" />
          <div className="inline-flex items-center gap-3 bg-cyan-950/50 border border-cyan-500/30 px-6 py-2 rounded-full mb-8 relative z-10">
            <div className="w-3 h-3 bg-cyan-400 animate-pulse rounded-full" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">LIVE DASHBOARD TIMER</span>
          </div>
          <div className="text-5xl md:text-8xl font-black text-white tabular-nums tracking-tighter font-orbitron relative z-10 mb-8">
            47h 59m 59s
          </div>
          <div className="max-w-2xl mx-auto text-neutral-400 font-mono text-sm leading-relaxed relative z-10">
            Once you submit your brand details and select your campaigns, our team goes to work. No endless email chains. You get a live 48-hour countdown timer on your dashboard. When it hits zero, your website is live.
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 7. DASHBOARD PREVIEW
// ==========================================
function DashboardPreviewSection() {
  return (
    <section className="relative z-20 py-32 bg-black px-6 border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-center relative z-10">
        <div>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 leading-none text-white">Full Transparency.</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-cyan-950/30 flex items-center justify-center shrink-0 border border-cyan-600/30 rounded-xl">
                <BarChart className="text-cyan-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold uppercase mb-2 text-white">Live Credit Ledger</h4>
                <p className="text-neutral-500 text-sm">Every credit you buy, earn, and spend is logged. Total transparency on where your investment goes.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-cyan-950/30 flex items-center justify-center shrink-0 border border-cyan-600/30 rounded-xl">
                <Search className="text-cyan-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold uppercase mb-2 text-white">Market Research</h4>
                <p className="text-neutral-500 text-sm">Analyze your competitors and find out exactly what keywords and strategies they are using to get traffic.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-cyan-950/30 flex items-center justify-center shrink-0 border border-cyan-600/30 rounded-xl">
                <Zap className="text-cyan-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold uppercase mb-2 text-white">One-Click Setup</h4>
                <p className="text-neutral-500 text-sm">Need to add a store or run an ad campaign? Click the button in your dashboard, spend the credits, and we handle the rest.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Hologram */}
        <div className="relative p-4 border border-white/10 shadow-[0_0_50px_rgba(8,145,178,0.15)] overflow-hidden rounded-3xl">
          <div className="absolute inset-0 opacity-30 mix-blend-screen overflow-hidden">
            <VideoStage src="/videos/naina.mp4" overlayOpacity={0.1} className="!absolute !w-full !h-full !object-cover" />
          </div>
          <div className="bg-black/90 backdrop-blur-xl border border-white/10 p-8 relative z-10 rounded-2xl">
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                 <div className="w-3 h-3 bg-cyan-600 animate-pulse rounded-full" />
                 <span className="font-mono text-xs uppercase text-cyan-400">Loyalties System</span>
              </div>
              <div className="text-xl font-black text-white">15 CREDITS</div>
            </div>
            <div className="space-y-4">
              <div className="h-2 w-full bg-neutral-800 overflow-hidden rounded-full">
                <div className="h-full bg-cyan-600 w-[70%] relative overflow-hidden rounded-full">
                   <div className="absolute inset-0 bg-white/20 w-full animate-[scanline_2s_linear_infinite]" />
                </div>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-neutral-400">
                <span>PR_CAMPAIGN</span>
                <span className="text-cyan-400">WRITING ARTICLE (70%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 8. CREDIT ECONOMY
// ==========================================
function CreditEconomySection() {
  return (
    <section className="relative z-20 py-32 bg-neutral-950 border-b border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-7xl font-black uppercase mb-12 text-white">The Credit Advantage</h2>
        <div className="bg-black border border-white/10 p-8 md:p-12 text-left rounded-3xl shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-cyan-500 font-mono text-xs uppercase tracking-widest mb-4">Why Credits?</h4>
              <p className="text-neutral-400 text-sm leading-relaxed font-mono">
                Traditional agencies bill you for slow meetings and retainers. <br/><br/>
                <span className="text-white font-bold">Loyalties is different.</span> You buy a credit pack instantly via UPI. Credits only disappear when we deliver exactly what you asked for (like an E-commerce store or PR campaign). You pay for results, not time.
              </p>
            </div>
            <ul className="space-y-4 font-mono">
              {[
                "No Monthly Retainers",
                "Credits Never Expire",
                "Earn Free Credits via Referrals",
                "Pay Instantly via UPI",
                "Total Dashboard Transparency"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-bold uppercase text-white">
                  <CheckCircle2 size={16} className="text-cyan-600 shrink-0" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 9. PRICING
// ==========================================
function PricingSection() {
  return (
    <section className="relative z-20 py-24 md:py-32 bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">Load Your Wallet</h2>
          <p className="text-sm md:text-base font-mono text-neutral-400 mt-4 max-w-2xl mx-auto">Remember, the core website build is free. Buy credits to launch your marketing and unlock premium features.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {CREDIT_PACKS.map((pack, i) => (
            <div key={i} className={cn(
              "relative p-6 md:p-8 bg-neutral-950 border-2 flex flex-col transition-all duration-500 rounded-3xl",
              pack.limited ? "border-cyan-500 shadow-[0_0_40px_rgba(8,145,178,0.2)] z-10 scale-100 md:scale-105" : "border-white/10 hover:border-white/30"
            )}>
              {pack.limited && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-600 text-black text-[10px] font-black px-4 py-1.5 uppercase tracking-widest whitespace-nowrap rounded-full">Most Popular</div>
              )}
              <h3 className="text-xl md:text-2xl font-black uppercase text-white mb-2">{pack.name}</h3>
              <div className="mb-8 pb-8 border-b border-white/10">
                <div className="text-4xl md:text-5xl font-black text-cyan-400">{pack.amount} CR</div>
                <div className="text-sm md:text-lg font-mono text-neutral-500 mt-2">₹{pack.price.toLocaleString()}</div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {pack.perks.map((perk, j) => (
                  <li key={j} className="flex items-start gap-3 text-xs font-mono text-neutral-300 uppercase tracking-tighter">
                    <CheckCircle2 size={16} className="text-cyan-600 shrink-0" /> {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <ClientLoginButton />
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 10. MANIFESTO
// ==========================================
function ManifestoSection() {
  return (
    <section className="relative z-20 py-32 bg-neutral-950 text-center px-6">
      <div className="max-w-4xl mx-auto">
        <ShieldAlert size={64} className="text-cyan-600 mx-auto mb-8" />
        <h2 className="text-3xl md:text-6xl font-black uppercase mb-8 text-white glitch-text font-orbitron">Stop Paying Retainers.</h2>
        <p className="text-lg md:text-2xl text-neutral-300 leading-relaxed font-mono">
          &gt; "We built Loyalties because we were tired of slow agencies and confusing pricing. We give you a free, high-end digital foundation, and let you buy exactly the marketing you need, with absolute transparency."
        </p>
        <div className="mt-12 flex flex-col items-center">
           <div className="w-16 h-1 bg-cyan-600 mb-4" />
           <span className="text-white font-black uppercase tracking-widest">Team Loyalties</span>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 11. FAQ
// ==========================================
function FaqSection() {
  return (
    <section className="relative z-20 py-32 bg-black border-t border-white/10 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white">Common Questions</h2>
        </div>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => (
            <div key={i} className="border border-white/10 p-6 md:p-8 group rounded-2xl bg-neutral-950 hover:border-cyan-500/30 transition-colors">
              <div className="font-bold text-base md:text-lg flex items-start gap-4 text-white">
                <span className="text-cyan-500 font-mono">Q{i+1}</span>
                {item.q}
              </div>
              <div className="mt-4 md:mt-6 text-neutral-400 font-mono text-xs md:text-sm leading-relaxed pl-10 border-l-2 border-cyan-900 ml-2">
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 12. FOOTER
// ==========================================
function FooterSection() {
  return (
    <footer className="py-16 md:py-24 bg-neutral-950 border-t border-white/5 relative z-20 px-6">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <ShieldCheck size={40} className="text-cyan-600 mb-6" />
        <h2 className="text-2xl md:text-4xl font-black uppercase mb-4 text-white">Ready To Grow?</h2>
        <p className="text-neutral-500 text-xs md:text-sm max-w-xl mx-auto mb-8 leading-relaxed font-mono">
          Get your custom website built for free today. Upgrade your business with zero meetings and simple, upfront pricing.
        </p>
        <ClientLoginButton variant="outline" />
        <div className="mt-12 text-[9px] md:text-[10px] font-mono text-neutral-700 tracking-widest uppercase">
          © 2026 LOYALTIES // TRANSPARENT WEB & MARKETING
        </div>
      </div>
    </footer>
  );
}