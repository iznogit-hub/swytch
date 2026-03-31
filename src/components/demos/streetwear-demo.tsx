"use client";

import React, { useState, useEffect } from "react";
import { ShoppingCart, Flame, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StreetwearDemo() {
  const [timeLeft, setTimeLeft] = useState(14400); // 4 hours

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-black uppercase overflow-x-hidden selection:bg-red-600 selection:text-white">
      {/* LOUD TICKER */}
      <div className="absolute top-0 left-0 right-0 bg-red-600 text-black overflow-hidden py-2 z-50">
        <div className="flex gap-8 whitespace-nowrap animate-marquee font-black uppercase tracking-widest text-[10px]">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center gap-2"><AlertTriangle size={12} /> DROP IS LIVE // NO RESTOCKS</span>
          ))}
        </div>
      </div>

      <nav className="pt-16 pb-6 px-6 md:px-12 flex justify-between items-center border-b border-white/10 relative z-20">
        <div className="text-2xl tracking-tighter italic">BOMBAY<span className="text-red-600">TERROR.</span></div>
        <button className="flex items-center gap-2 hover:text-red-600 transition-colors">
          CART [0] <ShoppingCart size={18} />
        </button>
      </nav>

      <section className="flex flex-col justify-center px-6 md:px-12 py-12 relative min-h-[85vh]">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-10 mix-blend-overlay" />
        
        <div className="max-w-7xl mx-auto w-full relative z-20">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 mb-6 bg-white text-black px-4 py-1.5 text-[10px] tracking-[0.3em]">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                ARCHIVE_COLLECTION_001
              </div>
              <h1 className="text-7xl md:text-[11rem] leading-[0.8] tracking-tighter italic text-transparent text-stroke-2 text-stroke-white hover:text-white transition-colors duration-500 cursor-default">
                NOT <br/> FOR <br/> <span className="text-red-600 text-stroke-0">EVERYONE.</span>
              </h1>
            </div>
            
            <div className="bg-[#121212] border border-white/10 p-6 md:p-8 rounded-2xl w-full lg:w-auto shadow-2xl">
              <p className="text-[10px] font-mono tracking-widest text-neutral-500 mb-2">Drop Closes In:</p>
              <div className="text-5xl md:text-7xl tabular-nums tracking-tighter text-red-600 mb-6">{formatTime(timeLeft)}</div>
              <button className="w-full h-16 bg-white text-black font-black text-sm hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-3">
                ENTER STORE <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-white/10">
            <p className="md:col-span-2 max-w-xl text-[11px] font-mono leading-relaxed text-neutral-400 normal-case">
              Sirf unke liye jo trends follow nahi karte. Heavyweight 450GSM fabrics. Brutalist designs. Sirf 50 pieces per drop print hote hain. Ek baar sold out, toh wapas kabhi nahi aayega.
            </p>
            <div className="flex items-center gap-3 text-red-600 justify-start md:justify-end">
              <Flame size={24} className="animate-pulse" /> ONLY 12 PIECES LEFT
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}