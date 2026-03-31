"use client";

import React, { useState, useEffect } from "react";
import { Keyboard, Volume2, Cpu, Zap, Users, ArrowRight, Flame, Star, Heart, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ExpandedKeyboardDemo() {
  const [activeTab, setActiveTab] = useState<"barebone" | "switches" | "keycaps" | "groupbuy">("barebone");
  const [thockLevel, setThockLevel] = useState(87);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  // Live thock meter
  useEffect(() => {
    const interval = setInterval(() => {
      setThockLevel(prev => Math.max(65, Math.min(98, prev + (Math.random() * 8 - 4))));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const products = {
    barebone: [
      { id: 1, name: "Neo75 V2", price: 12499, desc: "75% gasket mount • Hot-swap • Tri-mode", status: "IN STOCK", icon: "⌨️" },
      { id: 2, name: "Mode Sono", price: 18999, desc: "Aluminum unibody • Magnetic switch plate", status: "GROUP BUY", icon: "🪨" },
      { id: 3, name: "Keychron Q1 HE", price: 14999, desc: "Hall Effect • Rapid trigger • CNC case", status: "NEW DROP", icon: "⚡" }
    ],
    switches: [
      { id: 4, name: "Gateron Ink Black V2", price: 899, desc: "Linear • 45g • Ultra smooth thock", stock: "500+ units", icon: "🖤" },
      { id: 5, name: "Haimu Heart of the Sea", price: 1299, desc: "Tactile • Creamy sound profile", stock: "RARE", icon: "🌊" },
      { id: 6, name: "Wuque Studio Morandi", price: 799, desc: "Linear • Factory lubed • Desi favorite", stock: "IN STOCK", icon: "🔵" }
    ],
    keycaps: [
      { id: 7, name: "GMK Botanical", price: 8999, desc: "PBT • Cherry profile • Limited run", status: "LAST 12 SETS", icon: "🌿" },
      { id: 8, name: "Epomaker Crystal", price: 3499, desc: "Transparent • RGB shine-through", status: "IN STOCK", icon: "💎" },
      { id: 9, name: "Desi Devanagari", price: 4499, desc: "Custom Hindi + English legends", status: "MADE IN INDIA", icon: "🪔" }
    ],
    groupbuy: [
      { id: 10, name: "Wooting Two HE", price: 22999, desc: "Hall Effect • 7-day group buy closes soon", progress: 68, icon: "🚀" },
      { id: 11, name: "Lofree Flow100", price: 8999, desc: "Low-profile thock king • 120 units left", progress: 92, icon: "🌊" }
    ]
  };

  return (
    <div className="min-h-screen bg-[#050507] text-teal-400 font-mono selection:bg-teal-500 selection:text-black overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#050507]/95 backdrop-blur-2xl border-b border-teal-500/20">
        <div className="max-w-screen-2xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-teal-500 text-black flex items-center justify-center rounded-2xl text-3xl rotate-12">⌨️</div>
            <div className="text-4xl font-black tracking-[-2px] text-white">ULTIMATE<span className="text-teal-400">_THOCK</span></div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
            <button onClick={() => setActiveTab("barebone")} className={cn("hover:text-white transition-colors", activeTab === "barebone" && "text-teal-400")}>BAREBONES</button>
            <button onClick={() => setActiveTab("switches")} className={cn("hover:text-white transition-colors", activeTab === "switches" && "text-teal-400")}>SWITCHES</button>
            <button onClick={() => setActiveTab("keycaps")} className={cn("hover:text-white transition-colors", activeTab === "keycaps" && "text-teal-400")}>KEYCAPS</button>
            <button onClick={() => setActiveTab("groupbuy")} className={cn("hover:text-white transition-colors", activeTab === "groupbuy" && "text-teal-400")}>GROUP BUYS</button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center text-xs bg-black border border-teal-400/30 px-4 h-9 rounded-3xl">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse mr-2" />
              {thockLevel}% THOCK METER
            </div>
            <button className="bg-teal-500 text-black font-bold px-8 h-10 text-sm rounded-3xl hover:scale-105 transition-all">SOUND LAB</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        
        <div className="max-w-6xl w-full bg-[#0a0a0f]/90 backdrop-blur-md border border-teal-500/20 p-8 md:p-16 relative z-10 shadow-[0_0_120px_rgba(20,184,166,0.1)] rounded-3xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-teal-500/30 bg-teal-500/10 text-xs uppercase tracking-[0.4em] text-teal-300">
                <Keyboard size={16} /> ACOUSTIC GRADE • PREMIUM
              </div>
              <h1 className="text-6xl md:text-[9rem] font-black text-white tracking-tighter uppercase italic leading-[0.8]">
                ULTIMATE<br/><span className="text-teal-400">THOCK.</span>
              </h1>
              <p className="text-neutral-400 max-w-md text-lg leading-relaxed">
                Precision-machined custom mechanical keyboards. Desi modders ke liye premium barebone kits, creamy switches aur thock ke liye bana hua sound profile.
              </p>

              <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
                <div className="flex items-center gap-3">
                  <div className="px-4 h-8 bg-teal-500/10 border border-teal-400 rounded-3xl flex items-center">TRI-MODE</div>
                  <div className="px-4 h-8 bg-teal-500/10 border border-teal-400 rounded-3xl flex items-center">GASKET MOUNT</div>
                </div>
                <div className="h-8 w-px bg-teal-400/30" />
                <div className="text-teal-400">MADE FOR INDIAN FINGERS</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <button className="h-16 px-12 bg-teal-500 hover:bg-white text-black font-black uppercase tracking-widest rounded-3xl shadow-[0_0_40px_rgba(20,184,166,0.3)] transition-all flex items-center gap-3">
                  <Cpu size={20} /> JOIN GROUP BUY
                </button>
                <button className="h-16 px-12 border-2 border-teal-400 text-teal-400 font-black uppercase tracking-widest rounded-3xl hover:bg-teal-400 hover:text-black transition-all flex items-center gap-3">
                  <Volume2 size={20} /> HEAR THE THOCK
                </button>
              </div>
            </div>

            {/* Interactive Keyboard Visual */}
            <div className="relative aspect-video bg-black rounded-3xl border border-teal-500/30 overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1000" 
                alt="Thock Keyboard" 
                className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center pb-8">
                <div 
                  onClick={() => alert("🎵 Creamy linear thock sound playing... (imagine the most satisfying sound ever)")}
                  className="w-20 h-20 bg-teal-500/20 backdrop-blur-xl border-2 border-teal-400 rounded-3xl flex items-center justify-center cursor-pointer hover:bg-teal-400 hover:text-black transition-all active:scale-95"
                >
                  <Volume2 size={42} className="animate-pulse" />
                </div>
              </div>
              <div className="absolute top-6 right-6 bg-black/80 text-teal-400 text-xs font-bold px-5 py-2 rounded-3xl flex items-center gap-2">
                LIVE THOCK METER
                <div className="text-2xl font-black text-white">{thockLevel}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT TABS */}
      <div className="max-w-screen-2xl mx-auto px-8 py-8 border-b border-teal-500/10">
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.keys(products).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={cn(
                "px-8 py-4 text-sm font-black uppercase tracking-widest rounded-3xl transition-all",
                activeTab === key ? "bg-teal-400 text-black shadow-[0_0_30px_rgba(20,184,166,0.4)]" : "bg-white/5 border border-teal-400/30 hover:border-teal-400"
              )}
            >
              {key === "barebone" && "BAREBONES"}
              {key === "switches" && "SWITCHES"}
              {key === "keycaps" && "KEYCAPS"}
              {key === "groupbuy" && "GROUP BUYS"}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCT GRID */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products[activeTab].map((item: any) => (
            <div
              key={item.id}
              onClick={() => setSelectedProduct(item)}
              className="bg-[#0a0a0f] border border-teal-400/20 hover:border-teal-400 p-8 rounded-3xl transition-all group cursor-pointer"
            >
              <div className="text-7xl mb-8 text-center transition-transform group-hover:scale-110">{item.icon}</div>
              <h3 className="text-white text-3xl font-black mb-2">{item.name}</h3>
              <p className="text-neutral-400 text-sm mb-8">{item.desc}</p>
              <div className="flex justify-between items-end">
                <div className="text-4xl font-black text-white">₹{item.price}</div>
                <div className="text-xs font-bold px-6 py-3 bg-teal-400 text-black rounded-3xl">{item.status || item.stock}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMMUNITY & MODDERS */}
      <section className="bg-[#0a0a0f] py-20">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-center text-4xl font-black text-white mb-12">DESI MODDERS KA FAVOURITE</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { name: "r/MechanicalKeyboardsIndia", members: "18.4K", thock: "Creamy Linear" },
              { name: "Thock House Delhi", members: "4.2K", thock: "Gateron Ink" },
              { name: "Bangalore Modders", members: "9.1K", thock: "Holy Panda" },
              { name: "Mumbai Thock Club", members: "6.7K", thock: "Akko ASA" }
            ].map((c, i) => (
              <div key={i} className="bg-[#050507] border border-teal-400/20 p-6 rounded-3xl">
                <div className="text-teal-400 text-xs font-bold mb-4">COMMUNITY</div>
                <div className="text-2xl font-black text-white">{c.name}</div>
                <div className="text-xs text-neutral-400 mt-8">{c.members} members • {c.thock}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="py-24 text-center bg-gradient-to-b from-transparent to-black">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-5xl font-black text-white tracking-tighter">Thock chahiye toh yahin se lo.</h2>
          <button className="mt-12 bg-teal-400 text-black font-black text-2xl px-16 h-20 rounded-3xl flex items-center justify-center gap-6 mx-auto hover:scale-105 transition-all">
            START YOUR BUILD <Flame size={32} />
          </button>
        </div>
      </div>

      <footer className="py-12 text-center text-xs font-mono text-teal-400/40 border-t border-teal-400/10">
        © ULTIMATE THOCK • MADE FOR DESI FINGERS • 2026
      </footer>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div onClick={() => setSelectedProduct(null)} className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999] p-4">
          <div onClick={e => e.stopPropagation()} className="bg-[#0a0a0f] max-w-lg w-full rounded-3xl p-10 text-center">
            <div className="text-8xl mb-8">{selectedProduct.icon}</div>
            <h3 className="text-white text-4xl font-black">{selectedProduct.name}</h3>
            <p className="text-teal-300 mt-4">{selectedProduct.desc}</p>
            <div className="mt-12 text-6xl font-black text-white">₹{selectedProduct.price}</div>
            <button className="mt-10 w-full h-14 bg-teal-400 text-black font-bold uppercase tracking-widest">ADD TO CART • BUILD YOUR THOCK</button>
          </div>
        </div>
      )}
    </div>
  );
}