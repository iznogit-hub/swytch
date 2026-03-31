"use client";

import React, { useState, useEffect } from "react";
import { ShoppingCart, Flame, AlertTriangle, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MemeMerchDemo() {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  const [stock, setStock] = useState(42);

  // Fake countdown
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fake stock decrease
  useEffect(() => {
    const stockTimer = setInterval(() => setStock(prev => prev > 3 ? prev - 1 : 3), 45000);
    return () => clearInterval(stockTimer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#ff4d00] text-black font-sans selection:bg-black selection:text-[#ff4d00] overflow-x-hidden">
      
      {/* LOUD TICKER TAPE */}
      <div className="fixed top-0 left-0 right-0 bg-black text-[#ff4d00] py-2 border-b-4 border-black z-50">
        <div className="flex whitespace-nowrap animate-marquee font-black uppercase tracking-widest text-sm">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-4 flex items-center gap-2">
              <AlertTriangle size={14} /> MERCH DROP LIVE // NO RESTOCKS // 
            </span>
          ))}
        </div>
      </div>

      <nav className="pt-16 pb-4 px-6 md:px-12 flex justify-between items-center border-b-8 border-black bg-white">
        <div className="text-3xl font-black tracking-tighter uppercase">
          SHIT<span className="text-[#ff4d00]">POST.</span>
        </div>
        <button className="bg-black text-white px-6 py-2 font-black uppercase text-sm flex items-center gap-2 hover:bg-[#ff4d00] hover:text-black border-2 border-transparent hover:border-black transition-colors">
          CART (0) <ShoppingCart size={16} />
        </button>
      </nav>

      <section className="bg-white border-b-8 border-black pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 flex flex-col lg:flex-row items-center gap-12">
          
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-block bg-[#ccff00] border-4 border-black px-4 py-1 text-sm font-black uppercase tracking-widest transform -rotate-2 shadow-[4px_4px_0px_#000]">
              DROP #04 IS LIVE
            </div>
            
            <h1 className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8]" style={{ textShadow: '6px 6px 0px #ff4d00' }}>
              DANK<br/>DRIP.
            </h1>
            
            <p className="text-xl font-bold max-w-md mx-auto lg:mx-0 border-dashed border-b-4 border-black pb-6">
              Aapke favourite memes ab premium 240 GSM oversized tees pe. Sirf 50 pieces bane hain. Bhai DMs me mat mangna, yahan se lelo.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              <div className="bg-black text-white font-black text-3xl px-8 py-4 border-4 border-transparent flex items-center gap-4">
                <ClockIcon /> {formatTime(timeLeft)}
              </div>
              <div className="text-2xl font-black text-[#ff4d00] flex items-center gap-2">
                <Flame size={28} /> ONLY {stock} LEFT
              </div>
            </div>
          </div>

          {/* Hero Product Spotlight */}
          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-[#ff4d00] translate-x-4 translate-y-4 border-4 border-black" />
            <div className="relative bg-neutral-200 border-4 border-black aspect-square overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800" className="w-full h-full object-cover grayscale mix-blend-multiply group-hover:scale-110 transition-transform duration-500" alt="Main Merch" />
              
              <div className="absolute top-4 right-4 bg-[#ccff00] border-4 border-black w-24 h-24 rounded-full flex items-center justify-center font-black text-xl rotate-12 shadow-[4px_4px_0px_#000] z-10">
                ₹999
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t-4 border-black translate-y-full group-hover:translate-y-0 transition-transform flex gap-2">
                <button className="flex-1 bg-black text-white font-black py-4 uppercase hover:bg-[#ff4d00] hover:text-black border-2 border-black transition-colors">
                  SM
                </button>
                <button className="flex-1 bg-black text-white font-black py-4 uppercase hover:bg-[#ff4d00] hover:text-black border-2 border-black transition-colors">
                  L/XL
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of items */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <h2 className="text-5xl font-black uppercase mb-12 border-b-8 border-black pb-4">Full Collection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { n: "Overthinker Hoodie", p: "1499", s: "IN STOCK" },
            { n: "Touch Grass Cap", p: "499", s: "SOLD OUT" },
            { n: "Error 404 Tee", p: "899", s: "FEW LEFT" }
          ].map((item, i) => (
            <div key={i} className="bg-white border-4 border-black hover:-translate-y-2 hover:shadow-[12px_12px_0px_#000] transition-all duration-300 group cursor-pointer flex flex-col">
              <div className="aspect-square bg-neutral-100 border-b-4 border-black relative overflow-hidden">
                 <img src={`https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=400&auto=format&fit=crop&sig=${i}`} className="w-full h-full object-cover mix-blend-darken group-hover:scale-105 transition-transform" />
                 {item.s === "SOLD OUT" && (
                   <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                     <span className="bg-red-600 text-white font-black text-3xl px-6 py-2 -rotate-12 border-4 border-black">SOLD OUT</span>
                   </div>
                 )}
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-black text-2xl uppercase leading-tight mb-2">{item.n}</h3>
                  <div className="font-bold text-neutral-500 mb-4">{item.s}</div>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-black text-2xl">₹{item.p}</span>
                  {item.s !== "SOLD OUT" && (
                    <button className="w-12 h-12 bg-[#ff4d00] border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors shadow-[4px_4px_0px_#000]">
                      <ShoppingCart size={20} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <footer className="bg-black text-white text-center py-12 font-black uppercase tracking-widest text-sm">
        SHITPOST.STORE © 2026 // NO REFUNDS // CRY ABOUT IT
      </footer>
    </div>
  );
}

const ClockIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;