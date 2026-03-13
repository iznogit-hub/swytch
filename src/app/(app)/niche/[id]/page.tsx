"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, CheckCircle2, ShieldAlert, 
  Terminal, Target, Coins, Activity, Globe, 
  Lock, Zap, Eye, Save, Loader2, ExternalLink, ArrowUpRight,
  Database, Server, Cpu, BarChart3, Fingerprint, Search,
  ShieldCheck, AlertTriangle
} from "lucide-react";

import { NICHE_DATA } from "@/lib/niche-data"; 
import { useAuth } from "@/lib/context/auth-context";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const BRAND_PALETTES = [
  { id: "neon_cyan", label: "Neon Cyan", hex: "#06b6d4" },
  { id: "matrix_green", label: "Matrix Green", hex: "#22c55e" },
  { id: "alert_red", label: "Alert Red", hex: "#ef4444" },
  { id: "wealth_gold", label: "Wealth Gold", hex: "#eab308" },
  { id: "web3_purple", label: "Deep Purple", hex: "#a855f7" },
  { id: "trust_blue", label: "Trust Blue", hex: "#3b82f6" },
  { id: "cyber_pink", label: "Cyber Pink", hex: "#ec4899" },
  { id: "minimal_white", label: "Minimal White", hex: "#ffffff" },
];

export default function NicheCommandModule() {
  const params = useParams();
  const router = useRouter();
  const { play } = useSfx();
  const { userData, updateDeployment } = useAuth();
  
  const id = params?.id as string;
  const niche = useMemo(() => id ? NICHE_DATA[id] : undefined, [id]);

  const [activeTab, setActiveTab] = useState<"BLUEPRINT" | "UPLINK">("BLUEPRINT");
  const [brandData, setBrandData] = useState({ name: "", mission: "", colors: "", domain: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [glitch, setGlitch] = useState(false);

  const isAuthorized = userData?.deployment?.selectedTemplate === id && userData?.deployment?.paymentStatus === "verified";
  const isLive = isAuthorized && userData?.websiteStatus === "live" && userData?.deployment?.vercelUrl;

  useEffect(() => {
    // Random Glitch Effect
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);
    return () => clearInterval(glitchInterval);
  }, []);

  useEffect(() => {
    if (isAuthorized && userData?.deployment?.brandData) {
      setBrandData({
        name: userData.deployment.brandData.name || "",
        mission: userData.deployment.brandData.mission || "",
        colors: userData.deployment.brandData.colors || (niche?.textColor ? niche.textColor.replace("text-[", "").replace("]", "").replace("text-", "") : "#ffffff"),
        domain: userData.deployment.brandData.domain || "",
      });
      setActiveTab("UPLINK");
    }
  }, [isAuthorized, userData, niche]);

  if (!niche) {
    return (
      <div className={cn("h-screen w-full bg-black text-white flex flex-col items-center justify-center font-mono p-6 selection:bg-red-500 selection:text-white", glitch && "invert hue-rotate-180")}>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.1),transparent_50%)] pointer-events-none" />
        <AlertTriangle size={80} className="mb-6 text-red-600 mx-auto animate-pulse drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" />
        <HackerText text="CRITICAL_ERROR" className="text-5xl font-black italic text-red-500 mb-2 drop-shadow-md" />
        <p className="text-red-200/50 text-xs mb-10 uppercase tracking-[0.3em] font-bold">Architecture ID [{id || "NULL"}] not found in Armory.</p>
        <Link href="/dashboard" className="h-16 px-10 border border-red-500/50 text-red-400 hover:text-white hover:bg-red-600 transition-all font-black uppercase text-[10px] tracking-[0.2em] rounded-xl flex items-center shadow-[0_0_30px_rgba(239,68,68,0.2)] hover:shadow-[0_0_50px_rgba(239,68,68,0.5)]">
          <ArrowLeft size={16} className="mr-3" /> Sever Connection
        </Link>
      </div>
    );
  }

  const handleSaveConfig = async () => {
    if (!brandData.name || !brandData.domain || !brandData.colors) {
      toast.error("MISSING INTEL", { description: "Name, Domain, and Colors are strictly required." });
      return;
    }
    play("click");
    setIsSaving(true);
    try {
      await updateDeployment({ brandData });
      toast.success(isLive ? "NETWORK UPDATED" : "UPLINK SECURED");
      play("success");
    } catch (error) {
      toast.error("UPLINK FAILED");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className={cn(
        "relative h-screen w-full bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-black",
        glitch && "invert hue-rotate-180"
    )}>
      
      {/* 🌌 FULL SCREEN VIDEO BACKGROUND (70% VISIBILITY) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video 
          src={niche.videoSrc} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale-[0.8] mix-blend-screen" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* 📡 HUD HEADER */}
      <header className="relative z-50 flex-none px-6 py-6 border-b border-white/5 bg-black/60 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="p-3 bg-black/50 backdrop-blur-md border border-white/10 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all rounded-xl group">
              <ArrowLeft size={20} className="text-neutral-500 group-hover:text-cyan-400 transition-colors" />
            </Link>
            <div className="flex items-center gap-5">
              <div className={cn("w-14 h-14 border-2 flex items-center justify-center rounded-2xl bg-black/80 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.5)]", niche.borderColor)}>
                <niche.icon size={28} className={niche.textColor} />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <HackerText text={niche.label.toUpperCase()} className="text-2xl font-black italic tracking-tighter text-white font-orbitron drop-shadow-md" />
                  <span className={cn("bg-black/50 backdrop-blur-md border px-2 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase", niche.borderColor, niche.textColor)}>Batch_01</span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className={cn("text-[10px] font-mono uppercase tracking-[0.4em] drop-shadow-[0_0_5px_currentColor]", niche.textColor)}>{niche.category}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1.5">
                    {isLive ? <><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_5px_#10b981]"/> NODE_ONLINE</> : "AWAITING_SYNC"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-black/50 backdrop-blur-md border border-white/10 p-1.5 rounded-2xl shadow-inner">
            <button
              onClick={() => { play("hover"); setActiveTab("BLUEPRINT"); }}
              className={cn(
                "px-8 py-3 text-[10px] font-black italic tracking-widest transition-all uppercase rounded-xl flex items-center gap-2", 
                activeTab === "BLUEPRINT" ? "bg-white/10 text-white border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)]" : "text-neutral-500 hover:text-white"
              )}
            >
              <Target size={14} /> System Blueprint
            </button>
            <button
              onClick={() => { play("hover"); setActiveTab("UPLINK"); }}
              className={cn(
                "px-8 py-3 text-[10px] font-black italic tracking-widest transition-all uppercase rounded-xl flex items-center gap-2", 
                activeTab === "UPLINK" ? "bg-white/10 text-white border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)]" : "text-neutral-500 hover:text-white"
              )}
            >
              {isAuthorized ? <Terminal size={14} className={niche.textColor} /> : <Lock size={14} />} Uplink Console
            </button>
          </div>
        </div>
      </header>

      {/* 🖥️ MAIN ENGINE ROOM */}
      <div className="flex-1 overflow-hidden relative z-10 flex flex-col">
        <ScrollArea className="flex-1">
          <div className="max-w-[1800px] mx-auto p-6 md:p-10 pb-32">
            
            {/* === TAB 1: BLUEPRINT (SPECS 2.0) === */}
            {activeTab === "BLUEPRINT" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                
                {/* 70% Visibility Centerpiece */}
                <div className="xl:col-span-8 space-y-8">
                  <div className={cn("relative aspect-video rounded-[3rem] overflow-hidden border-2 bg-black group shadow-2xl", niche.borderColor)}>
                    <div className={cn("absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity mix-blend-screen pointer-events-none", niche.glowColor)} />
                    <video src={niche.videoSrc} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-80 group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end z-10">
                       <div className="space-y-3">
                          <span className={cn("text-black px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg", niche.glowColor.replace("shadow", "bg"))}>Live Prototype V1.4</span>
                          <h3 className="text-4xl md:text-5xl font-black italic text-white uppercase tracking-tighter drop-shadow-2xl font-orbitron">Architecture Preview</h3>
                       </div>
                       <Link href={`/niche/${id}/demo`} className="h-16 px-10 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-black transition-all rounded-2xl flex items-center gap-3 font-black uppercase text-xs tracking-widest shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                         <Eye size={20} /> Launch Full Demo
                       </Link>
                    </div>
                  </div>

                  {/* Expanded Specs Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] hover:border-cyan-400 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] group">
                        <Cpu size={24} className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                        <h4 className="text-white font-black italic uppercase tracking-widest text-sm mb-2">Core Processor</h4>
                        <p className="text-[11px] font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">Next.js 15 App Router w/ Server Components for 99.9% Lighthouse scores.</p>
                     </div>
                     <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] hover:border-cyan-400 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] group">
                        <Globe size={24} className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                        <h4 className="text-white font-black italic uppercase tracking-widest text-sm mb-2">Edge Routing</h4>
                        <p className="text-[11px] font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">Vercel Global CDN deployment. Content delivered from the nearest node to user.</p>
                     </div>
                     <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] hover:border-cyan-400 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] group">
                        <ShieldCheck size={24} className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                        <h4 className="text-white font-black italic uppercase tracking-widest text-sm mb-2">Security Tier</h4>
                        <p className="text-[11px] font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">End-to-end SSL encryption. Bot mitigation and DDoS protection via Cloudflare.</p>
                     </div>
                  </div>
                </div>

                {/* Sidebar Intelligence */}
                <div className="xl:col-span-4 space-y-6">
                  <div className={cn("bg-black/80 backdrop-blur-xl border p-8 rounded-[3rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden", niche.borderColor)}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-white/5 to-transparent pointer-events-none" />
                    
                    <h2 className="text-2xl font-black italic uppercase text-white mb-6 flex items-center gap-3 drop-shadow-md">
                       <Database className={niche.textColor} size={24} /> System Assets
                    </h2>
                    <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 uppercase tracking-wider">{niche.description}</p>
                    
                    <div className="space-y-4">
                       <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Included Architecture:</span>
                       <div className="grid grid-cols-1 gap-3">
                          {niche.features.map((f: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-black/50 border border-white/10 rounded-xl hover:border-white/30 transition-colors">
                               <CheckCircle2 size={16} className={niche.textColor} />
                               <span className="text-[11px] font-mono text-neutral-300 uppercase tracking-wider">{f}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="mt-10 pt-8 border-t border-white/10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                       <div>
                          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">Acquisition Cost</span>
                          <div className="text-4xl font-black italic text-white drop-shadow-md">₹{niche.basePrice.toLocaleString()}</div>
                       </div>
                       {!isAuthorized && (
                          <Link href="/dashboard" className={cn("h-16 px-10 flex items-center justify-center text-black font-black italic text-xs tracking-widest uppercase rounded-2xl transition-all shadow-xl", niche.glowColor, niche.glowColor.replace("shadow", "bg"))}>
                            Claim Node
                          </Link>
                       )}
                    </div>
                  </div>

                  <div className="bg-black/80 backdrop-blur-xl border border-white/10 p-8 rounded-[3rem] relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                     <div className="absolute top-0 right-0 p-6 opacity-5"><Activity size={100}/></div>
                     <h4 className="text-sm font-black italic uppercase text-white mb-6 tracking-widest">Infrastructure Health</h4>
                     <div className="space-y-6 relative z-10">
                        <div className="space-y-2">
                           <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest"><span className="text-neutral-500">Uptime Protocol</span><span className="text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]">99.98%</span></div>
                           <div className="h-1.5 bg-black border border-white/10 rounded-full overflow-hidden"><div className="h-full w-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" /></div>
                        </div>
                        <div className="space-y-2">
                           <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest"><span className="text-neutral-500">Load Latency</span><span className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">0.42ms</span></div>
                           <div className="h-1.5 bg-black border border-white/10 rounded-full overflow-hidden"><div className="h-full w-1/3 bg-cyan-500 shadow-[0_0_10px_#06b6d4]" /></div>
                        </div>
                     </div>
                  </div>
                </div>

              </div>
            )}

            {/* === TAB 2: UPLINK (CONFIG 2.0) === */}
            {activeTab === "UPLINK" && (
              <div className="max-w-6xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
                
                {!isAuthorized ? (
                  <div className="bg-black/80 backdrop-blur-2xl border border-red-500/40 p-20 rounded-[3rem] text-center shadow-[0_0_80px_rgba(239,68,68,0.2)] relative overflow-hidden">
                     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-screen pointer-events-none" />
                     <Lock size={80} className="mx-auto text-red-500 mb-8 animate-pulse drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" />
                     <HackerText text="ACCESS_DENIED" className="text-5xl md:text-7xl font-black italic text-red-500 mb-6 font-orbitron drop-shadow-lg" />
                     <p className="text-xs font-mono text-red-200/60 uppercase tracking-[0.4em] mb-12 max-w-xl mx-auto leading-relaxed border-b border-red-500/20 pb-8">
                       Neural link blocked. Secure this architecture in the Armory to establish a command uplink.
                     </p>
                     <Link href="/dashboard" className="inline-flex h-16 px-12 items-center justify-center bg-red-600 hover:bg-red-500 text-black font-black italic text-xs tracking-[0.3em] uppercase rounded-2xl transition-all shadow-[0_0_40px_rgba(239,68,68,0.5)]">
                       Initialize Acquisition
                     </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Main Form */}
                    <div className="lg:col-span-8 space-y-8">
                       <div className={cn("bg-black/60 backdrop-blur-2xl border rounded-[3rem] p-10 md:p-14 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden", niche.borderColor)}>
                          <div className={cn("absolute top-0 left-0 w-full h-1 opacity-80 shadow-[0_0_20px_currentColor]", niche.glowColor.replace("shadow", "bg"))} />
                          
                          <div className={cn("flex items-center gap-5 mb-12 pb-8 border-b", niche.borderColor)}>
                            <div className={cn("w-16 h-16 rounded-2xl border-2 flex items-center justify-center bg-black shadow-inner", niche.borderColor)}>
                               <Terminal size={32} className={niche.textColor} />
                            </div>
                            <div>
                              <h2 className="text-3xl font-black italic uppercase text-white tracking-widest drop-shadow-md">Payload Injection</h2>
                              <p className={cn("text-[10px] font-mono uppercase tracking-[0.2em] mt-2", niche.textColor)}>Configure brand parameters and map network routing.</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                               <label className={cn("text-[10px] font-mono uppercase tracking-[0.3em] font-bold drop-shadow-[0_0_5px_currentColor]", niche.textColor)}>Brand Designation</label>
                               <Input value={brandData.name} onChange={(e) => setBrandData({...brandData, name: e.target.value})} placeholder="e.g., APEX_STUDIOS" className={cn("h-16 bg-black/50 border-white/10 text-white font-mono text-lg rounded-2xl shadow-inner transition-all placeholder:text-neutral-600 focus:border-current", niche.textColor)} />
                            </div>
                            <div className="space-y-4">
                               <label className={cn("text-[10px] font-mono uppercase tracking-[0.3em] font-bold drop-shadow-[0_0_5px_currentColor]", niche.textColor)}>Target Domain</label>
                               <Input value={brandData.domain} onChange={(e) => setBrandData({...brandData, domain: e.target.value})} placeholder="e.g., apex.io" className={cn("h-16 bg-black/50 border-white/10 text-white font-mono text-lg rounded-2xl shadow-inner transition-all placeholder:text-neutral-600 focus:border-current", niche.textColor)} />
                            </div>
                            <div className="md:col-span-2 space-y-4">
                               <label className={cn("text-[10px] font-mono uppercase tracking-[0.3em] font-bold drop-shadow-[0_0_5px_currentColor]", niche.textColor)}>Mission Directive</label>
                               <textarea value={brandData.mission} onChange={(e) => setBrandData({...brandData, mission: e.target.value})} placeholder="Injected hero text for your landing page..." className={cn("w-full h-32 bg-black/50 border border-white/10 p-6 text-white font-mono text-sm rounded-2xl shadow-inner transition-all resize-none outline-none placeholder:text-neutral-600 focus:border-current", niche.textColor)} />
                            </div>
                          </div>

                          <div className="mt-12 relative group">
                             <div className={cn("absolute inset-0 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-[2rem]", niche.glowColor.replace("shadow", "bg"))} />
                             <Button onClick={handleSaveConfig} disabled={isSaving} className={cn("relative w-full h-20 font-black italic uppercase tracking-[0.4em] text-black rounded-[2rem] transition-all text-sm shadow-2xl overflow-hidden", niche.glowColor.replace("shadow", "bg"))}>
                                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
                                <span className="relative z-10 flex items-center justify-center">
                                   {isSaving ? <Loader2 className="animate-spin mr-3" /> : <Save className="mr-3" />}
                                   {isSaving ? "TRANSMITTING..." : "EXECUTE UPLINK"}
                                </span>
                             </Button>
                          </div>
                       </div>
                    </div>

                    {/* Uplink Metadata Sidebar */}
                    <div className="lg:col-span-4 space-y-8">
                       {isLive && (
                          <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/50 rounded-[3rem] p-10 text-center shadow-[0_0_40px_rgba(16,185,129,0.15)] relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none" />
                             <CheckCircle2 size={48} className="text-emerald-400 mx-auto mb-6 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                             <h4 className="text-white font-black italic uppercase tracking-widest mb-3 text-lg drop-shadow-md">Edge Link Active</h4>
                             <div className="bg-black/80 border border-emerald-500/30 p-4 rounded-xl mb-8 overflow-hidden shadow-inner">
                                <span className="text-[10px] font-mono text-emerald-400 truncate block">{userData?.deployment?.vercelUrl}</span>
                             </div>
                             <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="w-full h-14 bg-emerald-600 hover:bg-emerald-500 text-black flex items-center justify-center font-black italic uppercase text-[10px] tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                               Visit Live Empire
                             </a>
                          </div>
                       )}

                       <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-[3rem] p-10 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                          <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Network Palette</h4>
                          <div className="grid grid-cols-4 gap-4">
                             {BRAND_PALETTES.map(p => (
                               <button 
                                 key={p.id} 
                                 onClick={() => setBrandData({...brandData, colors: p.hex})} 
                                 className={cn(
                                   "aspect-square rounded-xl border-2 transition-all relative overflow-hidden", 
                                   brandData.colors === p.hex ? "border-white scale-110 z-10" : "border-transparent opacity-50 hover:opacity-100 hover:scale-105"
                                 )} 
                                 style={{ backgroundColor: p.hex, boxShadow: brandData.colors === p.hex ? `0 0 20px ${p.hex}` : 'none' }} 
                               >
                                 <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
                               </button>
                             ))}
                          </div>
                       </div>

                       <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-[3rem] p-10 font-mono text-[9px] uppercase space-y-5 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                          <div className={cn("flex items-center gap-3", niche.textColor)}><Activity size={16} className="drop-shadow-[0_0_5px_currentColor]"/> <span className="font-bold tracking-widest">System Logs</span></div>
                          <div className="space-y-3 text-neutral-500 tracking-wider">
                             <div className="flex items-center gap-2"><div className="w-1 h-1 bg-neutral-600 rounded-full"/> Syncing Firebase Auth...</div>
                             <div className="flex items-center gap-2"><div className="w-1 h-1 bg-neutral-600 rounded-full"/> Checking Vercel Edge Node...</div>
                             <div className="flex items-center gap-2"><div className="w-1 h-1 bg-neutral-600 rounded-full"/> Verifying Domain SSL...</div>
                             <div className="text-emerald-400 flex items-center gap-2 pt-2 border-t border-white/5"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_5px_#10b981]"/> Status: Secure</div>
                          </div>
                       </div>
                    </div>

                  </div>
                )}
              </div>
            )}

          </div>
        </ScrollArea>
      </div>

      {/* FOOTER TICKER */}
      <div className="w-full bg-black/80 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-[100] relative">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className={cn("text-sm font-black italic uppercase tracking-widest drop-shadow-[0_0_5px_currentColor]", niche?.textColor || "text-cyan-400")}>
                        {niche?.label.toUpperCase()} CONFIGURATION
                    </span>
                    <Zap size={16} className="text-blue-500" />
                    <span className="text-sm font-mono text-white/60">
                        UPLINK TERMINAL ACTIVE
                    </span>
                    <Terminal size={16} className="text-cyan-700" />
                </div>
            ))}
        </div>
      </div>
    </main>
  );
}