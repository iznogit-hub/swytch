"use client";

import React, { Suspense } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldAlert, Sparkles, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { NICHE_DATA } from "@/lib/niche-data";
import { GrowthEnginesSimulator } from "@/components/demos/GrowthEnginesSimulator";
import { PersonalizeLeadMagnet } from "@/components/demos/PersonalizeLeadMagnet";

// --- DYNAMIC DEMO REGISTRY (24+ Interactively Rendered Demos) ---
const DemoRegistry: Record<string, React.ComponentType<any>> = {
  // ─── 1. TECH & AGENCY ───
  "ai_agency": dynamic(() => import("@/components/demos/ai-agency-demo")),
  "tech_saas": dynamic(() => import("@/components/demos/saas-demo")),
  "tech": dynamic(() => import("@/components/demos/saas-demo")),
  "notion_creator": dynamic(() => import("@/components/demos/notion-creator-demo")),

  // ─── 2. GAMING, ENTERTAINMENT & CREATORS ───
  "esports": dynamic(() => import("@/components/demos/esports-demo")),
  "vtuber": dynamic(() => import("@/components/demos/vtuber-demo")),
  "ugc_creator": dynamic(() => import("@/components/demos/ugc-demo")),
  "ugc": dynamic(() => import("@/components/demos/ugc-demo")),
  "unreal_artist": dynamic(() => import("@/components/demos/unreal-artist-demo")),
  "dance": dynamic(() => import("@/components/demos/dance-demo")),
  "kpop_dance": dynamic(() => import("@/components/demos/dance-demo")),
  "musician": dynamic(() => import("@/components/demos/musician-demo")),

  // ─── 3. E-COMMERCE & SUBCULTURES ───
  "streetwear": dynamic(() => import("@/components/demos/streetwear-demo")),
  "meme_merch": dynamic(() => import("@/components/demos/meme-merch-demo")),
  "mech_keyboard": dynamic(() => import("@/components/demos/keyboard-demo")),
  "y2k_thrift": dynamic(() => import("@/components/demos/y2k-thrift-demo")),
  "sneaker_custom": dynamic(() => import("@/components/demos/sneaker-custom-demo")),
  "sneaker_restore": dynamic(() => import("@/components/demos/sneaker-restore-demo")),
  "tooth_gem": dynamic(() => import("@/components/demos/tooth-gem-demo")),
  "tarot": dynamic(() => import("@/components/demos/tarot-demo")),

  // ─── 4. LOCAL SMBS & HIGH-TICKET ───
  "film_camera": dynamic(() => import("@/components/demos/film-demo")),
  "tattoo": dynamic(() => import("@/components/demos/tattoo-demo")),
  "fitness_gym": dynamic(() => import("@/components/demos/saas-demo")),
  "boba": dynamic(() => import("@/components/demos/boba-demo")),
  "interior_design": dynamic(() => import("@/components/demos/unreal-artist-demo")),
  "travel_agency": dynamic(() => import("@/components/demos/film-demo")),
  "cleaning_pest": dynamic(() => import("@/components/demos/sneaker-restore-demo")),
  "coaching_edtech": dynamic(() => import("@/components/demos/notion-creator-demo")),
  "b2b_manufacturer": dynamic(() => import("@/components/demos/saas-demo")),

  // ─── 5. GROWTH MARKETING PACKAGES ───
  "starter_pack": dynamic(() => import("@/components/demos/starter-social-demo")),
  "growth_pack": dynamic(() => import("@/components/demos/local-seo-demo")),
  "scale_pack": dynamic(() => import("@/components/demos/ultimate-scale-demo")),
  "starter_social": dynamic(() => import("@/components/demos/starter-social-demo")),
  "local_seo": dynamic(() => import("@/components/demos/local-seo-demo")),
  "growth_ads": dynamic(() => import("@/components/demos/growth-ads-demo")),
  "ultimate_scale": dynamic(() => import("@/components/demos/ultimate-scale-demo")),
};

function DemoContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = params?.id as string;

  const brandName = searchParams.get("brand") || searchParams.get("ref") || "";
  const city = searchParams.get("city") || "";

  const nicheInfo = NICHE_DATA[id] || { label: id?.replace(/_/g, " ") || "Custom Business" };
  const DemoComponent = DemoRegistry[id] || DemoRegistry["tech_saas"];

  return (
    <div className="relative min-h-screen bg-[#08090e] text-slate-100 selection:bg-indigo-600 pb-28">
      
      {/* 🛠️ GLOBAL DEMO HUD */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] w-[92%] max-w-3xl">
        <div className="glass-panel border border-white/10 p-2.5 rounded-2xl flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-3 pl-3">
             <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
             <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
               {brandName ? `${brandName} // ${nicheInfo.label}` : `${nicheInfo.label} // Live Interactive Preview`}
             </span>
             {city && (
               <span className="hidden sm:inline-block bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono">
                 {city}
               </span>
             )}
          </div>
          <div className="flex items-center gap-2">
            <Button 
              onClick={() => router.back()} 
              variant="ghost" 
              className="h-9 px-4 text-xs font-bold text-slate-400 hover:text-white rounded-xl"
            >
              <ArrowLeft size={14} className="mr-1.5" /> Back
            </Button>
            <Link 
              href={`/niche/${id}`}
              className="h-9 px-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5"
            >
              <Sparkles size={13} /> Configure Setup
            </Link>
          </div>
        </div>
      </div>

      {/* RENDER DEMO CONTENT */}
      <main className="pt-20">
        <DemoComponent />
      </main>

      {/* 🚀 BOTTOM PERSONALIZATION & WHATSAPP CONVERSION LEAD MAGNET */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-8">
        <PersonalizeLeadMagnet 
          nicheKey={id} 
          nicheLabel={nicheInfo.label} 
          defaultBusinessName={brandName}
          defaultCity={city}
        />
      </section>

      {/* ⚡ FLOATING 5 GROWTH ENGINES SIMULATOR & PUSH NOTIFICATIONS */}
      <GrowthEnginesSimulator 
        nicheKey={id} 
        nicheLabel={nicheInfo.label} 
        defaultBusinessName={brandName}
        defaultCity={city}
      />
    </div>
  );
}

export default function LiveDemoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#08090e] text-white flex items-center justify-center font-mono text-xs">Loading Live Demo...</div>}>
      <DemoContent />
    </Suspense>
  );
}