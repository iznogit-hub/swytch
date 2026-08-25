"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";
import dynamic from "next/dynamic";

// --- DYNAMIC IMPORTS (CODE SPLITTING) ---
// Mapped EXACTLY to the IDs from your Landing Page and Niche Data.
const DemoRegistry: Record<string, React.ComponentType<any>> = {
  // --- CORE ARCHITECTURES ---
  "ai_agency": dynamic(() => import("@/components/demos/ai-agency-demo")),
  "esports": dynamic(() => import("@/components/demos/esports-demo")),
  "meme_merch": dynamic(() => import("@/components/demos/meme-merch-demo")),
  "mech_keyboard": dynamic(() => import("@/components/demos/keyboard-demo")),
  "dance": dynamic(() => import("@/components/demos/dance-demo")),
  "musician": dynamic(() => import("@/components/demos/musician-demo")),
  "film_camera": dynamic(() => import("@/components/demos/film-demo")),
  "tattoo": dynamic(() => import("@/components/demos/tattoo-demo")),
  "boba": dynamic(() => import("@/components/demos/boba-demo")),
  "y2k_thrift": dynamic(() => import("@/components/demos/y2k-thrift-demo")),
  "tech_saas": dynamic(() => import("@/components/demos/saas-demo")),
  
  // --- MARKETING PROTOCOLS (New 3-Tier) ---
  "starter_pack": dynamic(() => import("@/components/demos/starter-social-demo")),
  "growth_pack": dynamic(() => import("@/components/demos/local-seo-demo")),
  "scale_pack": dynamic(() => import("@/components/demos/ultimate-scale-demo")),

  // --- LEGACY MARKETING IDs (Backwards Compat) ---
  "starter_social": dynamic(() => import("@/components/demos/starter-social-demo")),
  "local_seo": dynamic(() => import("@/components/demos/local-seo-demo")),
  "growth_ads": dynamic(() => import("@/components/demos/growth-ads-demo")),
  "ultimate_scale": dynamic(() => import("@/components/demos/ultimate-scale-demo")),
  "retention": dynamic(() => import("@/components/demos/starter-social-demo")),

  // --- NICHE DATA FALLBACKS (If they click a niche without a custom demo yet) ---
  "b2b_manufacturer": dynamic(() => import("@/components/demos/saas-demo")),
  "boutique_fashion": dynamic(() => import("@/components/demos/streetwear-demo")),
  "travel_agency": dynamic(() => import("@/components/demos/saas-demo")),
  "coaching_edtech": dynamic(() => import("@/components/demos/saas-demo")),
  "fitness_gym": dynamic(() => import("@/components/demos/saas-demo")),
  
  // --- CREATOR ECONOMY & OTHERS ---
  "ugc": dynamic(() => import("@/components/demos/ugc-demo")),
  "vtuber": dynamic(() => import("@/components/demos/vtuber-demo")),
  "notion_creator": dynamic(() => import("@/components/demos/notion-creator-demo")),
  "streetwear": dynamic(() => import("@/components/demos/streetwear-demo")),
  "sneaker_custom": dynamic(() => import("@/components/demos/sneaker-custom-demo")),
  "sneaker_restore": dynamic(() => import("@/components/demos/sneaker-restore-demo")),
  "tooth_gem": dynamic(() => import("@/components/demos/tooth-gem-demo")),
  "tarot": dynamic(() => import("@/components/demos/tarot-demo")),
  "unreal_artist": dynamic(() => import("@/components/demos/unreal-artist-demo")),
};

// System Fallback Loading Component
const LoadingFallback = () => (
  <div className="h-screen w-full flex flex-col items-center justify-center bg-black text-cyan-400 font-mono uppercase tracking-[0.4em]">
    <div className="w-16 h-16 border-4 border-t-cyan-500 border-cyan-900 rounded-full animate-spin mb-8" />
    <HackerText text="INITIALIZING_DEMO_PROTOCOL..." />
  </div>
);

// 404 Fallback if the ID doesn't exist in the Registry
const NotFoundFallback = ({ router }: { router: any }) => (
  <div className="h-screen w-full flex flex-col items-center justify-center bg-[#020202] text-zinc-400">
    <ShieldAlert size={64} className="text-red-500 mb-6" />
    <h1 className="text-3xl font-black text-white uppercase tracking-widest mb-4">Node Not Found</h1>
    <p className="text-sm font-mono mb-8 text-center max-w-md">The requested architecture or protocol is currently offline or under construction.</p>
    <Button onClick={() => router.back()} className="bg-white text-black hover:bg-zinc-200 uppercase font-black text-xs tracking-widest rounded-full h-12 px-8">
      Return to Grid
    </Button>
  </div>
);

export default function LiveDemoPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  // Find the exact dynamic component based on the URL parameter
  const DemoComponent = DemoRegistry[id];

  return (
    <div className="relative">
      {/* 🛠️ GLOBAL DEMO HUD (Remains fixed for all demos) */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] w-[90%] max-w-2xl">
        <div className="bg-black/80 backdrop-blur-3xl border border-white/10 p-2 rounded-2xl flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-4 pl-4">
             <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
             <span className="text-[10px] font-mono font-black text-white uppercase tracking-widest">Live Preview Node</span>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={() => router.back()} 
              variant="ghost" 
              className="h-10 text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-white hover:bg-white/10 rounded-xl"
            >
              <ArrowLeft size={14} className="mr-2" /> Exit
            </Button>
            <Button 
              onClick={() => router.push('/auth/login')} 
              className="h-10 bg-white text-black hover:bg-neutral-200 font-black text-[10px] uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              Claim Architecture <ArrowRight size={14} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* THE ACTUAL DEMO CONTENT */}
      <div className="animate-in fade-in duration-700">
        {DemoComponent ? (
          <React.Suspense fallback={<LoadingFallback />}>
             <DemoComponent />
          </React.Suspense>
        ) : (
           <NotFoundFallback router={router} />
        )}
      </div>
    </div>
  );
}