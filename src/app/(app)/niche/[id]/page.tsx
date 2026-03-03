"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { 
  ArrowLeft, CheckCircle2, Cpu, Globe, Rocket, 
  ShieldCheck, Zap, Activity, Info, BarChart3,
  Layers, MousePointer2, Sparkles, Terminal,
  Megaphone,
  Target
} from "lucide-react";
import { NICHE_DATA } from "@/lib/niche-data";
import { useAuth } from "@/lib/context/auth-context";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/ui/transition-link";
import { HackerText } from "@/components/ui/hacker-text";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function SectorSpecificationPage() {
  const params = useParams();
  const { play } = useSfx();
  const { userData } = useAuth();
  
  const id = params.id as string;
  const sector = NICHE_DATA[id] || NICHE_DATA["tech"];
  const SectorIcon = sector.icon;

  const [activeTab, setActiveTab] = useState<"BLUEPRINT" | "MARKETING" | "PREVIEW">("BLUEPRINT");

  return (
    <main className="relative h-screen w-full bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* 🌌 SECTOR ATMOSPHERE */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image 
          src={sector.imageSrc || "/images/sectors/tech.jpg"} 
          alt="" fill 
          className="object-cover opacity-10 grayscale contrast-125" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
        <div className={cn("absolute top-0 right-0 w-[600px] h-[600px] blur-[180px] rounded-full opacity-20", sector.glowColor)} />
      </div>

      {/* 📡 HUD HEADER */}
      <header className="flex-none px-8 py-6 border-b border-white/5 bg-black/60 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6 w-full md:w-auto">
            <TransitionLink href="/niche" className="p-3 bg-white/5 border border-white/10 hover:border-cyan-500 transition-all rounded-none">
              <ArrowLeft size={20} className="text-neutral-400" />
            </TransitionLink>
            <div className="flex items-center gap-4">
              <div className={cn("w-14 h-14 border flex items-center justify-center bg-black/50 shadow-lg", sector.borderColor)}>
                <SectorIcon size={28} className={sector.textColor} />
              </div>
              <div>
                <HackerText text={sector.label.toUpperCase()} className="text-2xl md:text-3xl font-black tracking-tighter" />
                <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-[0.4em] mt-1">Sector_Specification_Active</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-neutral-900 border border-white/5 p-1">
            {["BLUEPRINT", "MARKETING", "PREVIEW"].map((tab) => (
              <button
                key={tab}
                onClick={() => { play("hover"); setActiveTab(tab as any); }}
                className={cn(
                  "px-6 py-2 text-[10px] font-black tracking-widest transition-all",
                  activeTab === tab ? "bg-cyan-600 text-black" : "text-neutral-500 hover:text-white"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 🚀 MAIN SPECIFICATION CONTENT */}
      <div className="flex-1 overflow-hidden relative z-10">
        <ScrollArea className="h-full">
          <div className="max-w-7xl mx-auto p-8 pb-32">
            
            {activeTab === "BLUEPRINT" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* 🛠️ LEFT: WHAT YOU GET */}
                <div className="lg:col-span-7 space-y-10">
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1 h-6 bg-cyan-500" />
                      <h2 className="text-xl font-bold uppercase tracking-widest">Industry Blueprint</h2>
                    </div>
                    <p className="text-neutral-400 font-mono text-sm leading-relaxed mb-8">
                      {sector.description || `High-performance infrastructure optimized specifically for the ${sector.label} market. We prioritize low-latency interactions and conversion-focused UI.`}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {sector.features?.map((f: string, i: number) => (
                        <div key={i} className="flex items-start gap-4 p-5 bg-neutral-950 border border-white/5 hover:border-cyan-500/30 transition-all group">
                          <CheckCircle2 size={18} className="text-cyan-500 mt-0.5 shrink-0" />
                          <div>
                            <div className="text-sm font-bold text-white uppercase mb-1">{f}</div>
                            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-tighter">Verified Standard</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1 h-6 bg-purple-500" />
                      <h2 className="text-xl font-bold uppercase tracking-widest text-white">Custom Dev Stack</h2>
                    </div>
                    <div className="bg-black border border-white/5 p-8 rounded-none relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none"><Terminal size={80} /></div>
                       <ul className="space-y-4 font-mono text-xs text-neutral-400">
                          <li className="flex gap-4"><span className="text-cyan-600">01_</span> <span>Responsive Next.js 15 Framework (App Router)</span></li>
                          <li className="flex gap-4"><span className="text-cyan-600">02_</span> <span>Framermotion Interaction Engine</span></li>
                          <li className="flex gap-4"><span className="text-cyan-600">03_</span> <span>Tailwind Utility Architecture</span></li>
                          <li className="flex gap-4"><span className="text-cyan-600">04_</span> <span>SEO Payload Optimization (LCP &lt; 1s)</span></li>
                       </ul>
                    </div>
                  </section>
                </div>

                {/* 📊 RIGHT: TACTICAL STATS */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-neutral-900/50 border border-white/10 p-8 relative">
                    <h3 className="font-bold uppercase tracking-widest text-xs text-cyan-500 mb-8 border-b border-white/5 pb-4">Performance Metrics</h3>
                    <div className="space-y-8">
                       {[
                         { label: "Market Resonance", val: 94, color: "bg-cyan-500" },
                         { label: "Mobile Optimization", val: 99, color: "bg-green-500" },
                         { label: "Conversion Weight", val: 88, color: "bg-purple-500" },
                       ].map((stat, i) => (
                         <div key={i}>
                            <div className="flex justify-between text-[10px] font-mono uppercase mb-2">
                               <span>{stat.label}</span>
                               <span className="text-white">{stat.val}%</span>
                            </div>
                            <div className="h-1 bg-black w-full overflow-hidden">
                               <div className={cn("h-full transition-all duration-1000", stat.color)} style={{ width: `${stat.val}%` }} />
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>

                  <div className="bg-cyan-600 p-8 text-black text-center">
                    <Sparkles className="mx-auto mb-4" size={32} />
                    <h4 className="text-xl font-black uppercase mb-2 leading-none">Initialize Build</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-6 opacity-80">Zero Upfront Cost for Core App</p>
                    <TransitionLink href="/dashboard">
                      <Button className="w-full bg-black text-white hover:bg-neutral-800 rounded-none h-14 font-black tracking-[0.2em] uppercase">
                        Claim Blueprint
                      </Button>
                    </TransitionLink>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "MARKETING" && (
              <div className="max-w-4xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
                <div className="text-center mb-12">
                   <h2 className="text-3xl font-black uppercase mb-4">Amplification Payload</h2>
                   <p className="text-neutral-400 font-mono text-sm max-w-xl mx-auto uppercase">Every industry requires a different distribution logic. Here is how we scale {sector.label}.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sector.marketingHooks?.map((hook: any, i: number) => (
                    <div key={i} className="p-8 bg-neutral-950 border border-white/5 flex flex-col gap-4">
                       <div className="w-10 h-10 bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                          {i === 0 ? <Megaphone size={20} /> : <Target size={20} />}
                       </div>
                       <h3 className="text-lg font-bold uppercase text-white">{hook.title}</h3>
                       <p className="text-xs text-neutral-500 font-mono leading-relaxed">{hook.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "PREVIEW" && (
              <div className="max-w-5xl mx-auto text-center py-20 animate-in fade-in duration-700">
                <div className="w-24 h-24 bg-neutral-900 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse text-cyan-500">
                   <MousePointer2 size={40} />
                </div>
                <h2 className="text-3xl font-black uppercase mb-4 tracking-tighter">UI Component Preview</h2>
                <p className="text-neutral-500 font-mono text-sm mb-12 uppercase tracking-widest">Generating industry-specific interface nodes...</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-40 grayscale">
                   {[1,2,3].map(i => (
                     <div key={i} className="aspect-video bg-neutral-900 border border-dashed border-white/20 flex items-center justify-center font-mono text-[10px]">
                        RENDER_PENDING
                     </div>
                   ))}
                </div>
              </div>
            )}

          </div>
        </ScrollArea>
      </div>

      {/* 📋 STATUS BAR */}
      <footer className="flex-none px-8 py-3 bg-black border-t border-white/5 flex justify-between items-center z-50">
        <div className="flex gap-6 items-center">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">System Ready</span>
           </div>
           <div className="text-[10px] font-mono text-neutral-600 uppercase hidden sm:block">Ref: {id.toUpperCase()}_BLUEPRINT_V1</div>
        </div>
        <div className="text-[10px] font-mono text-cyan-700 uppercase tracking-widest">
           © 2026 Loyalties // Infrastructure
        </div>
      </footer>
    </main>
  );
}