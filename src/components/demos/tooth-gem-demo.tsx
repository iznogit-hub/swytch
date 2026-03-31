"use client";

import React, { useState } from "react";
import { Sparkles, Calendar, Star, Gem, Heart, CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ToothGemDemo() {
  const [activeTab, setActiveTab] = useState<"bridal" | "nails" | "gems">("bridal");

  const servicesData = {
    bridal: {
      title: "Signature Bridal",
      desc: "HD/Airbrush bridal makeup jo aapke features ko enhance kare. Long-lasting, flawless, aur camera-ready look aapke special din ke liye.",
      price: "Starts at ₹15,000",
      img: "https://images.unsplash.com/photo-1595956553066-fe24a8c33395?q=80&w=800"
    },
    nails: {
      title: "Luxury Nail Extensions",
      desc: "Gel, Acrylic, aur custom 3D nail art. High-quality imported products jo chip nahi hote aur hafton tak perfect rehte hain.",
      price: "Starts at ₹1,499",
      img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800"
    },
    gems: {
      title: "Swarovski Tooth Gems",
      desc: "Painless, drill-free tooth jewelry. Authentic Swarovski crystals jo aapki smile ko ek instant glamorous upgrade dete hain.",
      price: "Starts at ₹2,499",
      img: "https://images.unsplash.com/photo-1512496015851-a1fbbfc6d1e4?q=80&w=800"
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-[#2d2a26] font-sans selection:bg-rose-200 selection:text-rose-900 overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-transparent">
        <div className="text-xl font-bold tracking-widest uppercase font-serif text-[#2d2a26]">
          AURA <span className="text-rose-400 italic">Aesthetics</span>
        </div>
        <button className="bg-[#2d2a26] text-white font-bold px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest hover:bg-rose-400 hover:text-white transition-all shadow-md">
          Book Session
        </button>
      </nav>

      {/* HERO */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row items-center justify-center p-6 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-100/50 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-20 relative z-10">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-rose-100 text-rose-600 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
              <Sparkles size={14} /> Luxury Beauty Lounge
            </div>
            
            <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.1] font-serif text-[#2d2a26]">
              Elevate Your <br/> <span className="italic text-rose-400">Natural Glow.</span>
            </h1>
            
            <p className="text-lg text-neutral-500 font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
              Premium bridal makeup, bespoke nail art, aur Swarovski tooth gems. Ek luxurious experience jahan focus sirf aap par hai.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="h-14 px-8 bg-[#2d2a26] hover:bg-rose-400 text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-xl flex items-center justify-center gap-3">
                <Calendar size={16} /> VIEW SERVICES & BOOK
              </button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 text-xs font-bold text-neutral-400 uppercase tracking-widest">
              <span className="flex items-center gap-2"><Star size={14} className="text-amber-400" fill="currentColor"/> 4.9/5 Rating</span>
              <span className="flex items-center gap-2"><Heart size={14} className="text-rose-400"/> 1K+ Clients</span>
            </div>
          </div>

          <div className="relative w-full max-w-md mx-auto lg:ml-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-200 to-amber-100 rounded-t-[10rem] rounded-b-[2rem] transform rotate-3 scale-105 opacity-50 blur-lg" />
            <img 
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1000" 
              className="relative w-full h-[600px] object-cover rounded-t-[10rem] rounded-b-[2rem] shadow-2xl border-4 border-white" 
              alt="Aesthetic Model" 
            />
            <div className="absolute bottom-10 -left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-rose-50 flex items-center gap-4">
              <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center"><Gem size={20} /></div>
              <div>
                <div className="font-bold text-sm">Certified Artist</div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">Premium Products Only</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PORTFOLIO */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light font-serif text-[#2d2a26] mb-4">Our Expertise</h2>
          <p className="text-neutral-500 font-medium">Bespoke services tailored to your aesthetic.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(Object.keys(servicesData) as Array<keyof typeof servicesData>).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={cn(
                "px-8 py-3 text-xs font-bold uppercase tracking-widest rounded-full transition-all",
                activeTab === key 
                  ? "bg-[#2d2a26] text-white shadow-lg" 
                  : "bg-white border border-slate-200 text-neutral-500 hover:border-rose-300"
              )}
            >
              {key === "bridal" && "Bridal Makeup"}
              {key === "nails" && "Nail Studio"}
              {key === "gems" && "Tooth Gems"}
            </button>
          ))}
        </div>

        <div className="bg-white border border-slate-100 rounded-[3rem] p-6 md:p-10 shadow-xl flex flex-col md:flex-row items-center gap-12 transition-all duration-500">
          <div className="w-full md:w-1/2 aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden relative">
             <img src={servicesData[activeTab].img} className="w-full h-full object-cover" alt="Service" />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
             <h3 className="text-3xl font-serif text-[#2d2a26]">{servicesData[activeTab].title}</h3>
             <p className="text-neutral-500 leading-relaxed text-lg">{servicesData[activeTab].desc}</p>
             <div className="text-xl font-bold text-rose-500 border-l-4 border-rose-200 pl-4 py-1">{servicesData[activeTab].price}</div>
             <ul className="space-y-3 pt-4">
               <li className="flex items-center gap-3 text-sm font-medium text-neutral-600"><CheckCircle2 className="text-rose-400" size={18}/> 100% Safe & Hygienic</li>
               <li className="flex items-center gap-3 text-sm font-medium text-neutral-600"><CheckCircle2 className="text-rose-400" size={18}/> Expert Consultation Included</li>
             </ul>
             <button className="mt-8 flex items-center gap-2 bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white px-8 h-12 rounded-full font-bold text-xs uppercase tracking-widest transition-colors">
               View Full Gallery <ArrowRight size={16} />
             </button>
          </div>
        </div>
      </section>
    </div>
  );
}