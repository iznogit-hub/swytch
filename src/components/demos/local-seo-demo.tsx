"use client";

import React, { useState, useEffect } from "react";
import { Search, MapPin, Star, TrendingUp, Users, ArrowRight, ShieldCheck, Smartphone, CheckCircle2, MessageSquare, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LocalSeoDemo() {
  const [searchStep, setSearchStep] = useState(0);
  const [activeTab, setActiveTab] = useState<"maps" | "reviews" | "keywords" | "leads">("maps");
  const [liveCalls, setLiveCalls] = useState(342);

  const searchQueries = [
    "best cafe near me",
    "dentist in andheri",
    "top gym in gurgaon",
    "plumber emergency delhi"
  ];

  // Typing effect simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setSearchStep((prev) => (prev + 1) % searchQueries.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Live counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCalls(prev => prev + Math.floor(Math.random() * 3));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const featureData = {
    maps: {
      title: "GOOGLE MAPS DOMINATOR",
      subtitle: "#1 Rank laane ka raaz",
      desc: "Apne business ko 'Near Me' searches mein sabse upar laayein. Jab customer dhoondhe, toh sabse pehle aap dikhein.",
      mock: (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 h-full shadow-lg flex flex-col">
          <div className="bg-slate-100 rounded-2xl p-4 flex items-center gap-3 mb-6">
            <Search className="text-slate-400" size={20} />
            <div className="font-mono text-emerald-600 font-bold">{searchQueries[searchStep]}_</div>
          </div>
          <div className="flex-1 space-y-4">
            <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-4 relative">
              <div className="absolute -top-3 -right-3 bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">You</div>
              <h4 className="font-black text-slate-900 text-lg">Aapka Business</h4>
              <div className="flex items-center gap-1 text-amber-400 text-sm my-1">
                <Star fill="currentColor" size={14} /><Star fill="currentColor" size={14} /><Star fill="currentColor" size={14} /><Star fill="currentColor" size={14} /><Star fill="currentColor" size={14} />
                <span className="text-slate-500 ml-1 font-medium">(4.9) • 1.2k km</span>
              </div>
              <div className="text-xs text-emerald-700 font-bold flex items-center gap-1 mt-2"><Smartphone size={12}/> 48 calls this week</div>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 opacity-50">
              <h4 className="font-bold text-slate-800">Competitor 1</h4>
              <div className="flex items-center gap-1 text-amber-400 text-sm my-1"><Star fill="currentColor" size={14} /> <span className="text-slate-400 ml-1">(3.2)</span></div>
            </div>
          </div>
        </div>
      )
    },
    reviews: {
      title: "AUTOPILOT REVIEWS",
      subtitle: "5-Star rating machine",
      desc: "Happy customers se automatically Google reviews maangein WhatsApp ke through. Bad reviews ko private mein handle karein.",
      mock: (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 h-full flex flex-col">
          <div className="text-center mb-6">
            <div className="text-5xl font-black text-slate-900">4.9</div>
            <div className="flex justify-center gap-1 text-amber-400 my-2"><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/></div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">842 Verified Reviews</div>
          </div>
          <div className="space-y-3">
            <div className="bg-emerald-50 p-3 rounded-xl flex gap-3">
              <div className="w-8 h-8 bg-emerald-200 rounded-full flex items-center justify-center font-bold text-emerald-700">R</div>
              <div>
                <div className="flex text-amber-400"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/></div>
                <div className="text-xs font-bold text-slate-800 mt-1">"Best service in the city! Highly recommended."</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    keywords: {
      title: "LOCAL KEYWORD INJECTION",
      subtitle: "City + Service targeting",
      desc: "Hum aapki profile mein wo exact words daalte hain jo log search kar rahe hain. SEO optimize karte hain taaki ranking kabhi drop na ho.",
      mock: (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 h-full">
          <div className="text-xs font-mono text-emerald-400 mb-6 flex items-center gap-2"><TrendingUp size={16}/> LIVE RANKING TRACKER</div>
          <div className="space-y-4">
            {[
              { k: "best salon near me", r: "#1", c: "text-emerald-400" },
              { k: "haircut in south delhi", r: "#2", c: "text-emerald-400" },
              { k: "bridal makeup artist", r: "#1", c: "text-emerald-400" },
              { k: "cheap parlor", r: "#8", c: "text-amber-400" }
            ].map((kw, i) => (
              <div key={i} className="flex justify-between items-center border-b border-slate-800 pb-2">
                <div className="text-slate-300 text-sm font-medium">{kw.k}</div>
                <div className={cn("font-black", kw.c)}>{kw.r}</div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    leads: {
      title: "DIRECT LEAD ROUTING",
      subtitle: "Calls sidha aapke phone pe",
      desc: "Koi third-party nahi. Customer map pe click karega aur seedha aapka phone bajega. Track every single lead.",
      mock: (
        <div className="bg-emerald-600 rounded-3xl p-6 h-full text-white flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-2xl animate-bounce">
            <Smartphone className="text-emerald-600" size={36} />
          </div>
          <div className="text-4xl font-black mb-2">+12 Calls Today</div>
          <div className="text-sm font-medium text-emerald-100">Directly from Google Maps</div>
          <div className="mt-8 bg-emerald-800/50 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" /> Routing Active
          </div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-x-hidden selection:bg-emerald-200 selection:text-emerald-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 text-white flex items-center justify-center font-black rounded-lg">L</div>
            <div className="text-xl font-black tracking-tight text-slate-900">LOCAL<span className="text-emerald-600">RANK</span></div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-emerald-600 transition-colors">How it works</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Results</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Pricing</a>
          </div>
          <button className="bg-slate-900 text-white font-bold px-6 h-10 text-xs uppercase tracking-widest rounded-full hover:bg-emerald-600 transition-colors shadow-lg">
            Get Audit
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-24 pb-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-100/50 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-widest rounded-full shadow-sm">
              <MapPin size={16} /> #1 Local SEO Agency in India
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-[1.1]">
              Aas-Paas Ke <br />
              <span className="text-emerald-600 underline decoration-emerald-200 underline-offset-8">Customers</span> Laayein.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Google Maps aur Search mein top pe rank karein. Jab koi local area mein aapki service dhoondhe, toh sirf aapka business dikhna chahiye.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="h-14 px-8 bg-slate-900 hover:bg-emerald-600 text-white font-black text-sm uppercase tracking-widest rounded-full transition-all shadow-xl flex items-center justify-center gap-3">
                Start Ranking <ArrowRight size={18} />
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-sm font-bold text-slate-500">
              <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={18}/> 100% Organic</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={18}/> No Ad Spend</div>
            </div>
          </div>

          {/* Hero Interactive Visual */}
          <div className="relative">
            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-6 shadow-2xl relative z-10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="flex gap-4 items-center mb-6 border-b border-slate-100 pb-6">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-emerald-600"><Search size={28} /></div>
                <div>
                  <div className="text-xl font-black text-slate-900">Aapka Business Name</div>
                  <div className="flex items-center gap-1 text-amber-400 text-sm mt-1">
                    <Star fill="currentColor" size={16} /> 4.9 (124 Local Reviews)
                  </div>
                </div>
              </div>
              <div className="w-full h-48 bg-slate-100 rounded-2xl mb-6 overflow-hidden relative border border-slate-200">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800" className="w-full h-full object-cover opacity-50" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(5,150,105,0.5)] animate-bounce border-4 border-white z-10"><MapPin size={24} /></div>
              </div>
              <div className="h-14 bg-emerald-50 text-emerald-700 font-black uppercase tracking-widest text-xs rounded-xl flex items-center justify-center border border-emerald-200">
                RANKING #1 IN YOUR AREA
              </div>
            </div>
            {/* Background decorative blob */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-400/20 rounded-full blur-[30px]" />
          </div>
        </div>
      </section>

      {/* ECOSYSTEM NAV */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.keys(featureData).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={cn(
                "px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-full transition-all flex items-center gap-2 shadow-sm",
                activeTab === key 
                  ? "bg-slate-900 text-white shadow-lg" 
                  : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-500"
              )}
            >
              {key === "maps" && <MapPin className="w-4 h-4" />}
              {key === "reviews" && <Star className="w-4 h-4" />}
              {key === "keywords" && <Search className="w-4 h-4" />}
              {key === "leads" && <Smartphone className="w-4 h-4" />}
              {featureData[key as keyof typeof featureData].title}
            </button>
          ))}
        </div>
      </div>

      {/* ACTIVE ECOSYSTEM DEMO */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-white border border-slate-200 rounded-[3rem] p-8 md:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="text-4xl md:text-5xl font-black leading-none text-slate-900 tracking-tight">
              {featureData[activeTab].title}
            </div>
            <div className="text-emerald-600 text-xl font-bold uppercase tracking-widest">{featureData[activeTab].subtitle}</div>
            <p className="text-slate-500 text-lg leading-relaxed font-medium">
              {featureData[activeTab].desc}
            </p>
            
            <button className="mt-8 flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-8 h-12 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-colors">
              SETUP KARWAIN <ArrowRight size={16} />
            </button>
          </div>

          <div className="h-[400px]">
            {featureData[activeTab].mock}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-slate-900 py-24 text-white text-center px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black mb-16 tracking-tight">Indian Local Businesses Ka Bharosa</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-8 rounded-3xl text-left border border-slate-700">
              <div className="flex gap-1 text-amber-400 mb-6"><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/></div>
              <p className="text-lg font-medium mb-6">"Pehle din me 2-3 calls aate the, ab LocalRank ke baad daily 15+ bookings aati hain. Best investment for my clinic."</p>
              <div className="font-bold">Dr. Sharma • Dental Clinic, Pune</div>
            </div>
            <div className="bg-slate-800 p-8 rounded-3xl text-left border border-slate-700">
              <div className="flex gap-1 text-amber-400 mb-6"><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/></div>
              <p className="text-lg font-medium mb-6">"Search me 'cafe near me' type karte hi sabse upar humara naam aata hai. Footfall 3x badh gaya hai pichle mahine."</p>
              <div className="font-bold">Rohit M. • The Brew Cafe, Delhi</div>
            </div>
            <div className="bg-slate-800 p-8 rounded-3xl text-left border border-slate-700">
              <div className="flex gap-1 text-amber-400 mb-6"><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/><Star fill="currentColor"/></div>
              <p className="text-lg font-medium mb-6">"Google My Business optimize karne ke baad mere car service center pe leads automatically aane lagi hain."</p>
              <div className="font-bold">Vikram S. • AutoCare, Mumbai</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}