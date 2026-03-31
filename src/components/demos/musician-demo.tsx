"use client";

import React, { useState } from "react";
import { Music, Play, Pause, ChevronRight, Ticket, Disc, Instagram, Youtube, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MusicianDemo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-[#070510] text-white font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center bg-gradient-to-b from-[#070510] to-transparent">
        <div className="text-2xl font-black tracking-tighter uppercase italic drop-shadow-lg">VØID.</div>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-purple-500 transition-colors"><Instagram size={18}/></button>
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-red-500 transition-colors"><Youtube size={18}/></button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-[100svh] flex flex-col justify-end p-6 md:p-12 relative overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514525253361-bee8718a74a7?q=80&w=2000" 
            alt="Concert Stage" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070510] via-[#070510]/60 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-purple-600/30 blur-[150px] rounded-full pointer-events-none" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-12 pb-12">
          
          <div className="space-y-6 w-full md:w-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse shadow-[0_0_10px_#a855f7]" /> Naya Album Out Now
            </div>
            
            <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.8] uppercase drop-shadow-[0_0_50px_rgba(168,85,247,0.3)] italic">
              AWAAM <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 text-5xl md:text-[6rem]">THE EP</span>
            </h1>
            
            <div className="flex gap-4 pt-4">
              <button className="h-14 px-8 bg-purple-600 hover:bg-white hover:text-black text-white font-black text-sm uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all flex items-center justify-center gap-3">
                <Disc size={18} /> STREAM NOW
              </button>
            </div>
          </div>

          {/* Interactive Custom Player */}
          <div className="w-full md:w-[400px] bg-black/40 backdrop-blur-2xl border border-white/10 p-5 rounded-[2rem] shadow-2xl group">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 bg-purple-900 rounded-2xl overflow-hidden relative shadow-inner shrink-0 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all">
                <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400" className={cn("w-full h-full object-cover transition-transform duration-300", isPlaying ? "scale-110" : "scale-100")} alt="Album Art"/>
                {isPlaying && <div className="absolute inset-0 bg-black/20 flex items-center justify-center"><div className="w-full h-full flex items-end justify-center gap-1 pb-2 opacity-50"><div className="w-1 h-3 bg-white animate-bounce"/><div className="w-1 h-5 bg-white animate-bounce delay-75"/><div className="w-1 h-2 bg-white animate-bounce delay-150"/></div></div>}
              </div>
              <div className="text-left flex-1 overflow-hidden">
                <div className="text-xs text-purple-400 font-mono uppercase tracking-widest mb-1">Now Playing</div>
                <div className="text-lg font-black uppercase tracking-tight truncate">BOMBAY SCENE</div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">MC Vøid // Prod. Nexus</div>
              </div>
              <button onClick={() => setIsPlaying(!isPlaying)} className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:bg-purple-500 hover:text-white transition-all shrink-0 shadow-lg hover:scale-105">
                {isPlaying ? <Pause size={24} className="fill-current" /> : <Play size={24} className="fill-current ml-1" />}
              </button>
            </div>
            {/* Progress bar mock */}
            <div className="mt-5 w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div className={cn("h-full bg-purple-500 rounded-full transition-all duration-1000 ease-linear", isPlaying ? "w-2/3" : "w-1/3")} />
            </div>
          </div>
          
        </div>
      </section>

      {/* TOUR DATES SECTION */}
      <section className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-6">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Live in Concert</h2>
          <button className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-400 hover:text-white transition-colors">
            All Dates <ArrowRight size={14} />
          </button>
        </div>

        <div className="space-y-4">
          {[
            { date: "12 OCT", city: "MUMBAI", venue: "AntiSocial", status: "SOLD OUT" },
            { date: "18 OCT", city: "DELHI", venue: "Auro Kitchen & Bar", status: "TICKETS" },
            { date: "24 OCT", city: "PUNE", venue: "FC Road Social", status: "TICKETS" },
            { date: "30 OCT", city: "BANGALORE", venue: "High Street", status: "FILLING FAST" },
          ].map((gig, i) => (
            <div key={i} className="group bg-white/5 hover:bg-white/10 border border-white/5 p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all cursor-pointer">
               <div className="flex items-center gap-8 md:w-1/3">
                 <div className="text-purple-400 font-mono text-xl font-black">{gig.date}</div>
                 <div className="w-px h-10 bg-white/10 hidden md:block" />
                 <div className="text-2xl font-black uppercase tracking-tight">{gig.city}</div>
               </div>
               <div className="md:w-1/3 text-zinc-400 font-medium">{gig.venue}</div>
               <div className="md:w-1/3 flex justify-end">
                 <button className={cn(
                   "px-8 h-12 rounded-full text-xs font-black uppercase tracking-widest transition-all w-full md:w-auto",
                   gig.status === "SOLD OUT" ? "bg-white/5 text-zinc-500 cursor-not-allowed" : 
                   gig.status === "FILLING FAST" ? "bg-orange-500/20 text-orange-400 border border-orange-500/50" :
                   "bg-purple-600 text-white hover:bg-white hover:text-black"
                 )}>
                   {gig.status}
                 </button>
               </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}