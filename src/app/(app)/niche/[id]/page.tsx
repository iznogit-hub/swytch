"use client";

import React, { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { 
  ArrowLeft, CheckCircle2, ShieldAlert, 
  Terminal, Target, Clock, Coins, Activity
} from "lucide-react";

// === IMPORTS ===
import { CAMPAIGN_PACKAGES, MarketingPackage, Task } from "@/lib/niche-data"; 
import { useAuth } from "@/lib/context/auth-context";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/ui/transition-link";
import { HackerText } from "@/components/ui/hacker-text";
import { ScrollArea } from "@/components/ui/scroll-area";
import VideoStage from "@/components/canvas/video-stage";

export default function ProtocolSpecificationPage() {
  const params = useParams();
  const { play } = useSfx();
  
  // 🛡️ SAFE ID EXTRACTION
  const id = params?.id as string;
  
  // 🛡️ DATA VALIDATION HOOK
  const protocol = useMemo(() => {
    if (!id) return undefined;
    return CAMPAIGN_PACKAGES[id];
  }, [id]);

  const [activeTab, setActiveTab] = useState<"BRIEFING" | "EXECUTION_STEPS">("BRIEFING");

  // 🔴 FAIL-SAFE: If protocol is missing, render error UI instead of crashing
  if (!protocol) {
    return (
      <div className="h-screen w-full bg-black text-white flex flex-col items-center justify-center font-mono p-6">
        <div className="absolute inset-0 z-0 opacity-10">
            <VideoStage src="/videos/naina.mp4" overlayOpacity={0.5} />
        </div>
        <div className="relative z-10 text-center">
            <ShieldAlert size={64} className="mb-6 text-red-600 mx-auto animate-pulse" />
            <h1 className="text-2xl font-black uppercase tracking-tighter text-red-500 mb-2">Error: Access Denied</h1>
            <p className="text-neutral-500 text-xs mb-8 uppercase tracking-widest">Protocol ID [{id || "NULL"}] not found in network registry.</p>
            <TransitionLink 
                href="/dashboard" 
                className="px-8 py-4 border border-cyan-500 text-cyan-500 hover:bg-cyan-950/30 transition-all font-black uppercase text-[10px] tracking-[0.2em]"
            >
                Return to Command Center
            </TransitionLink>
        </div>
      </div>
    );
  }

  return (
    <main className="relative h-screen w-full bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* 🌌 IMMERSIVE BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 mix-blend-screen">
        <VideoStage src="/videos/naina.mp4" overlayOpacity={0.1} className="!absolute !w-full !h-full !object-cover grayscale" />
      </div>

      {/* 📡 HUD HEADER */}
      <header className="flex-none px-8 py-6 border-b border-white/5 bg-black/80 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6 w-full md:w-auto">
            <TransitionLink href="/dashboard" className="p-3 bg-white/5 border border-white/10 hover:border-cyan-500 transition-all rounded-none">
              <ArrowLeft size={20} className="text-neutral-400" />
            </TransitionLink>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 border border-cyan-500/50 flex items-center justify-center bg-cyan-950/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <Target size={28} className="text-cyan-500" />
              </div>
              <div>
                <HackerText text={protocol.category.toUpperCase()} className="text-2xl md:text-3xl font-black tracking-tighter text-white" />
                <span className="block text-[9px] font-mono text-cyan-500 uppercase tracking-[0.4em] mt-1">PROTOCOL_SPECIFICATION_ACTIVE</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-neutral-900 border border-white/5 p-1">
            {["BRIEFING", "EXECUTION_STEPS"].map((tab) => (
              <button
                key={tab}
                onClick={() => { play("hover"); setActiveTab(tab as any); }}
                className={cn("px-6 py-2 text-[10px] font-black tracking-widest transition-all uppercase", activeTab === tab ? "bg-cyan-600 text-black" : "text-neutral-500 hover:text-white")}
              >
                {tab.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 🚀 MAIN SPECIFICATION CONTENT */}
      <div className="flex-1 overflow-hidden relative z-10">
        <ScrollArea className="h-full">
          <div className="max-w-5xl mx-auto p-8 pb-32">
            
            {/* === TAB 1: PROTOCOL BRIEFING === */}
            {activeTab === "BRIEFING" && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Header Section */}
                <div className="bg-neutral-950 border border-white/10 p-8 md:p-12 relative overflow-hidden group hover:border-cyan-500/50 transition-all">
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Activity size={120} className="text-cyan-500" />
                  </div>
                  <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">{protocol.name}</h1>
                  <p className="text-lg md:text-xl text-neutral-400 font-mono leading-relaxed max-w-3xl border-l-2 border-cyan-500 pl-6">
                    {protocol.description}
                  </p>
                  
                  <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/5">
                    <div>
                      <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Ammo Cost</div>
                      <div className="text-3xl font-black text-cyan-400 flex items-center gap-2">
                        {protocol.costCR} <Coins size={24} />
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Time to Execute</div>
                      <div className="text-3xl font-black text-white flex items-center gap-2">
                        {protocol.estimatedHours}H <Clock size={24} className="text-neutral-600" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Core Deliverables Grid */}
                <div>
                  <h3 className="flex items-center gap-3 text-sm font-mono uppercase tracking-widest text-neutral-400 mb-6">
                    <span className="text-cyan-500">///</span> Guaranteed Outcomes
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {protocol.features.map((feature, i) => (
                      <div key={i} className="bg-black border border-white/5 p-6 flex flex-col justify-center items-center text-center group hover:border-cyan-500/30 transition-all">
                        <CheckCircle2 size={24} className="text-emerald-500 mb-4" />
                        <span className="text-sm font-bold text-white uppercase">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Call to Action - Styled directly on TransitionLink to avoid button nesting */}
                <div className="bg-cyan-950/20 border border-cyan-900 p-8 text-center mt-12">
                  <p className="text-cyan-400 font-mono text-xs uppercase tracking-widest mb-6">Ready to initiate the strike?</p>
                  <TransitionLink 
                    href="/dashboard" 
                    className="inline-flex items-center justify-center h-16 px-12 bg-cyan-600 hover:bg-cyan-500 text-black font-black text-lg tracking-[0.2em] uppercase rounded-none border-2 border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all"
                  >
                    AUTHORIZE PROTOCOL
                  </TransitionLink>
                </div>

              </div>
            )}

            {/* === TAB 2: EXECUTION STEPS === */}
            {activeTab === "EXECUTION_STEPS" && (
              <div className="space-y-8 animate-in zoom-in-95 duration-500 max-w-3xl mx-auto">
                <div className="text-center mb-12 border-b border-white/5 pb-12">
                   <div className="inline-flex items-center justify-center w-16 h-16 bg-neutral-900 border border-white/10 mb-6 rounded-none">
                      <Terminal size={28} className="text-neutral-400" />
                   </div>
                   <h2 className="text-3xl font-black uppercase mb-4 text-white tracking-widest">Tactical Roadmap</h2>
                   <p className="text-neutral-400 font-mono text-sm uppercase leading-relaxed">
                     Total transparency. These are the exact steps our network operatives will execute once you authorize this payload.
                   </p>
                </div>
                
                <div className="relative">
                  <div className="absolute top-0 bottom-0 left-[27px] w-px bg-white/10 z-0 hidden md:block" />

                  <div className="space-y-6 relative z-10">
                    {protocol.tasks.map((task: Task, idx: number) => {
                      // 🛡️ RE-ATTACH ICONS LOCALLY (Since we stripped them for Firestore safety)
                      const TaskIcon = Activity; 
                      return (
                        <div key={task.id} className="flex flex-col md:flex-row gap-6 bg-neutral-950 border border-white/5 p-6 hover:border-cyan-500/30 transition-all group">
                          <div className="flex items-center md:items-start gap-6">
                            <div className="w-14 h-14 shrink-0 bg-black border border-white/10 flex items-center justify-center relative group-hover:border-cyan-500 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all">
                               <TaskIcon size={20} className="text-cyan-500 relative z-10" />
                               <span className="absolute -top-2 -right-2 text-[10px] font-black text-neutral-600 bg-neutral-900 px-1">0{idx + 1}</span>
                            </div>
                            <div>
                              <h4 className="text-lg font-black uppercase text-white tracking-wide">{task.title}</h4>
                              <p className="text-xs font-mono text-neutral-400 mt-2">{task.description}</p>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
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
             <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Network Connected</span>
           </div>
           <div className="text-[10px] font-mono text-neutral-600 uppercase hidden sm:block">Ref: {id.toUpperCase()}_SPEC</div>
        </div>
        <div className="text-[10px] font-mono text-cyan-700 uppercase tracking-widest">
           © 2026 Loyalties // Tactical Division
        </div>
      </footer>
    </main>
  );
}