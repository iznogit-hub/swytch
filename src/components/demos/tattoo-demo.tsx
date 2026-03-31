"use client";

import React, { useState, useEffect } from "react";
import { Droplets, ShieldAlert, Star, ArrowRight, PenTool, Image as ImageIcon, Flame, CheckCircle2, Crosshair, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TattooDemo() {
  const [activeTab, setActiveTab] = useState<"fineline" | "blackwork" | "coverup">("fineline");
  const [slots, setSlots] = useState(12);

  // Fake slot countdown
  useEffect(() => {
    const timer = setInterval(() => setSlots(prev => prev > 2 ? prev - 1 : 2), 45000);
    return () => clearInterval(timer);
  }, []);

  const stylesData = {
    fineline: {
      title: "FINE-LINE & MINIMAL",
      subtitle: "Precision. Elegance.",
      desc: "Single-needle precision se banaye gaye delicate designs. Chhote, sharp, aur elegant tattoos jo kabhi fade hoke blur nahi hote.",
      mock: (
        <div className="bg-black border border-red-900/30 p-4 rounded-3xl h-full relative overflow-hidden group">
          <img src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800" className="w-full h-full object-cover rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity" alt="Fineline Tattoo" />
          <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-red-500/20">
            <div className="text-xs text-red-500 font-mono uppercase tracking-widest mb-1">Session: 2 Hours</div>
            <div className="text-white font-bold">Starts at ₹4,000</div>
          </div>
        </div>
      )
    },
    blackwork: {
      title: "HEAVY BLACKWORK",
      subtitle: "Bold. Aggressive.",
      desc: "Solid black ink, negative space, aur aggressive geometric patterns. Unke liye jo bold statement make karna chahte hain.",
      mock: (
        <div className="bg-black border border-red-900/30 p-4 rounded-3xl h-full relative overflow-hidden group">
          <img src="https://images.unsplash.com/photo-1598371839696-5e5bb00b059f?q=80&w=800" className="w-full h-full object-cover rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity grayscale" alt="Blackwork Tattoo" />
          <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-red-500/20">
            <div className="text-xs text-red-500 font-mono uppercase tracking-widest mb-1">Session: 4-6 Hours</div>
            <div className="text-white font-bold">Starts at ₹12,000</div>
          </div>
        </div>
      )
    },
    coverup: {
      title: "COVER-UPS & REWORKS",
      subtitle: "Nayi Shuruwat.",
      desc: "Purane, fade ho chuke ya kharab tattoos ko ek masterpiece mein convert karein. Hum pehle consult karte hain, phir design.",
      mock: (
        <div className="bg-[#120505] border border-red-900/30 p-8 h-full rounded-3xl flex flex-col items-center justify-center text-center">
          <ShieldAlert className="text-red-600 mb-6" size={48} />
          <h4 className="text-2xl font-black text-white uppercase mb-2">Consultation Required</h4>
          <p className="text-sm text-neutral-400 mb-8">Har cover-up unique hota hai. Studio visit book karein design discuss karne ke liye.</p>
          <button className="bg-red-600 text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-full hover:bg-white hover:text-black transition-colors">
            Book Consultation
          </button>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-900 selection:text-white overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center bg-gradient-to-b from-[#050505] to-transparent">
        <div className="text-2xl font-black tracking-tighter uppercase font-serif flex items-center gap-2">
          INK <span className="text-red-600">&</span> IRON
        </div>
        <button className="border border-red-900/50 hover:bg-red-900/20 text-white font-bold px-6 py-2 text-xs uppercase tracking-widest rounded-full transition-colors backdrop-blur-md">
          Book Appointment
        </button>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center p-6 md:p-12 relative overflow-hidden border-b border-red-900/30">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-red-900/10 blur-[150px] rounded-full pointer-events-none" />
        </div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-20">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-red-950/30 border border-red-900 text-red-500 text-[10px] font-mono uppercase tracking-widest rounded-full">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Books Open For {new Date().toLocaleString('default', { month: 'long' })}
            </div>
            
            <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-[0.8] uppercase font-serif drop-shadow-2xl">
              SKIN IS A <br/> <span className="text-transparent bg-clip-text bg-gradient-to-b from-red-500 to-red-900 italic">CANVAS.</span>
            </h1>
            
            <p className="text-lg text-neutral-400 font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
              Private tattoo studio in South Delhi. 1-of-1 custom designs, highest hygiene standards, aur art jo life-long chalegi. No Walk-ins.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="h-16 px-10 bg-red-700 hover:bg-red-600 text-white font-black text-sm uppercase tracking-widest rounded-none transition-all shadow-[0_0_30px_rgba(220,38,38,0.2)] flex items-center justify-center gap-3">
                SECURE YOUR SLOT <ArrowRight size={18} />
              </button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">
              <span className="flex items-center gap-2"><Droplets size={14} className="text-red-500"/> Vegan Ink</span>
              <span>/</span>
              <span className="flex items-center gap-2"><MapPin size={14} className="text-red-500"/> Delhi NCR</span>
            </div>
          </div>

          <div className="relative aspect-[4/5] lg:aspect-square bg-neutral-900 border border-white/5 p-4 rounded-3xl shadow-2xl group">
             <img src="https://images.unsplash.com/photo-1598371839696-5e5bb00b059f?q=80&w=1000" className="w-full h-full object-cover rounded-2xl grayscale opacity-80 group-hover:grayscale-0 transition-all duration-700" alt="Tattoo Artist" />
             <div className="absolute top-8 right-8 bg-black/80 backdrop-blur-md border border-red-500/30 p-4 rounded-2xl text-center shadow-2xl transform rotate-3">
               <Flame className="text-red-500 mx-auto mb-2" size={24} />
               <div className="text-2xl font-black text-white">{slots}</div>
               <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">Slots Left</div>
             </div>
          </div>
        </div>
      </section>

      {/* STYLES & PORTFOLIO */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-b border-red-900/30">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase font-serif tracking-tighter mb-4">Mastering The Craft</h2>
          <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest">Explore Our Disciplines</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(stylesData).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={cn(
                "px-8 py-3 text-xs font-black uppercase tracking-widest rounded-full transition-all border",
                activeTab === key 
                  ? "bg-red-700 text-white border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.3)]" 
                  : "bg-transparent border-white/10 text-neutral-500 hover:text-white hover:border-white/30"
              )}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[#0a0303] border border-red-900/20 rounded-[3rem] p-6 md:p-12">
          <div className="space-y-6">
            <div className="text-red-500 font-mono text-xs uppercase tracking-widest">{stylesData[activeTab].subtitle}</div>
            <h3 className="text-4xl font-black text-white uppercase tracking-tighter font-serif">{stylesData[activeTab].title}</h3>
            <p className="text-neutral-400 leading-relaxed text-lg">{stylesData[activeTab].desc}</p>
            <ul className="space-y-4 pt-6">
              <li className="flex items-center gap-3 text-sm font-bold text-neutral-300"><CheckCircle2 className="text-red-600" size={18}/> Custom 1-of-1 Design Included</li>
              <li className="flex items-center gap-3 text-sm font-bold text-neutral-300"><CheckCircle2 className="text-red-600" size={18}/> Highest Grade Sterilization</li>
              <li className="flex items-center gap-3 text-sm font-bold text-neutral-300"><CheckCircle2 className="text-red-600" size={18}/> Free Touch-up (Within 6 months)</li>
            </ul>
          </div>
          <div className="h-[400px] w-full">
            {stylesData[activeTab].mock}
          </div>
        </div>
      </section>

      {/* REVIEWS & CTA */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto space-y-16">
        <div>
          <div className="flex justify-center gap-2 text-red-600 mb-6">
            <Star fill="currentColor" size={24} /><Star fill="currentColor" size={24} /><Star fill="currentColor" size={24} /><Star fill="currentColor" size={24} /><Star fill="currentColor" size={24} />
          </div>
          <p className="text-2xl md:text-4xl font-serif italic text-neutral-300 leading-snug">
            "First tattoo tha aur bohot darr lag raha tha, but the hygiene and professionalism here is unmatched. The fine-line details healed perfectly!"
          </p>
          <p className="mt-6 text-sm font-mono text-red-500 uppercase tracking-widest">— Karan S. (Verified Client)</p>
        </div>

        <div className="bg-red-950/20 border border-red-900/50 p-12 rounded-[3rem] shadow-2xl">
          <h2 className="text-4xl font-black uppercase font-serif tracking-tighter mb-4">Ready for some ink?</h2>
          <p className="text-neutral-400 mb-8">Fill out the form with your concept, sizing, and placement. Hum aapse 24 hours mein connect karenge.</p>
          <button className="bg-white text-black font-black uppercase tracking-widest text-sm px-12 py-5 rounded-none hover:bg-red-600 hover:text-white transition-colors">
            START CONSULTATION
          </button>
        </div>
      </section>
    </div>
  );
}