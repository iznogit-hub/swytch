"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, CheckCircle2, ShieldAlert, 
  Terminal, Target, Coins, Activity, Globe, 
  Lock, Zap, Eye, Save, Loader2, ExternalLink, ArrowUpRight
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
  
  // Configuration State
  const [brandData, setBrandData] = useState({ name: "", mission: "", colors: "", domain: "" });
  const [isSaving, setIsSaving] = useState(false);

  // Authorization Checks
  const isAuthorized = userData?.deployment?.selectedTemplate === id && userData?.deployment?.paymentStatus === "verified";
  const isLive = isAuthorized && userData?.websiteStatus === "live" && userData?.deployment?.vercelUrl;

  // Sync existing data if authorized
  useEffect(() => {
    if (isAuthorized && userData?.deployment?.brandData) {
      setBrandData({
        name: userData.deployment.brandData.name || "",
        mission: userData.deployment.brandData.mission || "",
        colors: userData.deployment.brandData.colors || (niche?.textColor ? niche.textColor.replace("text-[", "").replace("]", "").replace("text-", "") : "#ffffff"),
        domain: userData.deployment.brandData.domain || "",
      });
      // Automatically switch to uplink tab if they own it
      setActiveTab("UPLINK");
    }
  }, [isAuthorized, userData, niche]);

  if (!niche) {
    return (
      <div className="h-screen w-full bg-black text-white flex flex-col items-center justify-center font-mono p-6">
        <ShieldAlert size={64} className="mb-6 text-red-600 mx-auto animate-pulse" />
        <h1 className="text-2xl font-black uppercase tracking-tighter text-red-500 mb-2">Error: Architecture Not Found</h1>
        <p className="text-neutral-500 text-xs mb-8 uppercase tracking-widest">ID [{id || "NULL"}] does not exist in the Armory.</p>
        <Link href="/dashboard" className="px-8 py-6 border border-cyan-500 text-cyan-500 hover:bg-cyan-950/30 transition-all font-black uppercase text-xs tracking-[0.2em] rounded-xl flex items-center">
          <ArrowLeft size={16} className="mr-2" /> Return to Armory
        </Link>
      </div>
    );
  }

  const Icon = niche.icon;

  const handleSaveConfig = async () => {
    if (!brandData.name || !brandData.domain || !brandData.colors) {
      toast.error("MISSING INTEL", { description: "Name, Domain, and Colors are strictly required." });
      return;
    }
    
    play("click");
    setIsSaving(true);
    
    try {
      await updateDeployment({ brandData });
      toast.success(isLive ? "UPDATES TRANSMITTED" : "CONFIGURATION LOCKED", { 
        description: isLive ? "Network routing dynamically updated." : "Network routing saved successfully." 
      });
      play("success");
    } catch (error) {
      toast.error("UPLINK FAILED");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="relative h-screen w-full bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-white selection:text-black">
      
      {/* 🌌 DYNAMIC BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <Image src={niche.imageSrc} alt="Background" fill className="object-cover grayscale contrast-125 mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
        <div className={cn("absolute top-0 right-0 w-[800px] h-[800px] blur-[200px] opacity-20 rounded-full", niche.glowColor)} />
      </div>

      {/* 📡 HUD HEADER */}
      <header className="flex-none px-6 md:px-8 py-6 border-b border-white/5 bg-black/80 backdrop-blur-2xl z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <Link href="/dashboard" className="p-3 bg-white/5 border border-white/10 hover:bg-white/10 transition-all rounded-xl group">
              <ArrowLeft size={20} className="text-neutral-400 group-hover:text-white" />
            </Link>
            <div className="flex items-center gap-4">
              <div className={cn("w-12 h-12 border flex items-center justify-center rounded-xl bg-black/50 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.5)]", niche.borderColor)}>
                <Icon size={24} className={niche.textColor} />
              </div>
              <div>
                <HackerText text={niche.label.toUpperCase()} className="text-xl md:text-2xl font-black tracking-tighter text-white leading-none mb-1" />
                <span className={cn("block text-[9px] font-mono uppercase tracking-[0.4em]", niche.textColor)}>
                  {niche.category}
                </span>
              </div>
            </div>
          </div>

          {/* TAB CONTROLS */}
          <div className="flex items-center bg-neutral-950 border border-white/10 p-1.5 rounded-xl w-full md:w-auto shadow-inner">
            <button
              onClick={() => { play("hover"); setActiveTab("BLUEPRINT"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-3 text-[10px] font-black tracking-widest transition-all uppercase rounded-lg flex items-center gap-2", 
                activeTab === "BLUEPRINT" ? cn("bg-white/10 text-white shadow-md border border-white/10") : "text-neutral-500 hover:text-white border border-transparent"
              )}
            >
              <Target size={14} /> Blueprint
            </button>
            <button
              onClick={() => { play("hover"); setActiveTab("UPLINK"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-3 text-[10px] font-black tracking-widest transition-all uppercase rounded-lg flex items-center gap-2", 
                activeTab === "UPLINK" ? cn("bg-white/10 text-white shadow-md border border-white/10") : "text-neutral-500 hover:text-white border border-transparent"
              )}
            >
              {isAuthorized ? <Terminal size={14} className={niche.textColor} /> : <Lock size={14} />} Uplink Console
            </button>
          </div>
        </div>
      </header>

      {/* 🚀 MAIN CONTENT */}
      <div className="flex-1 overflow-hidden relative z-10">
        <ScrollArea className="h-full">
          <div className="max-w-7xl mx-auto p-4 md:p-8 pb-32">
            
            {/* === TAB 1: BLUEPRINT (SPECS & DEMO) === */}
            {activeTab === "BLUEPRINT" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Visual Preview */}
                  <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] group">
                     <Image src={niche.imageSrc} alt={niche.label} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                     
                     <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                        <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg">
                           <div className={cn("w-2 h-2 rounded-full animate-pulse", niche.glowColor)} />
                           <span className="text-[10px] font-mono uppercase tracking-widest text-white">Live Prototype</span>
                        </div>
                        
                        {/* 🛡️ FIX: PROPER LINK ROUTING FOR LIVE DEMO */}
                        <Link 
                          href={`/niche/${id}/demo`}
                          className="flex items-center bg-white text-black hover:bg-neutral-200 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        >
                          <Eye size={16} className="mr-2"/> View Demo
                        </Link>
                     </div>
                  </div>

                  {/* Architecture Details */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="bg-neutral-950 border border-white/10 p-8 rounded-3xl">
                       <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 text-white">Architecture Specs</h2>
                       <p className="text-sm font-mono text-neutral-400 leading-relaxed mb-8">{niche.description}</p>
                       
                       <div className="flex items-center justify-between pt-6 border-t border-white/5">
                          <div>
                            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Base Valuation</div>
                            <div className="text-3xl font-black text-white">₹{niche.basePrice.toLocaleString()}</div>
                          </div>
                          {!isAuthorized && (
                            <Link href="/dashboard" className={cn("h-12 px-6 flex items-center justify-center text-black font-black text-xs tracking-widest uppercase rounded-xl transition-all shadow-lg", niche.glowColor.replace("bg-", "bg-").replace("-600", "-500"))}>
                               Acquire
                            </Link>
                          )}
                       </div>
                    </div>

                    <div className="bg-black border border-white/10 p-8 rounded-3xl flex-1">
                      <h3 className={cn("text-xs font-mono uppercase tracking-widest mb-6 flex items-center gap-2", niche.textColor)}>
                        <Target size={16} /> Base Infrastructure Included
                      </h3>
                      <ul className="space-y-4 mb-8">
                        {niche.features.map((feature: string, i: number) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 size={16} className={cn("shrink-0 mt-0.5", niche.textColor)} />
                            <span className="text-sm font-mono text-neutral-300">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <h3 className={cn("text-xs font-mono uppercase tracking-widest mb-4 flex items-center gap-2 pt-6 border-t border-white/5", niche.textColor)}>
                        <Zap size={16} /> Optional Payloads
                      </h3>
                      <div className="space-y-3">
                        {niche.addons?.map((addon: any, i: number) => (
                          <div key={i} className="flex items-center justify-between p-3 border border-white/5 rounded-lg bg-neutral-950">
                            <div className="font-bold text-xs text-white uppercase tracking-wide">{addon.name}</div>
                            <div className="text-xs font-black text-neutral-400">+₹{addon.price.toLocaleString()}</div>
                          </div>
                        ))}
                        {(!niche.addons || niche.addons.length === 0) && (
                          <div className="text-xs font-mono text-neutral-600 italic">No specific addons required.</div>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* === TAB 2: UPLINK (COMMAND MODULE) === */}
            {activeTab === "UPLINK" && (
              <div className="animate-in zoom-in-95 duration-500 max-w-5xl mx-auto">
                
                {!isAuthorized ? (
                  <div className="bg-neutral-950 border border-red-900/50 p-12 rounded-3xl text-center shadow-[0_0_50px_rgba(239,68,68,0.1)] relative overflow-hidden mt-10">
                     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.1] mix-blend-screen pointer-events-none" />
                     <Lock size={64} className="mx-auto text-red-500 mb-6 animate-pulse" />
                     <HackerText text="ACCESS RESTRICTED" className="text-3xl font-black text-red-500 mb-2" />
                     <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-8 max-w-md mx-auto">
                       You lack clearance for this Command Module. Secure the architecture in the Armory to establish an uplink.
                     </p>
                     <Link href="/dashboard" className="inline-flex h-14 px-8 items-center justify-center bg-red-600 hover:bg-red-500 text-white font-black text-xs tracking-widest uppercase rounded-xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)]">
                        Open Armory
                     </Link>
                  </div>
                ) : (
                  <div className="space-y-8">
                    
                    {/* 🟢 SUCCESS STATE BANNER: If the site is LIVE */}
                    {isLive && (
                      <div className="bg-emerald-950/20 border border-emerald-500/50 rounded-3xl p-8 relative overflow-hidden text-center shadow-[0_0_40px_rgba(16,185,129,0.1)]">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-500" />
                        <div className="flex items-center justify-center mb-4">
                          <CheckCircle2 size={40} className="text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black uppercase mb-2 text-white tracking-widest">Global Edge Routing Active</h2>
                        <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest mb-6">
                          Your architecture is successfully deployed and live on the network.
                        </p>
                        
                        <div className="w-full max-w-lg mx-auto bg-black border border-white/10 rounded-xl p-4 flex items-center justify-between mb-6 shadow-inner">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <Globe size={18} className="text-emerald-500 shrink-0" />
                            <span className="text-emerald-400 font-mono text-sm truncate">{userData?.deployment?.vercelUrl}</span>
                          </div>
                        </div>

                        <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center h-14 px-10 bg-emerald-600 hover:bg-emerald-500 text-black font-black tracking-widest uppercase rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                          Enter Live Empire <ArrowUpRight size={18} className="ml-2" />
                        </a>
                      </div>
                    )}

                    {/* UPLINK CONSOLE FORM */}
                    <div className="bg-neutral-950 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                      <div className={cn("absolute top-0 left-0 w-full h-1 opacity-50", niche.glowColor)} />
                      
                      <div className="flex items-center gap-3 mb-10 pb-6 border-b border-white/5">
                        <Terminal size={24} className={niche.textColor} />
                        <div>
                          <h2 className="text-xl font-black uppercase text-white tracking-widest leading-none">Payload Injection Console</h2>
                          <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-[0.2em] mt-1">Map your domain and define brand parameters.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Left Col: Basics */}
                        <div className="space-y-8">
                          <div className="space-y-3">
                            <label className={cn("text-[10px] font-mono uppercase tracking-widest", niche.textColor)}>Project / Brand Designation</label>
                            <Input 
                              type="text" 
                              value={brandData.name} 
                              onChange={(e) => setBrandData({...brandData, name: e.target.value})} 
                              placeholder="e.g., Mythos Studios" 
                              className="h-14 bg-black border-white/10 text-white font-mono text-sm focus:border-white rounded-xl shadow-inner" 
                            />
                          </div>
                          
                          <div className="space-y-3">
                            <label className={cn("text-[10px] font-mono uppercase tracking-widest flex items-center gap-2", niche.textColor)}><Globe size={14}/> Target Domain Routing</label>
                            <Input 
                              type="text" 
                              value={brandData.domain} 
                              onChange={(e) => setBrandData({...brandData, domain: e.target.value})} 
                              placeholder="e.g., mythos.com" 
                              className="h-14 bg-black border-white/10 text-white font-mono text-sm focus:border-white rounded-xl shadow-inner" 
                            />
                          </div>

                          <div className="space-y-4">
                            <label className={cn("text-[10px] font-mono uppercase tracking-widest", niche.textColor)}>Primary UI Hex Profile</label>
                            <div className="flex flex-wrap gap-3 bg-black p-4 rounded-xl border border-white/5 shadow-inner">
                              {BRAND_PALETTES.map((p) => (
                                <button 
                                  key={p.id} 
                                  onClick={() => setBrandData({...brandData, colors: p.hex})} 
                                  className={cn(
                                    "w-10 h-10 rounded-full transition-all border-2", 
                                    brandData.colors === p.hex ? "border-white scale-110 shadow-[0_0_15px_currentColor]" : "border-transparent opacity-50 hover:opacity-100 hover:scale-105"
                                  )} 
                                  style={{ backgroundColor: p.hex, color: p.hex }} 
                                  title={p.label}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right Col: Mission & DNS */}
                        <div className="space-y-8 flex flex-col">
                          <div className="space-y-3 flex-1">
                            <label className={cn("text-[10px] font-mono uppercase tracking-widest", niche.textColor)}>Mission Directive (Hero Tagline)</label>
                            <textarea 
                              value={brandData.mission} 
                              onChange={(e) => setBrandData({...brandData, mission: e.target.value})} 
                              placeholder="e.g., The next generation of underground streetwear." 
                              className="w-full bg-black border border-white/10 p-4 text-white font-mono text-sm focus:border-white h-32 outline-none rounded-xl resize-none shadow-inner" 
                            />
                          </div>

                          {!isLive && (
                            <div className="bg-black/50 border border-white/5 p-6 rounded-2xl">
                              <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Zap size={14} className={niche.textColor}/> REQUIRED DNS ROUTING
                              </div>
                              <p className="text-[10px] font-mono text-neutral-500 leading-relaxed mb-4">
                                To map your architecture to the global edge, log into your domain registrar and update your <span className="text-white font-bold">Nameservers</span> to:
                              </p>
                              <div className="flex flex-col gap-2">
                                 <code className="bg-neutral-900 border border-white/10 px-4 py-2.5 rounded-lg text-cyan-400 text-xs select-all text-center">ns1.vercel-dns.com</code>
                                 <code className="bg-neutral-900 border border-white/10 px-4 py-2.5 rounded-lg text-cyan-400 text-xs select-all text-center">ns2.vercel-dns.com</code>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Execute Button */}
                      <div className="mt-10 pt-8 border-t border-white/5">
                        <Button 
                          onClick={handleSaveConfig} 
                          disabled={isSaving || !brandData.name || !brandData.domain || !brandData.colors} 
                          className={cn("w-full h-16 font-black uppercase tracking-[0.2em] text-black rounded-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]", niche.glowColor.replace("bg-", "bg-").replace("-600", "-500 hover:brightness-110"))}
                        >
                          {isSaving ? <Loader2 className="animate-spin mr-3" size={20} /> : <Save className="mr-3" size={20} />}
                          {isSaving ? "TRANSMITTING PAYLOAD..." : (isLive ? "SYNC UPDATES TO EDGE" : "LOCK INJECTION DATA")}
                        </Button>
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