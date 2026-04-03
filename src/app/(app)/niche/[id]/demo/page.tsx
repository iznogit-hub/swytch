"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Monitor, Smartphone, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// --- IMPORT SEPARATE DEMO COMPONENTS ---
import SaaSDemo from "@/components/demos/saas-demo";
import AIAgencyDemo from "@/components/demos/ai-agency-demo";
import UGCDemo from "@/components/demos/ugc-demo";
import VTuberDemo from "@/components/demos/vtuber-demo";
import StreetwearDemo from "@/components/demos/streetwear-demo";
import Y2KThriftDemo from "@/components/demos/y2k-thrift-demo";
import SneakerCustomDemo from "@/components/demos/sneaker-custom-demo";
import SneakerRestoreDemo from "@/components/demos/sneaker-restore-demo";
import TattooDemo from "@/components/demos/tattoo-demo";
import ToothGemDemo from "@/components/demos/tooth-gem-demo";
import TarotDemo from "@/components/demos/tarot-demo";
import BobaDemo from "@/components/demos/boba-demo";
import KeyboardDemo from "@/components/demos/keyboard-demo";
import FilmDemo from "@/components/demos/film-demo";
import MusicianDemo from "@/components/demos/musician-demo";
import EsportsDemo from "@/components/demos/esports-demo";
import DanceDemo from "@/components/demos/dance-demo";

export default function LiveDemoPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  // State to simulate device viewport
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop");
  const [isLoaded, setIsLoaded] = useState(false);

  // Smooth entrance
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const DemoView = useMemo(() => {
    switch (id) {
      // --- BATCH 1: TECH & AGENCY ---
      case "tech": return <SaaSDemo />;
      case "ai_agency": return <AIAgencyDemo />;
      case "unreal_artist": return <AIAgencyDemo />; 

      // --- BATCH 2: CREATOR ECONOMY ---
      case "ugc": return <UGCDemo />;
      case "vtuber": return <VTuberDemo />;
      case "notion_creator": return <SaaSDemo />; 

      // --- BATCH 3: AESTHETIC COMMERCE ---
      case "streetwear": return <StreetwearDemo />;
      case "meme_merch": return <StreetwearDemo />; 
      case "y2k_thrift": return <Y2KThriftDemo />;
      case "sneaker_custom": return <SneakerCustomDemo />;
      case "sneaker_restore": return <SneakerRestoreDemo />;

      // --- BATCH 4: SUBCULTURE & ART ---
      case "tattoo": return <TattooDemo />;
      case "tooth_gem": return <ToothGemDemo />;
      case "tarot": return <TarotDemo />;

      // --- BATCH 5: LOCAL & HARDWARE ---
      case "boba": return <BobaDemo />;
      case "mech_keyboard": return <KeyboardDemo />;
      case "film_camera": return <FilmDemo />;

      // --- BATCH 6: ENTERTAINMENT ---
      case "musician": return <MusicianDemo />;
      case "esports": return <EsportsDemo />;
      case "kpop_dance": return <DanceDemo />;

      // --- SYSTEM FALLBACK ---
      default:
        return (
          <div className="h-screen w-full flex flex-col items-center justify-center bg-black text-cyan-400 font-mono uppercase tracking-[0.4em]">
            <div className="w-16 h-16 border-4 border-t-cyan-500 border-cyan-900 rounded-full animate-spin mb-8" />
            <div className="animate-pulse">INITIALIZING_DEMO_PROTOCOL...</div>
          </div>
        );
    }
  }, [id]);

  if (!isLoaded) {
    return (
       <div className="h-screen w-full bg-black flex items-center justify-center font-mono text-cyan-500 text-[10px] tracking-widest uppercase font-black">
          <div className="flex items-center gap-3"><Zap size={16} className="animate-pulse"/> Establishing Node Connection...</div>
       </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden flex flex-col items-center">
      
      {/* 🛠️ GLOBAL DEMO HUD */}
      <div className="fixed top-6 z-[999] w-[95%] max-w-4xl mx-auto pointer-events-none">
        <div className="bg-[#0A0B0E]/90 backdrop-blur-2xl border border-white/10 p-2 sm:p-3 rounded-2xl sm:rounded-full flex flex-col sm:flex-row items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-auto gap-4 sm:gap-0">
          
          {/* Left: Status & Exit */}
          <div className="flex items-center gap-4 pl-2 sm:pl-4 w-full sm:w-auto justify-between sm:justify-start">
             <Button 
               onClick={() => router.back()} 
               variant="ghost" 
               className="h-10 w-10 sm:w-auto p-0 sm:px-4 text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:text-white hover:bg-white/5 rounded-full"
               title="Exit Preview"
             >
               <ArrowLeft size={16} className="sm:mr-2" /> <span className="hidden sm:inline">Exit</span>
             </Button>
             
             <div className="flex items-center gap-3 bg-black/50 border border-white/5 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                <span className="text-[9px] sm:text-[10px] font-mono font-black text-emerald-400 uppercase tracking-widest">Live Preview Node</span>
             </div>
          </div>

          {/* Center: Device Toggle (Desktop only feature) */}
          <div className="hidden md:flex items-center bg-black/50 border border-white/5 p-1 rounded-full shadow-inner">
             <button 
               onClick={() => setDeviceView("desktop")}
               className={cn("p-2 rounded-full transition-all", deviceView === "desktop" ? "bg-white/10 text-white shadow-md" : "text-zinc-600 hover:text-zinc-400")}
             >
               <Monitor size={16} />
             </button>
             <button 
               onClick={() => setDeviceView("mobile")}
               className={cn("p-2 rounded-full transition-all", deviceView === "mobile" ? "bg-white/10 text-white shadow-md" : "text-zinc-600 hover:text-zinc-400")}
             >
               <Smartphone size={16} />
             </button>
          </div>

          {/* Right: Claim CTA */}
          <div className="flex gap-2 w-full sm:w-auto pr-0 sm:pr-2">
            <Button 
              onClick={() => router.push('/dashboard')} 
              className="w-full sm:w-auto h-10 bg-cyan-500 hover:bg-cyan-400 text-black font-black text-[9px] sm:text-[10px] uppercase tracking-widest rounded-xl sm:rounded-full px-6 shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all hover:scale-105"
            >
              <ShieldCheck size={14} className="mr-2 hidden sm:block" /> Claim Architecture
            </Button>
          </div>
          
        </div>
      </div>

      {/* THE ACTUAL DEMO CONTENT (Wrapped in viewport simulator) */}
      <div className="w-full h-screen pt-24 pb-0 flex justify-center items-end bg-[url('/noise.png')] mix-blend-overlay fixed inset-0 opacity-[0.03] z-0 pointer-events-none" />
      
      <div className={cn(
        "relative z-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 ease-out flex-1 w-full flex justify-center items-start pt-24 sm:pt-32 pb-10 overflow-hidden",
        deviceView === "desktop" ? "px-0 sm:px-6" : "px-0"
      )}>
         
         {/* The Device Frame container */}
         <div className={cn(
           "bg-black overflow-hidden relative shadow-[0_0_80px_rgba(0,0,0,0.8)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
           deviceView === "desktop" 
             ? "w-full max-w-[1400px] h-[calc(100vh-140px)] rounded-none sm:rounded-[2rem] border-0 sm:border border-white/10" 
             : "w-full max-w-[400px] h-[850px] max-h-[calc(100vh-120px)] rounded-[3rem] border-[12px] border-[#121212] shadow-2xl"
         )}>
            
            {/* Fake browser header for desktop view */}
            {deviceView === "desktop" && (
              <div className="hidden sm:flex h-12 bg-[#121212] border-b border-white/5 items-center px-4 gap-2 w-full shrink-0">
                 <div className="flex gap-1.5 mr-4">
                   <div className="w-3 h-3 rounded-full bg-zinc-800" />
                   <div className="w-3 h-3 rounded-full bg-zinc-800" />
                   <div className="w-3 h-3 rounded-full bg-zinc-800" />
                 </div>
                 <div className="flex-1 bg-black/50 border border-white/5 h-7 rounded-md flex items-center justify-center max-w-md mx-auto">
                    <span className="text-[10px] font-mono text-zinc-600 truncate px-4">https://empire.network/preview/{id}</span>
                 </div>
                 <div className="w-14" /> {/* spacer for balance */}
              </div>
            )}

            {/* The Component Render */}
            <div className={cn(
              "w-full bg-black overflow-y-auto custom-scrollbar relative",
              deviceView === "desktop" ? "h-full sm:h-[calc(100%-3rem)]" : "h-full"
            )}>
               {DemoView}
            </div>

         </div>

      </div>

    </div>
  );
}