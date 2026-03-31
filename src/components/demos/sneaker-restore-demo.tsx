"use client";

import React, { useState } from "react";
import { ShieldCheck, Droplets, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SneakerRestoreDemo() {
  const [slider, setSlider] = useState(50);
  
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-cyan-200 selection:text-cyan-900 overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="text-xl font-black tracking-tighter text-slate-900 flex items-center gap-2">
          <Droplets className="text-cyan-500" size={24} /> KICKS<span className="text-cyan-500">CLINIC</span>
        </div>
        <button className="bg-slate-900 text-white font-bold px-6 py-2 rounded-full text-xs uppercase tracking-widest hover:bg-cyan-500 hover:text-black transition-colors">
          Book Pickup
        </button>
      </nav>

      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden pt-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-5xl w-full text-center relative z-10 space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-cyan-100 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-cyan-600 font-black uppercase tracking-[0.3em]">Sneaker Surgery Unit</span>
            </div>
            
            <h1 className="text-5xl md:text-[7rem] font-black tracking-tighter leading-[0.85] uppercase text-slate-950">
              NAYE JAISE <br/> <span className="text-cyan-500 italic">PHIR SE.</span>
            </h1>
            
            <p className="text-sm md:text-lg text-slate-500 font-medium max-w-xl mx-auto tracking-wide leading-relaxed">
              Premium shoe laundry & restoration. Aapke mehnge sneakers ka surgical grade treatment. Deep clean se leke sole un-yellowing tak sab kuch.
            </p>
          </div>

          {/* Interactive Surgery Slider */}
          <div className="relative w-full max-w-4xl mx-auto aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(6,182,212,0.2)] border-8 border-white group cursor-ew-resize">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1400" className="absolute inset-0 w-full h-full object-cover" alt="After" />
            
            <div className="absolute inset-0 overflow-hidden border-r-4 border-white z-10 shadow-[5px_0_15px_rgba(0,0,0,0.2)]" style={{ width: `${slider}%` }}>
              <div className="relative w-[100vw] h-full"> 
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1400" className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 sepia-[0.3]" alt="Before" />
              </div>
              <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-md text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl">Pehle (Critical)</div>
            </div>

            <div className="absolute top-6 right-6 bg-cyan-500 text-black px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl z-20 shadow-lg">Baad Mein (Fresh)</div>

            <input type="range" min="0" max="100" value={slider} onChange={(e) => setSlider(parseInt(e.target.value))} className="absolute inset-0 w-full h-full opacity-0 z-30 cursor-ew-resize" />
            
            {/* Slider Handle */}
            <div className="absolute top-0 bottom-0 w-1.5 bg-white z-20 pointer-events-none shadow-[0_0_20px_rgba(0,0,0,0.5)]" style={{ left: `${slider}%` }}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-2xl border-2 border-slate-200">
                 <div className="flex gap-1"><div className="w-1 h-4 bg-cyan-500 rounded-full" /><div className="w-1 h-4 bg-cyan-500 rounded-full" /></div>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-8">
            <button className="h-16 px-12 bg-slate-950 hover:bg-cyan-500 hover:text-black text-white font-black text-sm uppercase tracking-widest rounded-full transition-all shadow-2xl flex items-center gap-3">
              <ShieldCheck size={20} /> PICKUP SCHEDULE KAREIN <ArrowRight size={18} />
            </button>
          </div>
          
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
            Free Pickup & Drop in Delhi NCR
          </p>
        </div>
      </section>
    </div>
  );
}