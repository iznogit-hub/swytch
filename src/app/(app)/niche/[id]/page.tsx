"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, CheckCircle2, ShieldAlert, 
  Settings, Target, Globe, Lock, Zap, Eye, Save, 
  Loader2, ExternalLink, ArrowUpRight,
  Database, Smartphone, FileText, Check, Terminal,
  Palette
} from "lucide-react";

import { NICHE_DATA } from "@/lib/niche-data"; 
import { useAuth } from "@/lib/context/auth-context";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

// Clean, professional naming for colors
const BRAND_PALETTES = [
  { id: "ocean_blue", label: "Ocean Blue", hex: "#0ea5e9" },
  { id: "growth_green", label: "Growth Green", hex: "#10b981" },
  { id: "brand_red", label: "Brand Red", hex: "#ef4444" },
  { id: "premium_gold", label: "Premium Gold", hex: "#f59e0b" },
  { id: "deep_purple", label: "Deep Purple", hex: "#8b5cf6" },
  { id: "trust_blue", label: "Trust Blue", hex: "#3b82f6" },
  { id: "vibrant_pink", label: "Vibrant Pink", hex: "#ec4899" },
  { id: "clean_dark", label: "Clean Dark", hex: "#0f172a" },
];

export default function TemplateSetupPage() {
  const params = useParams();
  const router = useRouter();
  const { play } = useSfx();
  const { userData, updateDeployment } = useAuth();
  
  const id = params?.id as string;
  const niche = useMemo(() => id ? NICHE_DATA[id] : undefined, [id]);

  const [activeTab, setActiveTab] = useState<"OVERVIEW" | "SETUP">("OVERVIEW");
  const [brandData, setBrandData] = useState({ name: "", mission: "", colors: "", domain: "" });
  const [isSaving, setIsSaving] = useState(false);

  // Check if user actually owns this template
  const isAuthorized = userData?.deployment?.selectedTemplate === id && 
                      (userData?.deployment?.paymentStatus === "verified" || userData?.deployment?.paymentStatus === "pending_verification");
  const isLive = isAuthorized && userData?.websiteStatus === "live" && userData?.deployment?.vercelUrl;

  useEffect(() => {
    if (isAuthorized && userData?.deployment?.brandData) {
      setBrandData({
        name: userData.deployment.brandData.name || "",
        mission: userData.deployment.brandData.mission || "",
        colors: userData.deployment.brandData.colors || "#0ea5e9", // Default to Ocean Blue
        domain: userData.deployment.brandData.domain || "",
      });
      // If they already have data, drop them straight into the setup tab
      if (userData.deployment.brandData.name) {
        setActiveTab("SETUP");
      }
    }
  }, [isAuthorized, userData, niche]);

  // UNKNOWN / INVALID TEMPLATE
  if (!niche) {
    return (
      <div className="h-screen w-full bg-[#050505] text-zinc-400 flex flex-col items-center justify-center p-6">
        <ShieldAlert size={64} className="mb-6 text-zinc-600 mx-auto animate-pulse" />
        <h1 className="text-3xl font-medium text-white mb-2 tracking-tight">Framework Not Found</h1>
        <p className="text-zinc-500 text-sm mb-10 font-mono uppercase tracking-widest">Error 404: Node Unavailable</p>
        <Link href="/dashboard" className="h-12 px-8 bg-white text-black hover:bg-zinc-200 transition-all font-bold uppercase tracking-wider rounded-lg flex items-center text-xs">
          <ArrowLeft size={16} className="mr-3" /> Return to Dashboard
        </Link>
      </div>
    );
  }

  const handleSaveConfig = async () => {
    if (!brandData.name || !brandData.domain || !brandData.colors) {
      toast.error("Incomplete Parameters", { description: "Business Name, Domain, and Theme Color are required to proceed." });
      return;
    }
    play("click");
    setIsSaving(true);
    try {
      await updateDeployment({ brandData });
      toast.success(isLive ? "Configuration Updated" : "Deployment Data Saved");
      play("success");
    } catch (error) {
      toast.error("Transmission Failed. Retrying...");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="relative h-screen w-full bg-[#050505] text-zinc-400 font-sans overflow-hidden flex flex-col selection:bg-zinc-800 selection:text-white">
      
      {/* 🌐 GLOBAL BACKGROUND */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('/noise.png')] mix-blend-overlay" />

      {/* 📡 HEADER */}
      <header className="relative z-50 flex-none px-6 py-6 border-b border-white/[0.05] bg-[#0A0B0E]/80 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full">
          
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="p-2.5 bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.15] hover:bg-white/[0.05] transition-all rounded-lg group">
              <ArrowLeft size={18} className="text-zinc-500 group-hover:text-white transition-colors" />
            </Link>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 border border-white/[0.1] flex items-center justify-center rounded-xl bg-black shadow-lg text-zinc-300">
                <niche.icon size={24} />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-medium text-white tracking-tight leading-none">{niche.label}</h1>
                  {isLive ? (
                     <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-widest flex items-center gap-1.5">
                       <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"/> Live Node
                     </span>
                  ) : (
                     <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-widest">
                       Config Required
                     </span>
                  )}
                </div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1.5">
                  {niche.category} Array
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-black border border-white/[0.05] p-1 rounded-xl w-full md:w-auto">
            <button
              onClick={() => { play("hover"); setActiveTab("OVERVIEW"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-2 text-[10px] font-mono tracking-widest transition-all uppercase rounded-lg flex items-center justify-center gap-2", 
                activeTab === "OVERVIEW" ? "bg-white/[0.05] text-white border border-white/[0.1]" : "text-zinc-600 hover:text-zinc-400 border border-transparent"
              )}
            >
              <Target size={14} /> Spec Sheet
            </button>
            <button
              onClick={() => { play("hover"); setActiveTab("SETUP"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-2 text-[10px] font-mono tracking-widest transition-all uppercase rounded-lg flex items-center justify-center gap-2", 
                activeTab === "SETUP" ? "bg-white/[0.05] text-white border border-white/[0.1]" : "text-zinc-600 hover:text-zinc-400 border border-transparent"
              )}
            >
              {isAuthorized ? <Terminal size={14} /> : <Lock size={14} />} Configuration
            </button>
          </div>
        </div>
      </header>

      {/* 🖥️ MAIN CONTENT AREA */}
      <div className="flex-1 overflow-hidden relative z-10 flex flex-col">
        <ScrollArea className="flex-1">
          <div className="max-w-7xl mx-auto p-6 md:p-10 pb-32 w-full">
            
            {/* === TAB 1: OVERVIEW === */}
            {activeTab === "OVERVIEW" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Left Column: Visuals & Tech Specs */}
                <div className="xl:col-span-8 space-y-8">
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/[0.05] bg-black group">
                    <img 
                      src={niche.imageSrc} 
                      alt={niche.label}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-transparent" />
                    
                    <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-10">
                       <div className="space-y-2">
                          <span className="bg-white/[0.05] backdrop-blur-md text-zinc-300 border border-white/[0.1] px-3 py-1.5 rounded text-[9px] font-mono uppercase tracking-widest">Base Framework</span>
                          <h3 className="text-3xl md:text-4xl font-medium text-white tracking-tight leading-none">{niche.label}</h3>
                       </div>
                       <Link href={`/niche/${id}/demo`} className="h-10 px-6 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white transition-all rounded-lg flex items-center gap-2 font-mono uppercase text-[10px] tracking-widest">
                         <Eye size={14} /> Initialize Preview
                       </Link>
                    </div>
                  </div>

                  {/* Business Benefits Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="bg-[#0A0B0E] border border-white/[0.05] p-6 rounded-2xl hover:border-white/[0.15] transition-all">
                        <Smartphone size={20} className="text-zinc-500 mb-4" />
                        <h4 className="text-white font-medium text-sm mb-2">Edge Optimized</h4>
                        <p className="text-xs font-light text-zinc-500 leading-relaxed">Built flawlessly for mobile viewports, where 80% of network traffic originates.</p>
                     </div>
                     <div className="bg-[#0A0B0E] border border-white/[0.05] p-6 rounded-2xl hover:border-white/[0.15] transition-all">
                        <Zap size={20} className="text-zinc-500 mb-4" />
                        <h4 className="text-white font-medium text-sm mb-2">Zero Latency</h4>
                        <p className="text-xs font-light text-zinc-500 leading-relaxed">Leverages Next.js architecture to compile and serve pages instantly.</p>
                     </div>
                     <div className="bg-[#0A0B0E] border border-white/[0.05] p-6 rounded-2xl hover:border-white/[0.15] transition-all">
                        <CheckCircle2 size={20} className="text-zinc-500 mb-4" />
                        <h4 className="text-white font-medium text-sm mb-2">Secure Node</h4>
                        <p className="text-xs font-light text-zinc-500 leading-relaxed">Hosted on decentralized premium servers to maintain uptime under heavy loads.</p>
                     </div>
                  </div>
                </div>

                {/* Right Column: Features & Status */}
                <div className="xl:col-span-4 space-y-6">
                  <div className="bg-[#0A0B0E] border border-white/[0.05] p-8 rounded-2xl relative overflow-hidden">
                    
                    <h2 className="text-xl font-medium text-white mb-6 flex items-center gap-3">
                       <Database className="text-zinc-500" size={20} /> Module Specs
                    </h2>
                    <p className="text-sm font-light text-zinc-500 leading-relaxed mb-8">{niche.description}</p>
                    
                    <div className="space-y-4">
                       <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">Pre-configured Capabilities:</span>
                       <div className="grid grid-cols-1 gap-2">
                          {niche.features.map((f: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg">
                               <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                               <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">{f}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-white/[0.05] flex flex-col gap-4">
                       {!isAuthorized ? (
                          <Link href="/dashboard" className="h-12 w-full flex items-center justify-center bg-white text-black hover:bg-zinc-200 font-bold text-[10px] tracking-widest uppercase rounded-lg transition-all">
                            Acquire License to Config
                          </Link>
                       ) : (
                          <button onClick={() => setActiveTab("SETUP")} className="h-12 w-full flex items-center justify-center bg-white text-black hover:bg-zinc-200 font-bold text-[10px] tracking-widest uppercase rounded-lg transition-all">
                            Execute Configuration <ArrowUpRight size={14} className="ml-2" />
                          </button>
                       )}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* === TAB 2: SETUP (BUSINESS CONFIGURATION) === */}
            {activeTab === "SETUP" && (
              <div className="max-w-4xl mx-auto space-y-8 animate-in zoom-in-95 duration-300">
                
                {!isAuthorized ? (
                  <div className="bg-[#0A0B0E] border border-white/[0.05] p-16 rounded-2xl text-center">
                     <Lock size={48} className="mx-auto text-zinc-700 mb-6" />
                     <h2 className="text-3xl font-medium text-white mb-4 tracking-tight">Access Restricted</h2>
                     <p className="text-sm font-light text-zinc-500 mb-10 max-w-md mx-auto leading-relaxed">
                       You must hold a valid deployment license or active marketing protocol to write configuration data.
                     </p>
                     <Link href="/dashboard" className="inline-flex h-12 px-10 items-center justify-center bg-white text-black hover:bg-zinc-200 font-bold text-[10px] tracking-widest uppercase rounded-lg transition-all">
                       Return to Node
                     </Link>
                  </div>
                ) : (
                  <div className="bg-[#0A0B0E] border border-white/[0.05] rounded-2xl p-8 md:p-12 relative overflow-hidden">
                     
                     <div className="flex items-start gap-5 mb-10 pb-8 border-b border-white/[0.05]">
                       <div className="w-14 h-14 rounded-xl border border-white/[0.1] flex items-center justify-center bg-black shrink-0">
                          <Settings size={24} className="text-zinc-400" />
                       </div>
                       <div>
                         <h2 className="text-2xl font-medium text-white tracking-tight">Deployment Variables</h2>
                         <p className="text-sm font-light text-zinc-500 mt-1">Input baseline data to initialize framework compilation.</p>
                       </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       
                       {/* Brand Name */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                            <FileText size={14} className="text-zinc-600"/> Identity String <span className="text-emerald-500">*</span>
                          </label>
                          <Input 
                            value={brandData.name} 
                            onChange={(e) => setBrandData({...brandData, name: e.target.value})} 
                            placeholder="E.g., Sharma Fitness" 
                            className="h-14 bg-black border-white/[0.1] text-white font-mono text-sm rounded-lg focus:border-white/[0.3] transition-all placeholder:text-zinc-700" 
                          />
                       </div>

                       {/* Domain Name */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                            <Globe size={14} className="text-zinc-600"/> Host Domain <span className="text-emerald-500">*</span>
                          </label>
                          <Input 
                            value={brandData.domain} 
                            onChange={(e) => setBrandData({...brandData, domain: e.target.value})} 
                            placeholder="E.g., sharmafitness.com" 
                            className="h-14 bg-black border-white/[0.1] text-white font-mono text-sm rounded-lg focus:border-white/[0.3] transition-all placeholder:text-zinc-700" 
                          />
                       </div>

                       {/* About / Mission */}
                       <div className="md:col-span-2 space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                            <FileText size={14} className="text-zinc-600"/> Core Directive (Mission)
                          </label>
                          <textarea 
                            value={brandData.mission} 
                            onChange={(e) => setBrandData({...brandData, mission: e.target.value})} 
                            placeholder="Input 1-2 parameters about operations. This compiles to the hero section." 
                            className="w-full h-32 bg-black border border-white/[0.1] p-5 text-white font-mono text-xs rounded-lg transition-all resize-none outline-none focus:border-white/[0.3] placeholder:text-zinc-700" 
                          />
                       </div>
                     </div>

                     {/* Color Selection */}
                     <div className="mt-12 pt-8 border-t border-white/[0.05]">
                        <label className="flex items-center gap-2 text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-6">
                           <Palette size={14} className="text-zinc-600"/> Hex Code (Theme) <span className="text-emerald-500">*</span>
                        </label>
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                           {BRAND_PALETTES.map(p => (
                             <button 
                               key={p.id} 
                               onClick={() => setBrandData({...brandData, colors: p.hex})} 
                               className={cn(
                                 "aspect-square rounded-lg border transition-all relative flex items-center justify-center overflow-hidden", 
                                 brandData.colors === p.hex ? "border-white scale-110" : "border-white/[0.1] hover:border-white/[0.3]"
                               )} 
                               style={{ backgroundColor: p.hex }}
                               title={p.label}
                             >
                               {brandData.colors === p.hex && (
                                 <Check size={16} className={p.hex === "#0f172a" ? "text-white" : "text-black mix-blend-color-burn"} />
                               )}
                             </button>
                           ))}
                        </div>
                     </div>

                     {/* Save Action */}
                     <div className="mt-12 pt-8 border-t border-white/[0.05]">
                        <Button 
                          onClick={handleSaveConfig} 
                          disabled={isSaving} 
                          className="w-full h-14 bg-white hover:bg-zinc-200 text-black font-bold uppercase tracking-widest text-[10px] rounded-lg transition-all"
                        >
                           {isSaving ? <Loader2 className="animate-spin mr-3" /> : <Save className="mr-3 w-4 h-4" />}
                           {isSaving ? "Writing to Database..." : "Commit Variables"}
                        </Button>
                        <p className="text-center text-[10px] font-mono text-zinc-600 mt-4 uppercase tracking-widest">
                          Network architects will process this data payload for deployment.
                        </p>
                     </div>

                  </div>
                )}
                
                {/* Live Status Card (Appears below form if live) */}
                {isLive && (
                  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-8 text-center relative overflow-hidden mt-8">
                     <CheckCircle2 size={32} className="text-emerald-400 mx-auto mb-4" />
                     <h4 className="text-white font-medium uppercase tracking-widest mb-2 text-lg">Node is Online</h4>
                     <p className="text-xs text-emerald-400/80 font-light mb-6">The framework has been compiled and distributed across the edge network.</p>
                     
                     <div className="bg-black border border-white/[0.1] p-4 rounded-lg mb-6 max-w-md mx-auto">
                        <span className="text-xs font-mono text-zinc-300 truncate block">{userData?.deployment?.vercelUrl}</span>
                     </div>
                     <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 px-8 bg-transparent border border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-500/10 text-emerald-400 items-center justify-center font-bold uppercase text-[10px] tracking-widest rounded-lg transition-all">
                       Initialize Connection <ArrowUpRight size={14} className="ml-2" />
                     </a>
                  </div>
                )}

              </div>
            )}

          </div>
        </ScrollArea>
      </div>

      {/* FOOTER TICKER */}
      <div className="w-full bg-[#050505] border-t border-white/[0.05] py-2 overflow-hidden z-[100] relative">
        <div className="flex whitespace-nowrap animate-marquee font-mono">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-[9px] uppercase tracking-widest text-zinc-600">
                        RAPID COMPILATION
                    </span>
                    <span className="text-emerald-500/50">/</span>
                    <span className="text-[9px] uppercase tracking-widest text-zinc-600">
                        ENCRYPTED PAYLOADS
                    </span>
                    <span className="text-emerald-500/50">/</span>
                    <span className="text-[9px] uppercase tracking-widest text-zinc-600">
                        EDGE ARCHITECTURE
                    </span>
                    <span className="text-emerald-500/50">/</span>
                </div>
            ))}
        </div>
      </div>
    </main>
  );
}