"use client";

import React, { useState } from "react";
import { Instagram, Play, Mail, ArrowUpRight, Heart, MessageCircle, Share2, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UGCDemo() {
  return (
    <div className="min-h-screen bg-[#faf5f7] text-slate-800 font-sans selection:bg-rose-300 selection:text-white overflow-x-hidden">
      
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-3xl z-50 bg-white/60 backdrop-blur-xl border border-white rounded-full px-6 py-3 flex justify-between items-center shadow-lg">
        <div className="font-black tracking-tighter text-xl">RIYA.UGC</div>
        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 hover:bg-rose-500 hover:text-white transition-colors"><Instagram size={18} /></button>
          <button className="bg-slate-900 text-white font-bold px-6 h-10 text-[10px] uppercase tracking-widest rounded-full hover:bg-rose-500 transition-colors">
            Hire Me
          </button>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 relative overflow-hidden flex flex-col lg:flex-row items-center justify-center min-h-[95vh] max-w-7xl mx-auto gap-12">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-rose-300/30 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-300/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="w-full lg:w-1/2 relative z-10 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-white rounded-full text-[10px] font-black uppercase tracking-widest text-rose-500 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            Accepting Collabs For {new Date().toLocaleString('default', { month: 'long' })}
          </div>
          
          <h1 className="text-6xl md:text-[5.5rem] font-black tracking-tighter leading-[0.95] text-slate-900">
            Let's Make <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-purple-500">Viral Content.</span>
          </h1>
          
          <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
            Hi! Main ek Lifestyle & Fashion UGC creator hoon. Main brands ke liye authentic, engaging, aur high-converting Reels/Shorts banati hoon. Let's boost your sales!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
            <button className="h-16 px-10 bg-slate-900 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 hover:-translate-y-1">
              <Mail size={18} /> GET IN TOUCH
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0">
            <div>
              <div className="text-3xl font-black text-slate-900">1.2M</div>
              <div className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Monthly Reach</div>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900">8.4%</div>
              <div className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Engagement Rate</div>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900">40+</div>
              <div className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Brand Collabs</div>
            </div>
          </div>
        </div>

        {/* iPhone Mockup Grid */}
        <div className="w-full lg:w-1/2 relative z-10 flex justify-center items-center h-[600px]">
          <div className="w-[280px] h-[580px] bg-white rounded-[3rem] shadow-2xl border-[6px] border-slate-100 p-2 relative overflow-hidden rotate-[-5deg] z-20 transform hover:rotate-0 transition-transform duration-500">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-100 rounded-full z-20" />
            <img src="https://images.unsplash.com/photo-1611042553365-9b101441c135?q=80&w=600" className="w-full h-full object-cover rounded-[2.5rem]" alt="Reel 1" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
            <div className="absolute bottom-6 left-4 right-4 z-20 text-white">
               <p className="font-bold text-sm shadow-sm mb-3">Testing out the new glow serum ✨ #skincare #ugc</p>
               <div className="flex gap-4">
                 <div className="flex items-center gap-1.5"><Heart size={18} className="fill-white"/> 12.4k</div>
                 <div className="flex items-center gap-1.5"><MessageCircle size={18} className="fill-white"/> 402</div>
               </div>
            </div>
          </div>
          
          <div className="w-[240px] h-[480px] bg-white rounded-[2.5rem] shadow-xl border-[4px] border-slate-100 p-2 relative overflow-hidden rotate-[10deg] -ml-20 mt-20 z-10 opacity-80 blur-[1px]">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600" className="w-full h-full object-cover rounded-[2rem]" alt="Reel 2" />
          </div>
        </div>
      </section>

      {/* PREVIOUS BRANDS */}
      <section className="py-20 px-6 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mb-8">Trusted by D2C Brands</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            <h3 className="text-2xl font-black font-serif">Nykaa</h3>
            <h3 className="text-2xl font-black font-sans">mamaearth</h3>
            <h3 className="text-2xl font-black font-mono">SUGAR</h3>
            <h3 className="text-2xl font-black font-serif italic">Plum</h3>
          </div>
        </div>
      </section>
    </div>
  );
}