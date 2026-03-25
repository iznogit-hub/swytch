"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, CheckCircle2, ShieldAlert, 
  Settings, Target, Globe, Lock, Zap, Eye, Save, 
  Loader2, ExternalLink, ArrowUpRight,
  Database, Server, Cpu, Smartphone, Palette, FileText, Check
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
      <div className="h-screen w-full bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-6">
        <ShieldAlert size={80} className="mb-6 text-orange-500 mx-auto animate-pulse" />
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">Template Not Found</h1>
        <p className="text-slate-500 text-sm mb-10 font-medium">The website template you are looking for does not exist or has been removed.</p>
        <Link href="/dashboard" className="h-14 px-8 bg-indigo-600 text-white hover:bg-indigo-700 transition-all font-bold uppercase tracking-wider rounded-xl flex items-center shadow-lg shadow-indigo-600/20">
          <ArrowLeft size={18} className="mr-3" /> Back to Dashboard
        </Link>
      </div>
    );
  }

  const handleSaveConfig = async () => {
    if (!brandData.name || !brandData.domain || !brandData.colors) {
      toast.error("Incomplete Details", { description: "Business Name, Domain, and Theme Color are required to proceed." });
      return;
    }
    play("click");
    setIsSaving(true);
    try {
      await updateDeployment({ brandData });
      toast.success(isLive ? "Website settings updated!" : "Setup details saved securely!");
      play("success");
    } catch (error) {
      toast.error("Failed to save details. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="relative h-screen w-full bg-[#FAFAF9] text-slate-900 font-sans overflow-hidden flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 🌐 GLOBAL BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 blur-[100px] rounded-full mix-blend-multiply" />
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-50/50 blur-[100px] rounded-full mix-blend-multiply" />
      </div>

      {/* 📡 HEADER */}
      <header className="relative z-50 flex-none px-6 py-6 border-b border-slate-200 bg-white/80 backdrop-blur-2xl shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full">
          
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="p-3 bg-slate-50 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all rounded-xl group shadow-sm">
              <ArrowLeft size={20} className="text-slate-500 group-hover:text-indigo-600 transition-colors" />
            </Link>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 border border-slate-200 flex items-center justify-center rounded-2xl bg-white shadow-sm text-indigo-600">
                <niche.icon size={28} />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-black uppercase text-slate-900 tracking-tight leading-none">{niche.label}</h1>
                  {isLive ? (
                     <span className="bg-emerald-100 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> Live
                     </span>
                  ) : (
                     <span className="bg-orange-100 text-orange-700 border border-orange-200 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                       Setup Required
                     </span>
                  )}
                </div>
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mt-1.5">
                  {niche.category}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-slate-100 border border-slate-200 p-1.5 rounded-xl shadow-inner w-full md:w-auto">
            <button
              onClick={() => { play("hover"); setActiveTab("OVERVIEW"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-2.5 text-xs font-bold tracking-wider transition-all uppercase rounded-lg flex items-center justify-center gap-2", 
                activeTab === "OVERVIEW" ? "bg-white text-indigo-700 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-800"
              )}
            >
              <Target size={16} /> Overview
            </button>
            <button
              onClick={() => { play("hover"); setActiveTab("SETUP"); }}
              className={cn(
                "flex-1 md:flex-none px-8 py-2.5 text-xs font-bold tracking-wider transition-all uppercase rounded-lg flex items-center justify-center gap-2", 
                activeTab === "SETUP" ? "bg-white text-indigo-700 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-800"
              )}
            >
              {isAuthorized ? <Settings size={16} /> : <Lock size={16} />} Setup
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
                  <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-slate-200 bg-slate-100 shadow-xl group">
                    {/* Fallback to image if video isn't there or reliable */}
                    <img 
                      src={niche.imageSrc} 
                      alt={niche.label}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-10">
                       <div className="space-y-2">
                          <span className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest">Premium Template</span>
                          <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-none">{niche.label}</h3>
                       </div>
                       <Link href={`/niche/${id}/demo`} className="h-12 px-6 bg-white text-slate-900 hover:bg-slate-50 transition-all rounded-xl flex items-center gap-2 font-bold uppercase text-xs tracking-wider shadow-lg">
                         <Eye size={18} /> View Demo
                       </Link>
                    </div>
                  </div>

                  {/* Business Benefits Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="bg-white border border-slate-200 p-6 rounded-3xl hover:border-indigo-300 transition-all shadow-sm hover:shadow-md">
                        <Smartphone size={24} className="text-indigo-600 mb-4" />
                        <h4 className="text-slate-900 font-extrabold uppercase tracking-wide text-sm mb-2">Mobile Optimized</h4>
                        <p className="text-xs font-medium text-slate-600 leading-relaxed">Built perfectly for phone screens where 80% of your Indian customers will view it.</p>
                     </div>
                     <div className="bg-white border border-slate-200 p-6 rounded-3xl hover:border-indigo-300 transition-all shadow-sm hover:shadow-md">
                        <Zap size={24} className="text-orange-500 mb-4" />
                        <h4 className="text-slate-900 font-extrabold uppercase tracking-wide text-sm mb-2">Lightning Fast</h4>
                        <p className="text-xs font-medium text-slate-600 leading-relaxed">Uses modern Next.js technology so your website loads instantly, reducing bounce rates.</p>
                     </div>
                     <div className="bg-white border border-slate-200 p-6 rounded-3xl hover:border-indigo-300 transition-all shadow-sm hover:shadow-md">
                        <CheckCircle2 size={24} className="text-emerald-500 mb-4" />
                        <h4 className="text-slate-900 font-extrabold uppercase tracking-wide text-sm mb-2">Secure & Reliable</h4>
                        <p className="text-xs font-medium text-slate-600 leading-relaxed">Hosted on premium global servers ensuring your site stays online during high traffic.</p>
                     </div>
                  </div>
                </div>

                {/* Right Column: Features & Status */}
                <div className="xl:col-span-4 space-y-6">
                  <div className="bg-white border border-slate-200 p-8 rounded-[2rem] shadow-sm relative overflow-hidden">
                    
                    <h2 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
                       <Database className="text-indigo-600" size={24} /> Included Features
                    </h2>
                    <p className="text-sm font-medium text-slate-600 leading-relaxed mb-8">{niche.description}</p>
                    
                    <div className="space-y-4">
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Built-in Modules:</span>
                       <div className="grid grid-cols-1 gap-3">
                          {niche.features.map((f: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl">
                               <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                               <span className="text-xs font-bold text-slate-700">{f}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col gap-4">
                       {!isAuthorized ? (
                          <Link href="/dashboard" className="h-14 w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md">
                            Buy to Unlock Setup
                          </Link>
                       ) : (
                          <button onClick={() => setActiveTab("SETUP")} className="h-14 w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md">
                            Continue to Setup <ArrowUpRight size={18} className="ml-2" />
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
                  <div className="bg-white border border-slate-200 p-16 rounded-[3rem] text-center shadow-xl shadow-slate-200/50">
                     <Lock size={64} className="mx-auto text-slate-300 mb-6" />
                     <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Access Locked</h2>
                     <p className="text-sm font-medium text-slate-500 mb-10 max-w-md mx-auto leading-relaxed">
                       You need to purchase this template or select a marketing plan to access the configuration setup.
                     </p>
                     <Link href="/dashboard" className="inline-flex h-14 px-10 items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-indigo-600/20">
                       Go to Dashboard
                     </Link>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-[2rem] p-8 md:p-12 shadow-xl shadow-slate-200/40 relative overflow-hidden">
                     
                     <div className="flex items-start gap-5 mb-10 pb-8 border-b border-slate-100">
                       <div className="w-16 h-16 rounded-2xl border border-indigo-100 flex items-center justify-center bg-indigo-50 shrink-0">
                          <Settings size={32} className="text-indigo-600" />
                       </div>
                       <div>
                         <h2 className="text-2xl font-black text-slate-900 tracking-tight">Website Setup & Details</h2>
                         <p className="text-sm font-medium text-slate-500 mt-1">Provide your business details below so our team can prepare your website.</p>
                       </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       
                       {/* Brand Name */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                            <FileText size={16} className="text-slate-400"/> Business Name <span className="text-red-500">*</span>
                          </label>
                          <Input 
                            value={brandData.name} 
                            onChange={(e) => setBrandData({...brandData, name: e.target.value})} 
                            placeholder="E.g., Sharma Fitness Studio" 
                            className="h-14 bg-slate-50 border-slate-200 text-slate-900 font-bold rounded-xl focus:border-indigo-500 focus:bg-white transition-all" 
                          />
                       </div>

                       {/* Domain Name */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                            <Globe size={16} className="text-slate-400"/> Custom Domain <span className="text-red-500">*</span>
                          </label>
                          <Input 
                            value={brandData.domain} 
                            onChange={(e) => setBrandData({...brandData, domain: e.target.value})} 
                            placeholder="E.g., sharmafitness.com" 
                            className="h-14 bg-slate-50 border-slate-200 text-slate-900 font-bold rounded-xl focus:border-indigo-500 focus:bg-white transition-all" 
                          />
                       </div>

                       {/* About / Mission */}
                       <div className="md:col-span-2 space-y-3">
                          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                            <FileText size={16} className="text-slate-400"/> Short Description / Tagline
                          </label>
                          <textarea 
                            value={brandData.mission} 
                            onChange={(e) => setBrandData({...brandData, mission: e.target.value})} 
                            placeholder="Write 1-2 lines about what your business does. This will be shown on the home page." 
                            className="w-full h-32 bg-slate-50 border border-slate-200 p-5 text-slate-900 font-medium text-sm rounded-xl transition-all resize-none outline-none focus:border-indigo-500 focus:bg-white placeholder:text-slate-400" 
                          />
                       </div>
                     </div>

                     {/* Color Selection */}
                     <div className="mt-12 pt-8 border-t border-slate-100">
                        <label className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-6">
                           <Palette size={16} className="text-slate-400"/> Choose Brand Theme Color <span className="text-red-500">*</span>
                        </label>
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                           {BRAND_PALETTES.map(p => (
                             <button 
                               key={p.id} 
                               onClick={() => setBrandData({...brandData, colors: p.hex})} 
                               className={cn(
                                 "aspect-square rounded-full border-4 transition-all relative flex items-center justify-center overflow-hidden", 
                                 brandData.colors === p.hex ? "border-indigo-600 scale-110 shadow-md" : "border-transparent hover:scale-105"
                               )} 
                               style={{ backgroundColor: p.hex }}
                               title={p.label}
                             >
                               {brandData.colors === p.hex && (
                                 <Check size={20} className={p.hex === "#ffffff" ? "text-slate-900" : "text-white"} />
                               )}
                             </button>
                           ))}
                        </div>
                     </div>

                     {/* Save Action */}
                     <div className="mt-12 pt-8 border-t border-slate-100">
                        <Button 
                          onClick={handleSaveConfig} 
                          disabled={isSaving} 
                          className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/20"
                        >
                           {isSaving ? <Loader2 className="animate-spin mr-3" /> : <Save className="mr-3" />}
                           {isSaving ? "Saving Details..." : "Save Configuration"}
                        </Button>
                        <p className="text-center text-xs font-medium text-slate-500 mt-4">
                          Our team will review these details and begin building your website.
                        </p>
                     </div>

                  </div>
                )}
                
                {/* Live Status Card (Appears below form if live) */}
                {isLive && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-[2rem] p-8 text-center shadow-sm relative overflow-hidden mt-8">
                     <CheckCircle2 size={40} className="text-emerald-500 mx-auto mb-4" />
                     <h4 className="text-slate-900 font-extrabold uppercase tracking-widest mb-2 text-lg">Website is Live</h4>
                     <p className="text-sm text-emerald-800 font-medium mb-6">Your website has been successfully deployed and is accessible to the world.</p>
                     
                     <div className="bg-white border border-emerald-100 p-4 rounded-xl mb-6 max-w-md mx-auto shadow-sm">
                        <span className="text-sm font-bold text-slate-700 truncate block">{userData?.deployment?.vercelUrl}</span>
                     </div>
                     <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 px-8 bg-emerald-600 hover:bg-emerald-700 text-white items-center justify-center font-bold uppercase text-xs tracking-wider rounded-xl transition-all shadow-md">
                        Visit Website <ArrowUpRight size={16} className="ml-2" />
                     </a>
                  </div>
                )}

              </div>
            )}

          </div>
        </ScrollArea>
      </div>

      {/* FOOTER TICKER */}
      <div className="w-full bg-white border-t border-slate-200 py-3 overflow-hidden z-[100] relative shadow-sm">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-indigo-700">
                        FAST DEPLOYMENT
                    </span>
                    <Zap size={16} className="text-orange-500" />
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                        SECURE HOSTING
                    </span>
                    <Lock size={16} className="text-emerald-500" />
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-900">
                        MOBILE OPTIMIZED
                    </span>
                    <Smartphone size={16} className="text-indigo-500" />
                </div>
            ))}
        </div>
      </div>
    </main>
  );
}