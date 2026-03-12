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
  ShieldCheck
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

  const isAuthorized = userData?.deployment?.selectedTemplate === id && userData?.deployment?.paymentStatus === "verified";
  const isLive = isAuthorized && userData?.websiteStatus === "live" && userData?.deployment?.vercelUrl;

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
      <div className="h-screen w-full bg-black text-white flex flex-col items-center justify-center font-mono p-6">
        <ShieldAlert size={64} className="mb-6 text-red-600 mx-auto animate-pulse" />
        <HackerText text="CRITICAL_ERROR" className="text-4xl font-black text-red-500 mb-2" />
        <p className="text-neutral-500 text-xs mb-8 uppercase tracking-widest">Architecture ID [{id || "NULL"}] not found in Armory.</p>
        <Link href="/dashboard" className="px-8 py-4 border border-cyan-500 text-cyan-500 hover:bg-cyan-950/30 transition-all font-black uppercase text-[10px] tracking-[0.2em] rounded-xl flex items-center">
          <ArrowLeft size={14} className="mr-2" /> Reboot to Dashboard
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
    <main className="relative h-screen w-full bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* 🌌 FULL SCREEN VIDEO BACKGROUND (70% VISIBILITY) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video 
          src={niche.videoSrc} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale-[0.5] contrast-125" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_100%)] opacity-80" />
      </div>

      {/* 📡 HUD HEADER */}
      <header className="relative z-50 flex-none px-6 py-6 border-b border-white/5 bg-black/60 backdrop-blur-2xl">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="p-3 bg-white/5 border border-white/10 hover:border-cyan-500 transition-all rounded-xl group">
              <ArrowLeft size={20} className="text-neutral-400 group-hover:text-cyan-500" />
            </Link>
            <div className="flex items-center gap-5">
              <div className={cn("w-14 h-14 border-2 flex items-center justify-center rounded-2xl bg-black/80 backdrop-blur-md shadow-2xl", niche.borderColor)}>
                <niche.icon size={28} className={niche.textColor} />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <HackerText text={niche.label.toUpperCase()} className="text-2xl font-black tracking-tighter text-white" />
                  <span className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-2 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase">Batch_01</span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className={cn("text-[10px] font-mono uppercase tracking-[0.4em]", niche.textColor)}>{niche.category}</span>
                  <span className="text-neutral-700">/</span>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Node_Status: {isLive ? "ONLINE" : "AWAITING_SYNC"}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-neutral-950/80 border border-white/10 p-1.5 rounded-2xl shadow-inner">
            <button
              onClick={() => { play("hover"); setActiveTab("BLUEPRINT"); }}
              className={cn(
                "px-8 py-3 text-[10px] font-black tracking-widest transition-all uppercase rounded-xl flex items-center gap-2", 
                activeTab === "BLUEPRINT" ? "bg-white/10 text-white border border-white/10 shadow-lg" : "text-neutral-500 hover:text-white"
              )}
            >
              <Target size={14} /> System Blueprint
            </button>
            <button
              onClick={() => { play("hover"); setActiveTab("UPLINK"); }}
              className={cn(
                "px-8 py-3 text-[10px] font-black tracking-widest transition-all uppercase rounded-xl flex items-center gap-2", 
                activeTab === "UPLINK" ? "bg-white/10 text-white border border-white/10 shadow-lg" : "text-neutral-500 hover:text-white"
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
                  <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.5)] bg-black group">
                    <video src={niche.videoSrc} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                       <div className="space-y-2">
                          <span className="bg-cyan-500 text-black px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.5)]">Live Prototype V1.4</span>
                          <h3 className="text-4xl font-black text-white uppercase tracking-tighter drop-shadow-2xl">Architecture Preview</h3>
                       </div>
                       <Link href={`/niche/${id}/demo`} className="h-16 px-10 bg-white text-black hover:bg-cyan-500 transition-all rounded-2xl flex items-center gap-3 font-black uppercase text-xs tracking-widest shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                         <Eye size={20} /> Launch Full Demo
                       </Link>
                    </div>
                  </div>

                  {/* Expanded Specs Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="bg-neutral-950/50 backdrop-blur-md border border-white/5 p-8 rounded-[2rem] hover:border-cyan-500/30 transition-all">
                        <Cpu size={24} className="text-cyan-500 mb-4" />
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-2">Core Processor</h4>
                        <p className="text-[11px] font-mono text-neutral-500 leading-relaxed uppercase">Next.js 15 App Router w/ Server Components for 99.9% Lighthouse scores.</p>
                     </div>
                     <div className="bg-neutral-950/50 backdrop-blur-md border border-white/5 p-8 rounded-[2rem] hover:border-cyan-500/30 transition-all">
                        <Globe size={24} className="text-cyan-500 mb-4" />
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-2">Edge Routing</h4>
                        <p className="text-[11px] font-mono text-neutral-500 leading-relaxed uppercase">Vercel Global CDN deployment. Content delivered from the nearest node to user.</p>
                     </div>
                     <div className="bg-neutral-950/50 backdrop-blur-md border border-white/5 p-8 rounded-[2rem] hover:border-cyan-500/30 transition-all">
                        <ShieldCheck size={24} className="text-cyan-500 mb-4" />
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-2">Security Tier</h4>
                        <p className="text-[11px] font-mono text-neutral-500 leading-relaxed uppercase">End-to-end SSL encryption. Bot mitigation and DDoS protection via Cloudflare.</p>
                     </div>
                  </div>
                </div>

                {/* Sidebar Intelligence */}
                <div className="xl:col-span-4 space-y-6">
                  <div className="bg-neutral-950 border border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
                    <h2 className="text-2xl font-black uppercase text-white mb-6 flex items-center gap-3">
                       <Database className="text-cyan-500" size={20} /> System Assets
                    </h2>
                    <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8">{niche.description}</p>
                    
                    <div className="space-y-4">
                       <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Included Architecture:</span>
                       <div className="grid grid-cols-1 gap-2">
                          {niche.features.map((f: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-black/50 border border-white/5 rounded-xl">
                               <CheckCircle2 size={14} className="text-emerald-500" />
                               <span className="text-[11px] font-mono text-neutral-300 uppercase">{f}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                       <div>
                          <span className="text-[10px] font-mono text-neutral-600 uppercase">Acquisition Fee</span>
                          <div className="text-3xl font-black text-white">₹{niche.basePrice.toLocaleString()}</div>
                       </div>
                       {!isAuthorized && (
                          <Link href="/dashboard" className={cn("h-14 px-8 flex items-center justify-center text-black font-black text-xs tracking-widest uppercase rounded-2xl transition-all shadow-lg", niche.glowColor)}>
                            Claim Slot
                          </Link>
                       )}
                    </div>
                  </div>

                  <div className="bg-black/80 border border-white/10 p-8 rounded-[2.5rem] relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-4 opacity-10"><Activity size={80}/></div>
                     <h4 className="text-sm font-black uppercase text-white mb-4">Infrastructure Health</h4>
                     <div className="space-y-5">
                        <div className="space-y-2">
                           <div className="flex justify-between text-[9px] font-mono uppercase"><span className="text-neutral-500">Uptime Protocol</span><span className="text-emerald-500">99.98%</span></div>
                           <div className="h-1 bg-neutral-900 rounded-full overflow-hidden"><div className="h-full w-full bg-emerald-500 animate-pulse" /></div>
                        </div>
                        <div className="space-y-2">
                           <div className="flex justify-between text-[9px] font-mono uppercase"><span className="text-neutral-500">Load Latency</span><span className="text-cyan-400">0.42ms</span></div>
                           <div className="h-1 bg-neutral-900 rounded-full overflow-hidden"><div className="h-full w-1/3 bg-cyan-500" /></div>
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
                  <div className="bg-neutral-950 border border-red-900/50 p-20 rounded-[3rem] text-center shadow-[0_0_100px_rgba(239,68,68,0.1)] relative overflow-hidden">
                     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.1] mix-blend-screen pointer-events-none" />
                     <Lock size={80} className="mx-auto text-red-500 mb-8 animate-pulse" />
                     <HackerText text="ACCESS_DENIED" className="text-5xl font-black text-red-500 mb-4" />
                     <p className="text-xs font-mono text-neutral-400 uppercase tracking-[0.4em] mb-12 max-w-lg mx-auto">
                        Neural link blocked. Secure this architecture in the Armory to establish a command uplink.
                     </p>
                     <Link href="/dashboard" className="inline-flex h-16 px-12 items-center justify-center bg-red-600 hover:bg-red-500 text-white font-black text-xs tracking-[0.3em] uppercase rounded-2xl transition-all shadow-[0_0_30px_rgba(239,68,68,0.4)]">
                        Initialize Acquisition
                     </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Main Form */}
                    <div className="lg:col-span-8 space-y-8">
                       <div className="bg-neutral-950 border border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-2xl relative overflow-hidden">
                          <div className={cn("absolute top-0 left-0 w-full h-1 opacity-50", niche.glowColor)} />
                          
                          <div className="flex items-center gap-4 mb-12 pb-8 border-b border-white/5">
                            <Terminal size={32} className={niche.textColor} />
                            <div>
                              <h2 className="text-2xl font-black uppercase text-white tracking-widest">Payload Injection</h2>
                              <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-[0.2em] mt-1">Configure brand parameters and map network routing.</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                               <label className={cn("text-[10px] font-mono uppercase tracking-[0.3em]", niche.textColor)}>Brand Designation</label>
                               <Input value={brandData.name} onChange={(e) => setBrandData({...brandData, name: e.target.value})} placeholder="e.g., APEX_STUDIOS" className="h-16 bg-black border-white/10 text-white font-mono text-lg rounded-2xl shadow-inner focus:border-cyan-500 transition-all" />
                            </div>
                            <div className="space-y-4">
                               <label className={cn("text-[10px] font-mono uppercase tracking-[0.3em]", niche.textColor)}>Target Domain</label>
                               <Input value={brandData.domain} onChange={(e) => setBrandData({...brandData, domain: e.target.value})} placeholder="e.g., apex.io" className="h-16 bg-black border-white/10 text-white font-mono text-lg rounded-2xl shadow-inner focus:border-cyan-500 transition-all" />
                            </div>
                            <div className="md:col-span-2 space-y-4">
                               <label className={cn("text-[10px] font-mono uppercase tracking-[0.3em]", niche.textColor)}>Mission Directive</label>
                               <textarea value={brandData.mission} onChange={(e) => setBrandData({...brandData, mission: e.target.value})} placeholder="Injected hero text for your landing page..." className="w-full h-32 bg-black border border-white/10 p-6 text-white font-mono text-sm rounded-2xl shadow-inner focus:border-cyan-500 transition-all resize-none outline-none" />
                            </div>
                          </div>

                          <div className="mt-12">
                             <Button onClick={handleSaveConfig} disabled={isSaving} className={cn("w-full h-20 font-black uppercase tracking-[0.4em] text-black rounded-[1.5rem] transition-all text-sm shadow-2xl", niche.glowColor)}>
                                {isSaving ? <Loader2 className="animate-spin mr-3" /> : <Save className="mr-3" />}
                                {isSaving ? "TRANSMITTING..." : "EXECUTE UPLINK"}
                             </Button>
                          </div>
                       </div>
                    </div>

                    {/* Uplink Metadata Sidebar */}
                    <div className="lg:col-span-4 space-y-6">
                       {isLive && (
                          <div className="bg-emerald-950/20 border border-emerald-500/50 rounded-[2rem] p-8 text-center shadow-2xl">
                             <CheckCircle2 size={40} className="text-emerald-400 mx-auto mb-4" />
                             <h4 className="text-white font-black uppercase tracking-widest mb-2">Edge Link Active</h4>
                             <div className="bg-black border border-white/10 p-3 rounded-xl mb-6 overflow-hidden">
                                <span className="text-[10px] font-mono text-emerald-400 truncate block">{userData?.deployment?.vercelUrl}</span>
                             </div>
                             <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="w-full h-12 bg-emerald-600 text-black flex items-center justify-center font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-emerald-500 transition-all">
                               Visit Live Empire
                             </a>
                          </div>
                       )}

                       <div className="bg-black border border-white/10 rounded-[2rem] p-8">
                          <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Network Palette</h4>
                          <div className="grid grid-cols-4 gap-3">
                             {BRAND_PALETTES.map(p => (
                               <button key={p.id} onClick={() => setBrandData({...brandData, colors: p.hex})} className={cn("aspect-square rounded-lg border-2 transition-all", brandData.colors === p.hex ? "border-white scale-110 shadow-lg" : "border-transparent opacity-40 hover:opacity-100")} style={{ backgroundColor: p.hex }} />
                             ))}
                          </div>
                       </div>

                       <div className="bg-neutral-900 border border-white/10 rounded-[2rem] p-8 font-mono text-[9px] uppercase space-y-4">
                          <div className="flex items-center gap-3 text-cyan-500"><Activity size={14}/> <span>System Logs</span></div>
                          <div className="space-y-2 opacity-50">
                             <div>&gt; Syncing Firebase Auth...</div>
                             <div>&gt; Checking Vercel Edge Node...</div>
                             <div>&gt; Verifying Domain SSL...</div>
                             <div className="text-emerald-500">&gt; Status: Secure</div>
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
    </main>
  );
}