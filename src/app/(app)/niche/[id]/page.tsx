"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, CheckCircle2, ShieldAlert, 
  Settings, Target, Globe, Lock, Zap, Eye, Save, 
  Loader2, ExternalLink, ArrowUpRight,
  Database, Smartphone, FileText, Check, Terminal,
  Palette, ShieldCheck, Crown,
  AlertTriangle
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
      <div className="h-screen w-full bg-[#050505] text-zinc-400 flex flex-col items-center justify-center p-6 selection:bg-cyan-500/30">
        <ShieldAlert size={80} className="mb-6 text-red-500/50 mx-auto animate-pulse drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
        <h1 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase">Node Offline</h1>
        <p className="text-zinc-500 text-xs mb-10 font-mono uppercase tracking-widest font-bold">Error 404: Architecture Not Found</p>
        <Link href="/dashboard" className="h-14 px-10 bg-white text-black hover:bg-cyan-400 hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all font-black uppercase tracking-widest rounded-full flex items-center text-[10px]">
          <ArrowLeft size={16} className="mr-3" /> Return To Empire
        </Link>
      </div>
    );
  }

  const handleSaveConfig = async () => {
    if (!brandData.name || !brandData.domain || !brandData.colors) {
      toast.error("Incomplete Parameters", { description: "Business Name, Domain, aur Theme Color zaruri hain." });
      return;
    }
    play("click");
    setIsSaving(true);
    try {
      await updateDeployment({ brandData });
      toast.success(isLive ? "Empire Updated" : "Node Variables Saved");
      play("success");
    } catch (error) {
      toast.error("Transmission Failed. Retrying...");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="relative h-screen w-full bg-[#050505] text-zinc-400 font-sans overflow-hidden flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* 🌐 GLOBAL BACKGROUND */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('/noise.png')] mix-blend-overlay" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.1)_0%,transparent_60%)] pointer-events-none" />

      {/* 📡 HEADER */}
      <header className="relative z-50 flex-none px-6 py-6 border-b border-white/5 bg-[#0A0B0E]/80 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full">
          
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400 transition-all rounded-2xl group shadow-inner">
              <ArrowLeft size={20} className="text-zinc-500 group-hover:text-cyan-400 transition-colors" />
            </Link>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 border border-cyan-500/30 flex items-center justify-center rounded-2xl bg-black shadow-[0_0_15px_rgba(34,211,238,0.15)] text-cyan-400">
                <niche.icon size={28} />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-black text-white tracking-tighter leading-none uppercase italic">{niche.label}</h1>
                  {isLive ? (
                     <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-[9px] font-black font-mono uppercase tracking-widest flex items-center gap-2">
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> LIVE NODE
                     </span>
                  ) : (
                     <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full text-[9px] font-black font-mono uppercase tracking-widest flex items-center gap-2">
                       <AlertTriangle size={10} /> SETUP REQUIRED
                     </span>
                  )}
                </div>
                <div className="text-[10px] font-black font-mono text-zinc-500 uppercase tracking-widest mt-2 flex items-center gap-2">
                  <Crown size={12} className="text-amber-400" /> {niche.category} Architecture
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-[#121212] border border-white/10 p-1.5 rounded-2xl w-full md:w-auto shadow-inner">
            <button
              onClick={() => { play("hover"); setActiveTab("OVERVIEW"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-3 text-[10px] font-black font-mono tracking-widest transition-all uppercase rounded-xl flex items-center justify-center gap-2", 
                activeTab === "OVERVIEW" ? "bg-white/10 text-white shadow-md" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              <Target size={14} /> Node Specs
            </button>
            <button
              onClick={() => { play("hover"); setActiveTab("SETUP"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-3 text-[10px] font-black font-mono tracking-widest transition-all uppercase rounded-xl flex items-center justify-center gap-2", 
                activeTab === "SETUP" ? "bg-cyan-500/10 text-cyan-400 shadow-md border border-cyan-500/20" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              {isAuthorized ? <Terminal size={14} /> : <Lock size={14} />} Config Empire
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
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-in fade-in duration-500">
                
                {/* Left Column: Visuals & Tech Specs */}
                <div className="xl:col-span-8 space-y-8">
                  <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 bg-black group shadow-[0_0_40px_-10px] shadow-cyan-500/20">
                    <img 
                      src={niche.imageSrc} 
                      alt={niche.label}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-transparent" />
                    
                    <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end z-10">
                       <div className="space-y-3">
                          <span className="bg-black/50 backdrop-blur-md text-cyan-400 border border-cyan-400/30 px-4 py-1.5 rounded-full text-[10px] font-black font-mono uppercase tracking-widest shadow-lg">Core Architecture</span>
                          <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none">{niche.label}</h3>
                       </div>
                       <Link href={`/niche/${id}/demo`} className="h-12 px-8 bg-white text-black hover:bg-cyan-400 transition-all rounded-full flex items-center gap-2 font-black uppercase text-[10px] tracking-widest shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105">
                         <Eye size={16} /> Live Preview Dekhein
                       </Link>
                    </div>
                  </div>

                  {/* Business Benefits Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="bg-[#0A0B0E] border border-white/5 p-8 rounded-3xl hover:border-cyan-500/30 transition-all shadow-lg group">
                        <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-5 group-hover:border-cyan-500/50 transition-colors">
                          <Smartphone size={20} className="text-cyan-400" />
                        </div>
                        <h4 className="text-white font-black text-base uppercase tracking-tight mb-2">Superfast Mobile</h4>
                        <p className="text-xs font-medium text-zinc-500 leading-relaxed">Design aesa jo mobile pe makhhan ki tarah chale. Kyunki 80% traffic phone se aayega.</p>
                     </div>
                     <div className="bg-[#0A0B0E] border border-white/5 p-8 rounded-3xl hover:border-cyan-500/30 transition-all shadow-lg group">
                        <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-5 group-hover:border-cyan-500/50 transition-colors">
                          <Zap size={20} className="text-cyan-400" />
                        </div>
                        <h4 className="text-white font-black text-base uppercase tracking-tight mb-2">Zero Lag Setup</h4>
                        <p className="text-xs font-medium text-zinc-500 leading-relaxed">Next.js architecture use hoti hai, pages instant load hote hain without any delay.</p>
                     </div>
                     <div className="bg-[#0A0B0E] border border-white/5 p-8 rounded-3xl hover:border-cyan-500/30 transition-all shadow-lg group">
                        <div className="w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-5 group-hover:border-cyan-500/50 transition-colors">
                          <ShieldCheck size={20} className="text-cyan-400" />
                        </div>
                        <h4 className="text-white font-black text-base uppercase tracking-tight mb-2">100% Secure</h4>
                        <p className="text-xs font-medium text-zinc-500 leading-relaxed">Decentralized premium servers pe hosted. Heavy traffic me bhi site crash nahi hogi.</p>
                     </div>
                  </div>
                </div>

                {/* Right Column: Features & Status */}
                <div className="xl:col-span-4 space-y-6">
                  <div className="bg-[#0A0B0E] border border-white/5 p-8 rounded-[2rem] relative overflow-hidden shadow-lg h-full flex flex-col">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[50px] rounded-full pointer-events-none" />
                    
                    <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3 uppercase tracking-tight">
                       <Database className="text-cyan-500" size={24} /> Module Specs
                    </h2>
                    <p className="text-sm font-medium text-zinc-400 leading-relaxed mb-8">{niche.description}</p>
                    
                    <div className="space-y-4 mb-10">
                       <span className="text-[10px] font-black font-mono text-zinc-500 uppercase tracking-widest">Pre-configured Capabilities:</span>
                       <div className="grid grid-cols-1 gap-3">
                          {niche.features.map((f: string, i: number) => (
                            <div key={i} className="flex items-center gap-4 p-4 bg-black border border-white/5 rounded-2xl">
                               <CheckCircle2 size={18} className="text-cyan-400 shrink-0" />
                               <span className="text-[11px] font-black font-mono text-zinc-300 uppercase tracking-wider">{f}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-white/5">
                       {!isAuthorized ? (
                          <Link href="/dashboard" className="h-14 w-full flex items-center justify-center bg-white text-black hover:bg-zinc-200 font-black text-[10px] tracking-widest uppercase rounded-full transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105">
                            <Lock size={16} className="mr-2" /> Unlock To Configure
                          </Link>
                       ) : (
                          <button onClick={() => setActiveTab("SETUP")} className="h-14 w-full flex items-center justify-center bg-cyan-500 hover:bg-cyan-400 text-black font-black text-[10px] tracking-widest uppercase rounded-full transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-105">
                            Setup Shuru Karein <ArrowUpRight size={16} className="ml-2" />
                          </button>
                       )}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* === TAB 2: SETUP (BUSINESS CONFIGURATION) === */}
            {activeTab === "SETUP" && (
              <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
                
                {!isAuthorized ? (
                  <div className="bg-[#0A0B0E] border border-white/5 p-16 rounded-[3rem] text-center shadow-2xl relative overflow-hidden">
                     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.1)_0%,transparent_60%)] pointer-events-none" />
                     <Lock size={64} className="mx-auto text-red-500/80 mb-6 drop-shadow-lg" />
                     <h2 className="text-4xl font-black text-white mb-4 tracking-tighter uppercase">Access Denied</h2>
                     <p className="text-base font-medium text-zinc-400 mb-10 max-w-md mx-auto leading-relaxed">
                       Pehle apna node unlock karein dashboard se. Sirf active licenses ko configuration access milta hai.
                     </p>
                     <Link href="/dashboard" className="inline-flex h-14 px-12 items-center justify-center bg-white text-black hover:bg-zinc-200 hover:scale-105 font-black text-[10px] tracking-widest uppercase rounded-full transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                       Return To Empire
                     </Link>
                  </div>
                ) : (
                  <div className="bg-[#0A0B0E] border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500" />
                     
                     <div className="flex items-start gap-6 mb-12 pb-8 border-b border-white/5">
                       <div className="w-16 h-16 rounded-2xl border border-cyan-500/30 flex items-center justify-center bg-cyan-500/10 shrink-0 shadow-inner">
                          <Terminal size={28} className="text-cyan-400" />
                       </div>
                       <div>
                         <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Empire Variables</h2>
                         <p className="text-sm font-medium text-zinc-400 mt-2">Apne brand ki basic details enter karein taaki hum architecture compile kar sakein.</p>
                       </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       
                       {/* Brand Name */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-black font-mono text-zinc-400 uppercase tracking-widest">
                            <FileText size={16} className="text-cyan-500"/> Brand Ka Naam <span className="text-red-500">*</span>
                          </label>
                          <Input 
                            value={brandData.name} 
                            onChange={(e) => setBrandData({...brandData, name: e.target.value})} 
                            placeholder="E.g., Sharma Fitness" 
                            className="h-16 bg-[#121212] border-white/10 text-white font-black text-sm rounded-2xl focus:border-cyan-400 transition-all placeholder:text-zinc-600 px-5 shadow-inner" 
                          />
                       </div>

                       {/* Domain Name */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-black font-mono text-zinc-400 uppercase tracking-widest">
                            <Globe size={16} className="text-cyan-500"/> Website Domain <span className="text-red-500">*</span>
                          </label>
                          <Input 
                            value={brandData.domain} 
                            onChange={(e) => setBrandData({...brandData, domain: e.target.value})} 
                            placeholder="E.g., sharmafitness.com" 
                            className="h-16 bg-[#121212] border-white/10 text-white font-mono text-sm rounded-2xl focus:border-cyan-400 transition-all placeholder:text-zinc-600 px-5 shadow-inner" 
                          />
                       </div>

                       {/* About / Mission */}
                       <div className="md:col-span-2 space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-black font-mono text-zinc-400 uppercase tracking-widest">
                            <Target size={16} className="text-cyan-500"/> Business Mission
                          </label>
                          <textarea 
                            value={brandData.mission} 
                            onChange={(e) => setBrandData({...brandData, mission: e.target.value})} 
                            placeholder="Aapki company kya karti hai? 1-2 lines. Yeh text seedha aapki website ke hero section pe jayega." 
                            className="w-full h-36 bg-[#121212] border border-white/10 p-6 text-white font-medium text-sm rounded-2xl transition-all resize-none outline-none focus:border-cyan-400 placeholder:text-zinc-600 shadow-inner" 
                          />
                       </div>
                     </div>

                     {/* Color Selection */}
                     <div className="mt-12 pt-8 border-t border-white/5">
                        <label className="flex items-center gap-2 text-[10px] font-black font-mono text-zinc-400 uppercase tracking-widest mb-6">
                           <Palette size={16} className="text-cyan-500"/> Theme Color <span className="text-red-500">*</span>
                        </label>
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                           {BRAND_PALETTES.map(p => (
                             <button 
                               key={p.id} 
                               onClick={() => setBrandData({...brandData, colors: p.hex})} 
                               className={cn(
                                 "aspect-square rounded-2xl border-2 transition-all relative flex items-center justify-center overflow-hidden", 
                                 brandData.colors === p.hex ? "border-white scale-110 shadow-xl" : "border-white/5 hover:border-white/30"
                               )} 
                               style={{ backgroundColor: p.hex }}
                               title={p.label}
                             >
                               {brandData.colors === p.hex && (
                                 <Check size={20} className={p.hex === "#0f172a" ? "text-white" : "text-black mix-blend-color-burn"} />
                               )}
                             </button>
                           ))}
                        </div>
                     </div>

                     {/* Save Action */}
                     <div className="mt-12 pt-10 border-t border-white/5">
                        <Button 
                          onClick={handleSaveConfig} 
                          disabled={isSaving} 
                          className="w-full h-16 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-widest text-[11px] rounded-2xl transition-all shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:scale-[1.02]"
                        >
                           {isSaving ? <Loader2 className="animate-spin mr-3" size={20}/> : <Save className="mr-3 w-5 h-5" />}
                           {isSaving ? "SYNCING EMPIRE NODE..." : "SAVE & DEPLOY"}
                        </Button>
                        <p className="text-center text-[10px] font-black font-mono text-zinc-600 mt-6 uppercase tracking-widest">
                          Yeh variables submit hone ke baad humara network isko process karega.
                        </p>
                     </div>

                  </div>
                )}
                
                {/* Live Status Card (Appears below form if live) */}
                {isLive && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-[3rem] p-10 text-center relative overflow-hidden mt-8 shadow-[0_0_40px_-15px] shadow-emerald-500/50">
                     <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 blur-[50px] rounded-full" />
                     <CheckCircle2 size={48} className="text-emerald-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                     <h4 className="text-white font-black uppercase tracking-tighter mb-2 text-3xl">Node Is Live</h4>
                     <p className="text-sm text-emerald-400/80 font-medium mb-8">Aapka empire architecture successfully compile aur deploy ho chuka hai.</p>
                     
                     <div className="bg-black border border-white/10 p-5 rounded-2xl mb-8 max-w-md mx-auto shadow-inner">
                        <span className="text-sm font-bold font-mono text-zinc-300 truncate block">{userData?.deployment?.vercelUrl}</span>
                     </div>
                     <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 px-10 bg-emerald-500 hover:bg-emerald-400 text-black items-center justify-center font-black uppercase text-[10px] tracking-widest rounded-full transition-all shadow-lg hover:scale-105">
                       Website Open Karein <ArrowUpRight size={16} className="ml-3" />
                     </a>
                  </div>
                )}

              </div>
            )}

          </div>
        </ScrollArea>
      </div>

      {/* FOOTER TICKER */}
      <div className="w-full bg-[#050505] border-t border-white/5 py-3 overflow-hidden z-[100] relative">
        <div className="flex whitespace-nowrap animate-marquee font-mono">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-10 mx-10">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">
                        FAST DEPLOYMENT
                    </span>
                    <span className="text-cyan-500/50">/</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">
                        SECURE NODES
                    </span>
                    <span className="text-cyan-500/50">/</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">
                        EDGE ARCHITECTURE
                    </span>
                    <span className="text-cyan-500/50">/</span>
                </div>
            ))}
        </div>
      </div>
    </main>
  );
}