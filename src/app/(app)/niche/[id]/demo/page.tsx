"use client";

import React, { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";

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

  const DemoView = useMemo(() => {
    switch (id) {
      // --- BATCH 1: TECH & AGENCY ---
      case "tech": return <SaaSDemo />;
      case "ai_agency": return <AIAgencyDemo />;
      case "unreal_artist": return <AIAgencyDemo />; // Using AI agency style

      // --- BATCH 2: CREATOR ECONOMY ---
      case "ugc": return <UGCDemo />;
      case "vtuber": return <VTuberDemo />;
      case "notion_creator": return <SaaSDemo />; // Bento style

      // --- BATCH 3: AESTHETIC COMMERCE ---
      case "streetwear": return <StreetwearDemo />;
      case "meme_merch": return <StreetwearDemo />; // Hype/Drop style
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
            <HackerText text="INITIALIZING_DEMO_PROTOCOL..." />
          </div>
        );
    }
  }, [id]);

  return (
    <div className="relative">
      {/* 🛠️ GLOBAL DEMO HUD (Remains fixed for all demos) */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[999] w-[90%] max-w-2xl">
        <div className="bg-black/80 backdrop-blur-3xl border border-white/10 p-2 rounded-2xl flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-4 pl-4">
             <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
             <span className="text-[10px] font-mono font-black text-white uppercase tracking-widest">Live Preview Node</span>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={() => router.back()} 
              variant="ghost" 
              className="h-10 text-[9px] font-black uppercase tracking-widest text-neutral-400 hover:text-white"
            >
              <ArrowLeft size={14} className="mr-2" /> Exit
            </Button>
            <Button 
              onClick={() => router.push('/dashboard')} 
              className="h-10 bg-white text-black hover:bg-neutral-200 font-black text-[9px] uppercase tracking-widest rounded-xl"
            >
              Claim Architecture <ArrowRight size={14} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* THE ACTUAL DEMO CONTENT */}
      <div className="animate-in fade-in duration-700">
        {DemoView}
      </div>

    </div>
  );
}