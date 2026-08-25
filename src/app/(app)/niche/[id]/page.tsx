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
  AlertTriangle, Phone, Sparkles
} from "lucide-react";

import { NICHE_DATA } from "@/lib/niche-data"; 
import { useAuth } from "@/lib/context/auth-context";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const SUPPORT_PHONE = "+919638812047";

const BRAND_PALETTES = [
  { id: "electric_indigo", label: "Electric Indigo", hex: "#6366f1" },
  { id: "cyber_emerald", label: "Cyber Emerald", hex: "#10b981" },
  { id: "hyper_cyan", label: "Hyper Cyan", hex: "#06b6d4" },
  { id: "solar_amber", label: "Solar Amber", hex: "#f59e0b" },
  { id: "sunset_rose", label: "Sunset Rose", hex: "#f43f5e" },
  { id: "royal_violet", label: "Royal Violet", hex: "#8b5cf6" },
  { id: "obsidian_dark", label: "Deep Obsidian", hex: "#0e121b" },
];

export default function TemplateSetupPage() {
  const params = useParams();
  const router = useRouter();
  const { play } = useSfx();
  const { userData, updateDeployment } = useAuth();
  
  const id = params?.id as string;
  const niche = useMemo(() => id ? NICHE_DATA[id] : undefined, [id]);

  const [activeTab, setActiveTab] = useState<"OVERVIEW" | "SETUP">("OVERVIEW");
  const [brandData, setBrandData] = useState({ 
    name: "", 
    mission: "", 
    colors: "#6366f1", 
    domain: "" 
  });
  const [isSaving, setIsSaving] = useState(false);

  // Authorization & States
  const isAuthorized = true; // Allow seamless configuration in portal
  const isLive = userData?.websiteStatus === "live" && !!userData?.deployment?.vercelUrl;
  const hasSubmittedConfig = !!userData?.deployment?.brandData?.name;

  useEffect(() => {
    if (userData?.deployment?.brandData) {
      setBrandData({
        name: userData.deployment.brandData.name || "",
        mission: userData.deployment.brandData.mission || "",
        colors: userData.deployment.brandData.colors || "#6366f1",
        domain: userData.deployment.brandData.domain || "",
      });
    }
  }, [userData]);

  if (!niche) {
    return (
      <div className="h-screen w-full bg-[#08090e] text-slate-400 flex flex-col items-center justify-center p-6 selection:bg-indigo-600">
        <ShieldAlert size={80} className="mb-6 text-rose-500/60 mx-auto animate-pulse" />
        <h1 className="text-4xl font-extrabold text-white mb-2 font-display uppercase tracking-tight">Architecture Not Found</h1>
        <p className="text-slate-500 text-xs mb-8 font-mono">Error 404: The requested framework node does not exist.</p>
        <Link href="/dashboard" className="h-12 px-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center shadow-lg">
          <ArrowLeft size={16} className="mr-2" /> Return To Empire Hub
        </Link>
      </div>
    );
  }

  const handleSaveConfig = async () => {
    if (!brandData.name.trim() || !brandData.domain.trim()) {
      toast.error("Incomplete Parameters", { description: "Please provide a Business Name and Domain Name." });
      return;
    }
    play("click");
    setIsSaving(true);
    try {
      await updateDeployment({ 
        brandData,
        status: "building",
        adminFeedback: `> [AMBER]: Brand parameters received: "${brandData.name}" (${brandData.domain}).\n> [AMBER]: Primary Palette locked to [ ${brandData.colors} ].\n> [AMBER]: Compiling Next.js 16 production build. Estimated live time: ~24 hours.`
      });
      toast.success("PARAMETERS TRANSMITTED!", { 
        description: "Your brand configuration is now queued for deployment." 
      });
      play("success");
    } catch (error) {
      toast.error("Transmission Failed. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="relative h-screen w-full bg-[#08090e] text-slate-100 font-sans overflow-hidden flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* 🌐 GLOBAL BACKGROUND */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-indigo-600/10 blur-[140px] pointer-events-none" />

      {/* ─── STICKY CALL INTENT ─── */}
      <a 
        href={`tel:${SUPPORT_PHONE}`} 
        className="fixed bottom-6 right-6 z-[100] bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all group border border-indigo-400/30"
        title="Call Support for Setup"
      >
        <Phone size={22} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-full mr-3 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Setup Assistance
        </span>
      </a>

      {/* 📡 HEADER */}
      <header className="relative z-50 flex-none px-6 py-5 border-b border-white/[0.08] glass-panel">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full">
          
          <div className="flex items-center gap-5">
            <Link href="/dashboard" className="w-11 h-11 flex items-center justify-center glass-card hover:bg-white/[0.08] transition-all rounded-xl border border-white/10 shrink-0">
              <ArrowLeft size={18} className="text-slate-400 hover:text-white" />
            </Link>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 border border-indigo-500/30 flex items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 shadow-md">
                <niche.icon size={24} />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight leading-none">{niche.label}</h1>
                  {isLive ? (
                     <span className="hidden sm:flex bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider items-center gap-1.5">
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> LIVE NODE
                     </span>
                  ) : (
                     <span className="hidden sm:flex bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider items-center gap-1.5">
                       <Sparkles size={12} /> READY FOR CONFIG
                     </span>
                  )}
                </div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-1 flex items-center gap-2">
                  <Crown size={12} className="text-amber-400 shrink-0" /> {niche.category} Architecture
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center glass-card p-1 rounded-2xl w-full md:w-auto border border-white/10">
            <button
              onClick={() => { play("hover"); setActiveTab("OVERVIEW"); }}
              className={cn(
                "flex-1 md:flex-none px-6 py-2.5 text-xs font-bold font-display tracking-wider transition-all rounded-xl flex items-center justify-center gap-2 cursor-pointer", 
                activeTab === "OVERVIEW" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white"
              )}
            >
              <Target size={14} /> Architecture Specs
            </button>
            <button
              onClick={() => { play("hover"); setActiveTab("SETUP"); }}
              className={cn(
                "flex-1 md:flex-none px-6 py-2.5 text-xs font-bold font-display tracking-wider transition-all rounded-xl flex items-center justify-center gap-2 cursor-pointer", 
                activeTab === "SETUP" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white"
              )}
            >
              <Terminal size={14} /> Configure Brand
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
                  <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-slate-950 group shadow-2xl">
                    <img 
                      src={niche.imageSrc || `/images/sectors/${id}.png`} 
                      alt={niche.label}
                      className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090e] via-black/40 to-transparent" />
                    
                    <div className="absolute bottom-6 sm:bottom-10 left-6 right-6 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 z-10">
                       <div className="space-y-2">
                          <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-widest backdrop-blur-md inline-block">Production Ready</span>
                          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display leading-none">{niche.label}</h3>
                       </div>
                       <Link href={`/niche/${id}/demo`} className="h-12 w-full sm:w-auto px-8 bg-white text-slate-900 hover:bg-slate-100 transition-all rounded-xl flex items-center justify-center gap-2 font-bold text-xs shadow-xl hover:scale-105">
                         <Eye size={16} /> Live Demo
                       </Link>
                    </div>
                  </div>

                  {/* Business Benefits Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                     <div className="glass-card p-6 rounded-3xl border border-white/[0.08]">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4 text-indigo-400">
                          <Smartphone size={22} />
                        </div>
                        <h4 className="text-white font-bold text-base font-display mb-1">Mobile Optimized</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">Engineered for smooth interaction on iOS & Android where 85%+ Indian traffic originates.</p>
                     </div>
                     <div className="glass-card p-6 rounded-3xl border border-white/[0.08]">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                          <Zap size={22} />
                        </div>
                        <h4 className="text-white font-bold text-base font-display mb-1">Instant Server Load</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">Built with Next.js 16 server-side rendering for zero latency and top Google PageSpeed score.</p>
                     </div>
                     <div className="glass-card p-6 rounded-3xl border border-white/[0.08]">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 text-purple-400">
                          <ShieldCheck size={22} />
                        </div>
                        <h4 className="text-white font-bold text-base font-display mb-1">Direct Payments</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">Direct UPI payment gateway integration. Zero intermediary deductions or hidden merchant cuts.</p>
                     </div>
                  </div>
                </div>

                {/* Right Column: Features & CTA */}
                <div className="xl:col-span-4 space-y-6">
                  <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl h-full flex flex-col border border-white/[0.08]">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2.5 font-display">
                       <Database className="text-indigo-400" size={24} /> Module Features
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">{niche.description}</p>
                    
                    <div className="space-y-3 mb-8">
                       <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Standard Included Modules:</span>
                       <div className="grid grid-cols-1 gap-2.5">
                          {niche.features?.map((f: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-3.5 bg-[#050609] border border-white/[0.06] rounded-2xl">
                               <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                               <span className="text-xs font-semibold text-slate-300 font-display">{f}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-white/[0.08]">
                      <Button 
                        onClick={() => { play("click"); setActiveTab("SETUP"); }}
                        className="w-full h-13 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xl shadow-indigo-500/25 cursor-pointer"
                      >
                        <Settings size={16} className="mr-2" /> Configure Brand Details
                      </Button>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* === TAB 2: CONFIGURATION & LIVE SIMULATOR === */}
            {activeTab === "SETUP" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
                
                {/* Form Controls */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/[0.08] shadow-2xl space-y-6">
                    <div className="border-b border-white/[0.08] pb-4">
                      <h2 className="text-2xl font-extrabold text-white font-display flex items-center gap-2.5">
                        <Palette size={24} className="text-indigo-400" /> Brand Parameters
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">These details will be used by our development team to customize your website deployment.</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-2">
                          Business / Brand Name *
                        </label>
                        <Input 
                          value={brandData.name}
                          onChange={(e) => setBrandData({...brandData, name: e.target.value})}
                          placeholder="E.g., Sharma Fitness Club" 
                          className="h-12 bg-[#050609] border-white/10 text-white font-semibold text-xs rounded-xl focus:border-indigo-500 transition-colors px-4 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-2">
                          Preferred Custom Domain *
                        </label>
                        <Input 
                          value={brandData.domain}
                          onChange={(e) => setBrandData({...brandData, domain: e.target.value})}
                          placeholder="E.g., sharmafitness.com" 
                          className="h-12 bg-[#050609] border-white/10 text-white font-semibold text-xs rounded-xl focus:border-indigo-500 transition-colors px-4 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-2">
                          Brand Tagline or Headline
                        </label>
                        <textarea 
                          value={brandData.mission}
                          onChange={(e) => setBrandData({...brandData, mission: e.target.value})}
                          placeholder="E.g., Delhi's premier strength training gym with direct personal coaching." 
                          className="w-full h-28 bg-[#050609] border border-white/10 p-4 text-white font-medium text-xs rounded-xl transition-all resize-none outline-none focus:border-indigo-500 placeholder:text-slate-600 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider font-mono mb-2">
                          Brand Accent Palette
                        </label>
                        <div className="flex flex-wrap gap-3">
                          {BRAND_PALETTES.map((pal) => (
                            <button
                              key={pal.id}
                              type="button"
                              onClick={() => { play("hover"); setBrandData({...brandData, colors: pal.hex}); }}
                              className={cn(
                                "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                                brandData.colors === pal.hex ? "bg-white/[0.08] border-white text-white shadow-md" : "bg-white/[0.02] border-white/[0.08] text-slate-400 hover:text-white"
                              )}
                            >
                              <div className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ backgroundColor: pal.hex }} />
                              <span>{pal.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-3">
                      <Button 
                        onClick={handleSaveConfig}
                        disabled={isSaving}
                        className="w-full h-13 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSaving ? <Loader2 className="animate-spin" size={16} /> : <><Save size={16} /> Save & Transmit to Developers</>}
                      </Button>
                      <Link href="/dashboard" className="text-center text-xs text-slate-400 hover:text-white py-1">
                        Return to Empire Hub
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Real-time Dynamic Live Simulator */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/[0.08] shadow-2xl flex flex-col h-full">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-bold text-white font-display uppercase tracking-wider">Live Mockup Preview</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">Updates in Real-Time</span>
                    </div>

                    {/* Browser Mockup Window */}
                    <div className="bg-[#050609] rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex-1 flex flex-col">
                      {/* Browser Titlebar */}
                      <div className="bg-[#0e121b] px-4 py-3 border-b border-white/[0.08] flex items-center gap-3">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <div className="bg-[#050609] px-4 py-1 rounded-lg text-[10px] font-mono text-slate-400 border border-white/[0.06] flex-1 text-center truncate">
                          https://{brandData.domain || "yourdomain.com"}
                        </div>
                      </div>

                      {/* Mockup Body */}
                      <div className="p-6 md:p-8 flex-1 flex flex-col justify-center space-y-6 relative overflow-hidden">
                        <div 
                          className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[80px] opacity-30 pointer-events-none transition-all duration-500" 
                          style={{ backgroundColor: brandData.colors }} 
                        />
                        
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold w-fit border border-white/10 bg-white/[0.04] text-slate-300">
                          <Sparkles size={12} style={{ color: brandData.colors }} />
                          <span>Official Portal</span>
                        </div>

                        <div className="space-y-3">
                          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight leading-tight">
                            {brandData.name || niche.label}
                          </h2>
                          <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm">
                            {brandData.mission || "High-speed custom website engineered for fast conversion, local SEO, and zero commission UPI transactions."}
                          </p>
                        </div>

                        <div className="pt-2 flex flex-wrap gap-3">
                          <div 
                            className="h-10 px-6 rounded-xl text-white font-bold text-xs flex items-center justify-center shadow-lg transition-all duration-300"
                            style={{ backgroundColor: brandData.colors }}
                          >
                            Explore Catalog
                          </div>
                          <div className="h-10 px-6 rounded-xl bg-white/[0.06] border border-white/10 text-slate-300 font-semibold text-xs flex items-center justify-center">
                            WhatsApp Direct
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        </ScrollArea>
      </div>
    </main>
  );
}