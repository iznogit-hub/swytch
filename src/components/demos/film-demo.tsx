"use client";

import React, { useState, useEffect } from "react";
import { Camera, Film, Zap, ArrowRight, MapPin, Clock, Star, Users, Heart, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ExpandedFilmDemo() {
  const [activeTab, setActiveTab] = useState<"cameras" | "film" | "lab">("cameras");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [filmsDevelopedToday, setFilmsDevelopedToday] = useState(47);

  // Live developing counter
  useEffect(() => {
    const interval = setInterval(() => {
      setFilmsDevelopedToday(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  const inventory = {
    cameras: [
      { id: 1, name: "Leica M6 TTL", year: "1998", price: 185000, condition: "Mint", icon: "📸", desc: "Classic rangefinder. Never used. Comes with original box." },
      { id: 2, name: "Contax G2", year: "1996", price: 92000, condition: "Excellent", icon: "📷", desc: "Titanium body. Zeiss lens included. Rare in India." },
      { id: 3, name: "Nikon FM2", year: "1984", price: 42000, condition: "Very Good", icon: "📼", desc: "Mechanical shutter. Perfect for street photography." }
    ],
    film: [
      { id: 4, name: "Kodak Portra 400", stock: "36 exp × 5 rolls", price: 8500, icon: "🎞️", desc: "Fresh expired stock from 2023. Dreamy skin tones." },
      { id: 5, name: "Fujifilm Superia 200", stock: "24 exp × 10 rolls", price: 6200, icon: "🌈", desc: "Vibrant colors. Last batch in India." },
      { id: 6, name: "Ilford Delta 3200", stock: "36 exp × 3 rolls", price: 9800, icon: "🌑", desc: "Push-process king. Perfect for low light." }
    ],
    lab: [
      { id: 7, name: "C-41 Color Development", price: 450, icon: "🧪", desc: "24-hour turnaround. Scanned at 4000 DPI." },
      { id: 8, name: "B&W Hand Processing", price: 650, icon: "🖤", desc: "Traditional darkroom. Your choice of developer." },
      { id: 9, name: "Medium Format Scan", price: 1200, icon: "📐", desc: "Hasselblad & Mamiya support." }
    ]
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] font-serif selection:bg-amber-200 selection:text-amber-900 overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-8 left-0 right-0 z-50 px-6 flex justify-center pointer-events-none">
        <div className="max-w-6xl w-full bg-white/70 backdrop-blur-2xl border border-[#1a1a1a]/10 shadow-sm px-8 py-4 rounded-3xl flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-3">
            <div className="text-4xl">📼</div>
            <div className="font-black text-3xl tracking-[-1px] italic">GRAIN &amp; GLASS</div>
          </div>

          <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-[0.5em] text-neutral-500">
            <button onClick={() => setActiveTab("cameras")} className={cn("hover:text-black transition-colors", activeTab === "cameras" && "text-amber-900")}>CAMERAS</button>
            <button onClick={() => setActiveTab("film")} className={cn("hover:text-black transition-colors", activeTab === "film" && "text-amber-900")}>FILM STOCK</button>
            <button onClick={() => setActiveTab("lab")} className={cn("hover:text-black transition-colors", activeTab === "lab" && "text-amber-900")}>DARKROOM LAB</button>
            <span className="text-neutral-300">•</span>
            <a href="#" className="hover:text-black transition-colors">STORY</a>
            <a href="#" className="hover:text-black transition-colors">COMMUNITY</a>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center bg-amber-100 text-amber-900 text-[10px] font-mono px-5 h-9 rounded-3xl">
              <div className="w-2 h-2 bg-amber-900 rounded-full animate-pulse mr-2" />
              {filmsDevelopedToday} FILMS DEVELOPED TODAY
            </div>
            <button className="bg-[#1a1a1a] text-white font-bold text-xs tracking-widest uppercase px-8 h-10 rounded-3xl hover:bg-amber-900 transition-colors">
              SHOP INVENTORY
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative">
        {/* Analog grain + soft vignette */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none z-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#faf9f6]/60 to-[#faf9f6] z-10" />

        <div className="max-w-5xl w-full text-center relative z-30 space-y-16 pt-20">
          <div className="inline-flex items-center gap-3 px-8 py-3 border border-amber-900/30 bg-white rounded-3xl text-xs font-mono uppercase tracking-widest text-amber-900">
            ESTABLISHED 1994 • DELHI • ANALOG FOREVER
          </div>

          <h1 className="text-7xl md:text-[10rem] font-black tracking-[-4px] leading-[0.8] text-[#1a1a1a]">
            GRAIN <span className="italic font-light text-amber-900">&amp;</span> GLASS
          </h1>

          <p className="max-w-2xl mx-auto text-2xl text-neutral-600 italic leading-tight">
            Purani yaadein naye frames mein. Refurbished vintage cameras, rare film stocks, aur apna darkroom lab.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setActiveTab("cameras")}
              className="h-16 px-14 bg-[#1a1a1a] text-white font-bold text-sm uppercase tracking-widest rounded-none flex items-center gap-4 hover:bg-amber-900 transition-all"
            >
              <Camera size={20} /> BROWSE CAMERAS
            </button>
            <button 
              onClick={() => setActiveTab("film")}
              className="h-16 px-14 border-2 border-[#1a1a1a] text-[#1a1a1a] font-bold text-sm uppercase tracking-widest rounded-none hover:bg-[#1a1a1a] hover:text-white transition-all"
            >
              <Film size={20} /> RARE FILM STOCKS
            </button>
          </div>
        </div>

        {/* Floating analog elements */}
        <div className="absolute bottom-12 right-12 text-6xl opacity-30 animate-bounce">📸</div>
        <div className="absolute top-1/3 left-12 text-7xl opacity-20 animate-bounce delay-300">🎞️</div>
        <div className="absolute bottom-1/4 right-1/4 text-5xl opacity-25 animate-bounce delay-700">🪟</div>

        {/* Scroll hint */}
        <div className="absolute bottom-12 left-1/2 flex flex-col items-center gap-3 text-xs font-mono tracking-widest text-neutral-400 z-30">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-black to-transparent" />
          SCROLL FOR THE DARKROOM
        </div>
      </section>

      {/* INVENTORY TABS */}
      <div className="max-w-screen-2xl mx-auto px-8 py-12 border-b border-black/10">
        <div className="flex flex-wrap gap-3 justify-center">
          <button onClick={() => setActiveTab("cameras")} className={cn("px-10 py-4 text-sm font-bold uppercase tracking-widest rounded-3xl transition-all", activeTab === "cameras" ? "bg-[#1a1a1a] text-white" : "bg-white border border-black/10")}>VINTAGE CAMERAS</button>
          <button onClick={() => setActiveTab("film")} className={cn("px-10 py-4 text-sm font-bold uppercase tracking-widest rounded-3xl transition-all", activeTab === "film" ? "bg-[#1a1a1a] text-white" : "bg-white border border-black/10")}>FILM STOCK</button>
          <button onClick={() => setActiveTab("lab")} className={cn("px-10 py-4 text-sm font-bold uppercase tracking-widest rounded-3xl transition-all", activeTab === "lab" ? "bg-[#1a1a1a] text-white" : "bg-white border border-black/10")}>DARKROOM SERVICES</button>
        </div>
      </div>

      {/* INVENTORY GRID */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {inventory[activeTab].map((item: any) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-white border border-black/10 rounded-3xl p-8 hover:border-amber-900 hover:shadow-2xl transition-all group cursor-pointer"
            >
              <div className="h-64 flex items-center justify-center text-8xl mb-8 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div className="font-black text-3xl mb-1">{item.name}</div>
              {item.year && <div className="text-xs text-neutral-500 font-mono mb-4">• {item.year}</div>}
              <p className="text-neutral-600 text-sm mb-8">{item.desc}</p>
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-4xl font-black">₹{item.price}</span>
                  {item.condition && <div className="text-xs text-emerald-700">{item.condition}</div>}
                </div>
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-2xl flex items-center justify-center text-white text-4xl group-active:scale-95">+</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LAB STORY / WHY ANALOG */}
      <section className="bg-[#f5f2eb] py-20">
        <div className="max-w-screen-2xl mx-auto px-8 grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5">
            <div className="text-amber-900 text-xs font-mono tracking-widest">OUR DARKROOM • DELHI</div>
            <h2 className="text-5xl font-black leading-none">Where film still breathes.</h2>
            <p className="mt-8 text-neutral-600 text-xl">We develop, scan, and print every roll by hand. No digital shortcuts. Just chemistry, light, and patience.</p>
          </div>
          <div className="md:col-span-7 grid grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-3xl p-8">
              <Leaf className="mx-auto text-amber-900 mb-6" size={42} />
              <div className="font-black">100% CHEMICAL</div>
              <div className="text-xs text-neutral-500">Traditional darkroom process</div>
            </div>
            <div className="bg-white rounded-3xl p-8">
              <Clock className="mx-auto text-amber-900 mb-6" size={42} />
              <div className="font-black">48 HOUR</div>
              <div className="text-xs text-neutral-500">Turnaround on color &amp; B&amp;W</div>
            </div>
            <div className="bg-white rounded-3xl p-8">
              <Users className="mx-auto text-amber-900 mb-6" size={42} />
              <div className="font-black">COMMUNITY</div>
              <div className="text-xs text-neutral-500">Monthly film walks &amp; workshops</div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <h2 className="text-center text-amber-900 text-xs font-mono tracking-widest mb-8">FROM THE COMMUNITY</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { quote: "My Leica M6 arrived in perfect condition. The first roll I shot in Varanasi came out magical.", name: "Rohan Mehra", city: "Varanasi" },
            { quote: "The darkroom lab developed my expired Portra like it was fresh. Best tones I’ve ever seen.", name: "Meher Khan", city: "Mumbai" },
            { quote: "Finally found a place in India that truly respects film. Grain & Glass is the real deal.", name: "Arjun Rao", city: "Bangalore" }
          ].map((t, i) => (
            <div key={i} className="bg-white border border-black/10 p-8 rounded-3xl">
              <p className="italic text-xl">“{t.quote}”</p>
              <div className="mt-12 flex justify-between text-xs">
                <div>{t.name}</div>
                <div className="text-amber-900">{t.city}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="bg-[#1a1a1a] text-white py-24 text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-5xl font-black">Ready to shoot on film again?</h2>
          <p className="mt-6 text-amber-100">Join 4,872 analog lovers who still believe in light on emulsion.</p>
          <button className="mt-12 bg-white text-[#1a1a1a] font-bold text-xl px-16 h-20 rounded-none flex items-center justify-center gap-6 mx-auto hover:bg-amber-900 hover:text-white transition-all">
            START YOUR NEXT ROLL
            <ArrowRight size={32} />
          </button>
        </div>
      </div>

      <footer className="bg-[#f5f2eb] py-12 text-center text-xs font-mono text-neutral-500">
        © GRAIN &amp; GLASS • ESTD. 1994 • DELHI • ANALOG LIVES HERE
      </footer>

      {/* ITEM MODAL */}
      {selectedItem && (
        <div onClick={() => setSelectedItem(null)} className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-4">
          <div onClick={e => e.stopPropagation()} className="bg-white max-w-lg w-full rounded-3xl p-10 text-center">
            <div className="text-8xl mb-8">{selectedItem.icon}</div>
            <h3 className="font-black text-4xl">{selectedItem.name}</h3>
            <p className="text-neutral-600 mt-3">{selectedItem.desc}</p>
            <div className="mt-12 text-5xl font-black">₹{selectedItem.price}</div>
            <button className="mt-10 w-full h-14 bg-[#1a1a1a] text-white text-sm font-bold uppercase tracking-widest">ADD TO CART</button>
          </div>
        </div>
      )}
    </div>
  );
}