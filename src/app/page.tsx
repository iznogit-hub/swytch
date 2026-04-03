"use client";

import React from "react";
import Link from "next/link";
import { 
  Globe, ArrowRight, LayoutGrid, CheckCircle2, 
  Component, BookOpen, ArrowUpRight,
  ShieldCheck, LayoutTemplate, Smartphone, TrendingUp,
  Eye, Zap, Play, Terminal, Crown, Flame, Star, Trophy, Sword, TargetIcon,
  Cpu,
  LockIcon,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- IMPORTS FOR DATA ---
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";
import { UI_COMPONENTS } from "@/components/uilibrary";

// ============================================================================
// 0. HELPER: LIVE IFRAME PREVIEW
// ============================================================================
// This component forces the iframe to render at desktop resolution (e.g., 1200px+) 
// and visually scales it down to fit perfectly inside the thumbnail cards.
const IframePreview = ({ id, scale = 4, className }: { id: string, scale?: number, className?: string }) => (
  <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
    <div 
      className="origin-top-left pointer-events-none" 
      style={{ width: `${scale * 100}%`, height: `${scale * 100}%`, transform: `scale(${1 / scale})` }}
    >
      <iframe 
        src={`/niche/${id}/demo`} 
        className="w-full h-full border-none pointer-events-none bg-black" 
        scrolling="no" 
        tabIndex={-1} 
      />
    </div>
  </div>
);

// --- MOCK PLAYBOOKS FOR LANDING PAGE SHOWCASE ---
const TOP_PLAYBOOKS = [
  { id: "ig-algo", title: "IG Viral Blueprint", category: "Social Growth", price: "₹49", icon: TrendingUp, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20", glow: "shadow-purple-500", desc: "Reels algorithm ko hack karein aur Explore page par dominate karein." },
  { id: "local-cafe", title: "Cafe SaaS Setup", category: "Local Business", price: "₹49", icon: Smartphone, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20", glow: "shadow-emerald-500", desc: "Local cafes ke liye WhatsApp loyalty programs banayein aur retainers lein." },
  { id: "yt-shorts", title: "Faceless YouTube", category: "Video Creation", price: "₹29", icon: Play, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", glow: "shadow-red-500", desc: "Massive views guarantee karne ke liye exact upload timings aur title structures." },
  { id: "cold-dm", title: "Cold DM Mastery", category: "Outbound Sales", price: "₹49", icon: Sword, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20", glow: "shadow-cyan-500", desc: "Foreign clients close karein jo high-ticket graphic design ya editing chahte hain." },
];

export default function LandingPage() {
  const templates = Object.entries(NICHE_DATA);
  const marketing = Object.entries(MARKETING_PACKAGES);

  return (
    <main className="min-h-screen bg-black text-zinc-400 font-sans overflow-x-hidden selection:bg-purple-500/30 selection:text-purple-200">
      
      {/* ─── TOP NAVBAR ─── */}
      <header className="sticky top-0 z-50 px-6 py-4 flex justify-between items-center bg-black/80 backdrop-blur-2xl border-b border-white/10 shadow-sm">
        <div className="flex items-center gap-4 text-white font-black tracking-[-1px] text-xl">
          <LayoutGrid size={24} className="text-purple-500" /> 
          <span className="hidden sm:inline-block">LOYALTIES NETWORK</span>
        </div>

        <div className="flex items-center gap-6 text-[10px] font-black text-zinc-400 tracking-widest uppercase">
          <a href="#designs" className="hover:text-purple-400 transition-all hidden md:block">Architectures</a>
          <a href="#ui-library" className="hover:text-cyan-400 transition-all hidden md:block">Power-Ups</a>
          <a href="#playbooks" className="hover:text-emerald-400 transition-all hidden md:block">Vault</a>
          <div className="h-4 w-px bg-white/10 hidden md:block" />
          <Link href="/auth/login" className="hover:text-white transition-all">Login</Link>
          <Link href="/auth/login" className="bg-gradient-to-r from-purple-500 to-cyan-400 text-black px-6 py-2.5 rounded-3xl hover:scale-105 transition-transform font-black shadow-[0_0_20px_-5px] shadow-purple-400">
            ENTER EMPIRE
          </Link>
        </div>
      </header>

      {/* ─── HERO SECTION (GAMIFIED) ─── */}
      <section className="relative pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.15)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.1)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          {/* Player Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 border border-purple-500/30 bg-purple-500/10 rounded-full shadow-[0_0_30px_-5px] shadow-purple-500/50">
            <Crown size={16} className="text-amber-400" />
            <span className="text-[10px] font-black text-purple-300 uppercase tracking-[0.2em]">LVL 1 HUSTLER TO EMPIRE BUILDER</span>
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-600 tracking-[-3px] uppercase leading-[0.85] py-2">
            APNA DIGITAL <br className="hidden sm:block"/> EMPIRE BANAO.
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Premium websites, modular UI power-ups, aur viral strategy playbooks. English aati hai? Toh aap yeh game jeet sakte ho. Base node start at just <strong className="text-white">₹499</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Link href="/auth/login" className="w-full sm:w-auto px-12 py-5 bg-gradient-to-r from-purple-500 to-cyan-400 text-black font-black text-sm uppercase tracking-widest rounded-3xl hover:scale-105 transition-all shadow-[0_0_40px_-10px] shadow-cyan-400 flex items-center justify-center gap-3">
              START CONQUERING <Sword size={18} />
            </Link>
            <Link href="#designs" className="w-full sm:w-auto px-12 py-5 bg-black border-2 border-white/10 text-white font-black text-sm uppercase tracking-widest rounded-3xl hover:bg-white/5 transition-all flex items-center justify-center gap-3">
              BROWSE VAULT <ArrowRight size={18} />
            </Link>
          </div>
          
          {/* Quick Stats */}
          <div className="flex items-center justify-center gap-6 pt-10 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            <span className="flex items-center gap-2"><LockIcon size={14} className="text-emerald-500" /> Secure UPI</span>
            <span className="hidden sm:block text-zinc-800">/</span>
            <span className="flex items-center gap-2"><Cpu size={14} className="text-cyan-500" /> Direct Dev Connect</span>
            <span className="hidden sm:block text-zinc-800">/</span>
            <span className="flex items-center gap-2"><Zap size={14} className="text-purple-500" /> 24hr Live Node</span>
          </div>
        </div>
      </section>

      {/* ─── QUEST SYSTEM (How it works) ─── */}
      <section className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="flex items-center justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-[-1px] text-white flex items-center gap-4">
              <TargetIcon className="text-pink-500" size={36} /> ONBOARDING QUEST
            </h2>
            <p className="text-zinc-400 mt-2 font-medium">Idea se live website tak ka sabse clear raasta. Zero tech headaches.</p>
          </div>
          <div className="hidden md:flex text-[10px] font-black font-mono bg-pink-500/10 text-pink-400 px-4 h-8 rounded-3xl items-center border border-pink-500/20">
            3 MISSIONS • +500 XP
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0A0B0E] border border-white/10 p-8 rounded-[2rem] hover:border-cyan-500/50 transition-colors shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/20 group-hover:bg-cyan-500 transition-colors" />
            <div className="text-[10px] font-black font-mono text-cyan-500 uppercase tracking-widest mb-6">Mission 01</div>
            <h3 className="text-2xl font-black text-white mb-3 uppercase">Select Setup</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-medium">Apne niche ke hisaab se premium architecture chunein. Extra UI features chahiye? Cart mein add karein.</p>
            <LayoutTemplate className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-cyan-500/10 transition-colors" size={120} />
          </div>

          <div className="bg-[#0A0B0E] border border-white/10 p-8 rounded-[2rem] hover:border-emerald-500/50 transition-colors shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/20 group-hover:bg-emerald-500 transition-colors" />
            <div className="text-[10px] font-black font-mono text-emerald-500 uppercase tracking-widest mb-6">Mission 02</div>
            <h3 className="text-2xl font-black text-white mb-3 uppercase">Secure Payment</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-medium">PhonePe, GPay ya Paytm se scan karein. Sirf ₹499 base fee. 100% encrypted aur secure gateway.</p>
            <ShieldCheck className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-emerald-500/10 transition-colors" size={120} />
          </div>

          <div className="bg-gradient-to-br from-[#121212] to-[#1a1428] border border-purple-500/30 p-8 rounded-[2rem] shadow-[0_0_30px_-10px] shadow-purple-500 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-purple-500" />
            <div className="text-[10px] font-black font-mono text-purple-400 uppercase tracking-widest mb-6 flex items-center gap-2">Mission 03 <Star size={12}/></div>
            <h3 className="text-2xl font-black text-white mb-3 uppercase relative z-10">Dev Connect</h3>
            <p className="text-sm text-zinc-300 leading-relaxed font-medium relative z-10">Payment done? Seedha dashboard mein developer se connect karein. Hum aapki site live push karenge.</p>
            <Cpu className="absolute -bottom-4 -right-4 text-purple-500/20" size={120} />
          </div>
        </div>
      </section>

      {/* ─── TRENDING WEBSITES (ARCHITECTURES) ─── */}
      <section id="designs" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-[-2px] uppercase">Architectures</h2>
            <p className="text-zinc-400 mt-2 font-medium text-lg">Bespoke frameworks ready for instant deployment.</p>
          </div>
          <div className="flex gap-3">
             <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-400/10 px-5 py-2.5 rounded-3xl border border-emerald-400/20 shadow-inner">BASE: ₹499</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {templates.slice(0, 8).map(([id, niche]: [string, any], index: number) => {
            // Fake gamified rarity for landing page display
            const rarity = index % 3 === 0 ? "LEGENDARY" : index % 2 === 0 ? "EPIC" : "RARE";
            const rarityColor = rarity === "LEGENDARY" ? "text-amber-400 bg-amber-400/10 border-amber-400/30" : rarity === "EPIC" ? "text-purple-400 bg-purple-400/10 border-purple-400/30" : "text-cyan-400 bg-cyan-400/10 border-cyan-400/30";

            return (
              <div key={id} className="group relative bg-[#0A0B0E] p-5 rounded-[2rem] border border-white/5 hover:border-white/20 transition-all duration-300 overflow-hidden hover:-translate-y-2 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
                
                <div className="relative aspect-[4/3] mb-5 shadow-inner rounded-2xl overflow-hidden bg-black border border-white/10 z-0 group-hover:border-cyan-500/50 transition-colors">
                  {/* LIVE IFRAME PREVIEW ON LANDING PAGE */}
                  <IframePreview id={id} scale={4} className="opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                  
                  <div className={cn("absolute top-3 right-3 text-[9px] font-black uppercase px-3 py-1 rounded-3xl backdrop-blur-md border shadow-lg z-20", rarityColor)}>
                    {rarity}
                  </div>
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 bg-black/40 backdrop-blur-sm">
                    <Link href="/auth/login" className="bg-cyan-500 text-black font-black text-[10px] uppercase tracking-widest px-6 py-3 rounded-3xl hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                      INSPECT NODE
                    </Link>
                  </div>
                </div>
                
                <div className="relative z-20 px-2">
                  <h3 className="text-white font-black uppercase tracking-tight text-lg mb-1">{niche.label}</h3>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed font-medium mb-4">{niche.description}</p>
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                     <p className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">{niche.category.split('/')[0]}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link href="/auth/login" className="inline-flex items-center gap-2 text-[11px] font-black text-white uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white hover:text-white transition-all">
            VIEW ALL ARCHITECTURES <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ─── GROWTH PROTOCOLS (MARKETING) ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-[-2px] uppercase flex items-center gap-4"><TrendingUp className="text-emerald-400" size={36} /> GROWTH PROTOCOLS</h2>
          <p className="text-zinc-400 mt-2 font-medium text-lg">Monthly retainers. Hum marketing sambhalenge, aap sales sambhalo.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {marketing.map(([id, pkg]: [string, any]) => (
            <div key={id} className="group relative bg-[#0A0B0E] p-5 rounded-[2rem] border border-white/5 hover:border-emerald-500/30 transition-all duration-300 overflow-hidden hover:-translate-y-2 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
              
              <div className="relative aspect-[4/3] mb-5 shadow-inner rounded-2xl overflow-hidden bg-black border border-white/10 z-0 group-hover:border-emerald-500/50 transition-colors">
                {/* LIVE IFRAME PREVIEW FOR MARKETING PROTOCOLS */}
                <IframePreview id={id} scale={4} className="opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                
                <div className="absolute top-3 right-3 text-[9px] font-black uppercase px-3 py-1 rounded-3xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 backdrop-blur-md shadow-lg z-20">
                  LIVE PROTOCOL
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 bg-black/40 backdrop-blur-sm">
                  <Link href="/auth/login" className="bg-emerald-500 text-black font-black text-[10px] uppercase tracking-widest px-6 py-3 rounded-3xl hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                    INSPECT NODE
                  </Link>
                </div>
              </div>
              
              <div className="relative z-20 px-2 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-2">
                  <pkg.icon size={16} className="text-emerald-500" />
                  <h3 className="text-white font-black uppercase tracking-tight text-lg">{pkg.label}</h3>
                </div>
                <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed font-medium mb-4">{pkg.description}</p>
                
                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                   <p className="text-[11px] font-black text-emerald-400">₹{pkg.price.toLocaleString()}/mo</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── UI LIBRARY COMPONENTS (POWER-UPS) ─── */}
      <section id="ui-library" className="py-24 bg-[#0A0B0E] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] font-black font-mono uppercase text-cyan-400 mb-6 tracking-widest shadow-[0_0_15px_rgba(34,211,238,0.15)]">
                <Component size={14} /> MODULAR UPGRADES
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-[-2px] uppercase">UI Power-Ups</h2>
              <p className="text-zinc-400 mt-3 font-medium max-w-xl text-lg">Apni website ko game ki tarah upgrade karein. Pricing tables, 3D viewers, aur custom navs add karein checkout pe.</p>
            </div>
            <Link href="/auth/login" className="text-[11px] font-black text-white uppercase tracking-widest border-b border-white/20 pb-1 hover:border-cyan-400 hover:text-cyan-400 transition-all flex items-center gap-2">
              ALL INJECTIONS <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {UI_COMPONENTS.slice(0, 8).map((comp) => (
              <div key={comp.id} className="bg-[#121212] p-4 rounded-3xl group border border-white/5 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_-10px] hover:shadow-cyan-500/40">
                <div className="relative aspect-video mb-4 rounded-2xl overflow-hidden border border-white/5 bg-black">
                  <img src={comp.imageSrc} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-700" alt={comp.name} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm">
                    <Link href="/auth/login" className="bg-cyan-500 text-black text-[10px] font-black uppercase px-5 py-2.5 rounded-3xl shadow-[0_0_15px_rgba(34,211,238,0.4)] flex items-center gap-2">
                      <Plus size={14} /> INJECT
                    </Link>
                  </div>
                </div>
                <div className="px-2">
                  <h3 className="text-white font-black truncate text-sm mb-2">{comp.name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">{comp.category}</p>
                    <p className="text-[11px] font-black text-cyan-400">+ ₹{comp.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STRATEGY PLAYBOOKS (VAULT) ─── */}
      <section id="playbooks" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.1)_0%,transparent_70%)] pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start justify-between mb-16 gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-[10px] font-black font-mono uppercase text-purple-400 mb-6 tracking-widest">
              <BookOpen size={14} /> THE KNOWLEDGE VAULT
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-[-2px] uppercase">Strategy Playbooks</h2>
            <p className="text-zinc-400 mt-3 font-medium max-w-2xl text-lg">Sirf website mat banao, use market karna seekho. Exact viral scripts, hooks, aur growth hacks to conquer the digital space.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {TOP_PLAYBOOKS.map((pb) => (
            <div key={pb.id} className={cn("p-8 rounded-[2.5rem] bg-gradient-to-br from-[#121212] to-[#0A0B0E] border transition-all duration-500 group relative overflow-hidden shadow-xl hover:-translate-y-2", pb.border, "hover:shadow-[0_0_40px_-15px]", pb.glow)}>
               <div className={cn("absolute -top-10 -right-10 w-48 h-48 blur-[80px] rounded-full opacity-20 group-hover:opacity-50 transition-all duration-700", pb.bg)} />
               
               <div className={cn("w-16 h-16 rounded-3xl bg-black border border-white/10 flex items-center justify-center mb-8 shadow-inner relative z-10 group-hover:scale-110 transition-transform", pb.color)}>
                 <pb.icon size={28} />
               </div>
               
               <div className="relative z-10">
                 <h3 className="text-2xl font-black text-white mb-2 uppercase leading-tight">{pb.title}</h3>
                 <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-5">{pb.category}</p>
                 <p className="text-sm text-zinc-400 line-clamp-3 mb-8 leading-relaxed font-medium">{pb.desc}</p>
               </div>

               <div className="flex items-center justify-between border-t border-white/10 pt-6 relative z-10">
                  <span className="font-black text-2xl text-white">{pb.price}</span>
                  <Link href="/auth/login" className={cn("text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-3xl transition-colors border shadow-inner", pb.border, pb.color, "hover:bg-white hover:text-black hover:border-white")}>
                    UNLOCK
                  </Link>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-16 border-t border-white/10 text-center bg-black relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Globe size={24} className="text-purple-500" />
          <span className="font-black tracking-[-1px] text-xl uppercase text-white">LOYALTIES NETWORK</span>
        </div>
        <p className="text-[10px] font-black font-mono text-zinc-600 uppercase tracking-[0.4em]">
          EMPOWERING THE NEXT GENERATION OF BUILDERS. © 2026
        </p>
      </footer>

    </main>
  );
}