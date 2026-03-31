"use client";

import React from "react";
import { Sparkles, ArrowRight, Instagram, Brush } from "lucide-react";

export default function SneakerCustomDemo() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#ff5500] selection:text-black overflow-x-hidden">
      
      {/* LOUD TICKER */}
      <div className="w-full bg-[#ff5500] text-black py-2 font-black uppercase tracking-[0.2em] text-[10px] overflow-hidden border-b-4 border-black">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="mx-4">COMMISSIONS OPEN FOR THIS MONTH ONLY // SECURE YOUR SLOT //</span>
          ))}
        </div>
      </div>

      <section className="flex flex-col lg:flex-row min-h-[90vh]">
        {/* Left Typography & CTA */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 lg:px-20 py-16 relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 bg-zinc-900 border border-zinc-800 px-4 py-2 w-fit rounded-full text-xs font-bold text-zinc-400 uppercase tracking-widest">
            <Brush size={14} className="text-[#ff5500]" /> 1-of-1 Custom Art
          </div>

          <h1 className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-[0.8] mb-6">
            WEAR <br/> YOUR <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5500] to-yellow-500 italic">HYPE.</span>
          </h1>

          <p className="text-lg text-zinc-400 font-medium mb-10 max-w-md leading-relaxed border-l-4 border-[#ff5500] pl-6">
            Boring sneakers pehenna band karo. Hand-painted, scratch-proof, aur 100% custom designs jo bheed mein alag dikhein.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="h-16 px-10 bg-[#ff5500] text-black font-black uppercase tracking-widest hover:bg-white transition-all hover:scale-105 flex items-center justify-center gap-3">
              Book Your Custom <ArrowRight size={18} />
            </button>
            <button className="h-16 px-10 border-2 border-zinc-800 text-white font-black uppercase tracking-widest hover:border-white transition-all flex items-center justify-center gap-3">
              <Instagram size={18} /> View Gallery
            </button>
          </div>
          
          <div className="mt-8 text-xs font-bold text-zinc-500 uppercase tracking-widest">
            Pricing starts at ₹3,500 (Excluding Shoes)
          </div>
        </div>

        {/* Right Hero Image */}
        <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-full">
          <div className="absolute inset-0 bg-[#ff5500] opacity-20 lg:opacity-0 lg:group-hover:opacity-20 transition-opacity z-10 mix-blend-color" />
          <img 
            src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200" 
            alt="Custom Sneakers" 
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
          />
          
          {/* Floating Sticker */}
          <div className="absolute bottom-10 right-10 bg-black/80 backdrop-blur-md border-2 border-[#ff5500] p-6 rounded-2xl transform rotate-3 shadow-2xl z-20">
            <Sparkles className="text-[#ff5500] mb-2" size={24} />
            <div className="font-black text-xl uppercase leading-tight">Grail<br/>Quality.</div>
            <div className="text-[10px] text-zinc-400 font-mono mt-2">Waterproof & Durable</div>
          </div>
        </div>
      </section>
    </div>
  );
}