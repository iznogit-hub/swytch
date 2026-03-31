"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, Target, MousePointerClick, BarChart3, ArrowRight, Zap, Users, Globe, MessageSquare, ShieldCheck, Flame, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ExpandedGrowthAdsDemo() {
  const [activeTab, setActiveTab] = useState<"meta" | "google" | "whatsapp" | "full">("meta");
  const [liveROAS, setLiveROAS] = useState(4.8);
  const [campaignsRunning, setCampaignsRunning] = useState(47);
  const [selectedCase, setSelectedCase] = useState<any>(null);

  // Live ROAS & campaigns ticker
  useEffect(() => {
    const roasInterval = setInterval(() => {
      setLiveROAS(prev => Math.max(3.2, prev + (Math.random() * 0.6 - 0.3)));
    }, 2800);
    const campInterval = setInterval(() => {
      setCampaignsRunning(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4200);
    return () => { clearInterval(roasInterval); clearInterval(campInterval); };
  }, []);

  const tabs = {
    meta: { label: "META ADS", emoji: "📘", desc: "Instagram + Facebook. Laser-targeted creatives that convert." },
    google: { label: "GOOGLE ADS", emoji: "🔍", desc: "Search + Performance Max. Bottom-funnel traffic." },
    whatsapp: { label: "WHATSAPP FLOWS", emoji: "💬", desc: "Catalog + broadcast + abandoned cart recovery." },
    full: { label: "FULL FUNNEL", emoji: "🔥", desc: "End-to-end: Awareness → Consideration → Conversion." }
  };

  const caseStudies = [
    { brand: "GlowDerma", roas: "7.4x", spend: "₹4.2L", revenue: "₹31L", type: "Meta + WhatsApp" },
    { brand: "UrbanBite", roas: "5.9x", spend: "₹2.8L", revenue: "₹16.5L", type: "Google + Meta" },
    { brand: "SleepWell", roas: "8.1x", spend: "₹1.9L", revenue: "₹15.4L", type: "WhatsApp Flows" }
  ];

  return (
    <div className="min-h-screen bg-[#070B19] text-white font-sans selection:bg-orange-500 selection:text-black overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#070B19]/95 backdrop-blur-2xl border-b border-white/10">
        <div className="max-w-screen-2xl mx-auto px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-orange-500 text-black rounded-2xl flex items-center justify-center font-black text-3xl">📈</div>
            <div className="text-3xl font-black tracking-[-1px]">GROWTH<span className="text-orange-500">_ADS</span></div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-orange-400 transition-colors">Meta Ads</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Google Ads</a>
            <a href="#" className="hover:text-orange-400 transition-colors">WhatsApp</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Academy</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white/5 px-5 h-9 rounded-3xl text-xs font-mono border border-orange-500/30">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse mr-2" />
              {campaignsRunning} CAMPAIGNS LIVE
            </div>
            <button className="bg-orange-500 text-black font-black px-8 h-10 text-sm rounded-3xl hover:scale-105 transition-all">
              BOOK STRATEGY CALL
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[600px] h-[400px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-5xl w-full relative z-10 text-center space-y-10">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-900/30 border border-blue-500/30 text-blue-400 rounded-3xl text-xs font-black uppercase tracking-widest">
            <Target size={18} /> PERFORMANCE MARKETING PROTOCOL
          </div>

          <h1 className="text-6xl md:text-[9rem] font-black tracking-[-4px] leading-[0.85] uppercase">
            VIEWS NAHI,<br/><span className="text-orange-500 italic">DIRECT SALES</span> LAAYEIN.
          </h1>

          <p className="text-xl md:text-2xl text-blue-100/70 max-w-3xl mx-auto">
            Meta, Google aur WhatsApp ads jo sirf likes nahi — actual revenue laate hain.<br />
            ROAS 4x+ guarantee. Tier-1 India focus.
          </p>

          {/* Live Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-5xl font-black text-orange-500">{liveROAS.toFixed(1)}x</div>
              <div className="text-xs font-mono uppercase tracking-widest text-blue-300">LIVE AVG ROAS</div>
            </div>
            <div>
              <div className="text-5xl font-black">{campaignsRunning}</div>
              <div className="text-xs font-mono uppercase tracking-widest text-blue-300">CAMPAIGNS RUNNING</div>
            </div>
            <div>
              <div className="text-5xl font-black text-emerald-400">₹8.4CR</div>
              <div className="text-xs font-mono uppercase tracking-widest text-blue-300">REVENUE THIS MONTH</div>
            </div>
          </div>

          <div className="pt-6">
            <button className="h-16 px-14 bg-orange-500 hover:bg-orange-400 text-black font-black text-lg uppercase tracking-widest rounded-3xl shadow-[0_0_50px_rgba(249,115,22,0.4)] flex items-center justify-center gap-4 mx-auto transition-all">
              DEPLOY YOUR AD CAMPAIGN <ArrowRight size={24} />
            </button>
            <p className="text-xs font-mono text-blue-300/60 mt-5">Retainer starts at ₹7,999/month • 14-day ROAS guarantee</p>
          </div>
        </div>
      </section>

      {/* SERVICE TABS */}
      <div className="max-w-screen-2xl mx-auto px-8 py-8 border-b border-white/10">
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.entries(tabs).map(([key, tab]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={cn(
                "px-8 py-5 text-sm font-black uppercase tracking-widest rounded-3xl flex items-center gap-3 transition-all",
                activeTab === key ? "bg-orange-500 text-black shadow-[0_0_40px_rgba(249,115,22,0.5)]" : "bg-white/5 border border-white/10 hover:border-orange-400"
              )}
            >
              <span className="text-3xl">{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ACTIVE PROTOCOL */}
      <section className="max-w-screen-2xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-5xl font-black tracking-tighter">{tabs[activeTab].label}</h2>
            <p className="text-blue-100/70 text-2xl mt-6 leading-tight">{tabs[activeTab].desc}</p>
            <button className="mt-12 flex items-center gap-3 bg-white text-black px-10 h-14 rounded-3xl font-black text-lg">
              LAUNCH THIS PROTOCOL <ArrowRight />
            </button>
          </div>
          <div className="lg:col-span-7 bg-[#0B1229] rounded-3xl p-8 text-center text-9xl min-h-[420px] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent" />
            <span className="opacity-20 text-[280px]">{tabs[activeTab].emoji}</span>
          </div>
        </div>
      </section>

      {/* STATS GRID */}
      <section className="bg-[#0B1229] py-20">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: MousePointerClick, label: "Avg. CTR", val: "3.8%", desc: "Meta + Google combined" },
              { icon: Target, label: "Audience Precision", val: "Tier-1 Only", desc: "Delhi • Mumbai • Bangalore" },
              { icon: BarChart3, label: "Monthly Revenue", val: "₹8.4 Cr", desc: "Across 47 active clients" },
              { icon: TrendingUp, label: "ROAS Guarantee", val: "4x+", desc: "Or we work free next month" }
            ].map((stat, i) => (
              <div key={i} className="bg-[#070B19] border border-blue-900/50 p-8 rounded-3xl hover:border-orange-500 transition-all group">
                <stat.icon size={28} className="text-orange-400 mb-6 group-hover:scale-110 transition-transform" />
                <div className="text-5xl font-black mb-1">{stat.val}</div>
                <div className="text-sm text-blue-300">{stat.label}</div>
                <div className="text-xs text-blue-400/60 mt-8">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <h2 className="text-4xl font-black mb-12 text-center">REAL RESULTS • REAL BRANDS</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((c, i) => (
            <div
              key={i}
              onClick={() => setSelectedCase(c)}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-orange-400 cursor-pointer transition-all"
            >
              <div className="flex justify-between">
                <div className="text-orange-400 text-sm font-bold">{c.type}</div>
                <div className="text-5xl font-black text-orange-400">{c.roas}</div>
              </div>
              <div className="text-3xl font-black mt-6">{c.brand}</div>
              <div className="text-xs text-blue-300/70 mt-8 flex justify-between">
                <span>SPEND • ₹{c.spend}</span>
                <span>REVENUE • ₹{c.revenue}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#0B1229] py-20">
        <div className="max-w-screen-2xl mx-auto px-8 grid md:grid-cols-3 gap-8">
          {[
            { quote: "ROAS 7.4x in first 30 days. GlowDerma ka sales 4x ho gaya.", name: "Riya Sharma", brand: "GlowDerma" },
            { quote: "WhatsApp Flows ne abandoned carts ko 68% recover kiya. Unreal.", name: "Arjun Patel", brand: "UrbanBite" },
            { quote: "Meta + Google dono pe 5.9x ROAS. Best agency in India right now.", name: "Neha Kapoor", brand: "SleepWell" }
          ].map((t, i) => (
            <div key={i} className="bg-black/40 border border-white/10 p-8 rounded-3xl">
              <p className="italic text-xl">“{t.quote}”</p>
              <div className="mt-12 flex items-center gap-4">
                <div className="w-9 h-9 bg-orange-500/20 rounded-2xl flex items-center justify-center text-xl">👑</div>
                <div>
                  <div className="font-black">{t.name}</div>
                  <div className="text-xs text-orange-300">{t.brand}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="py-24 bg-gradient-to-b from-transparent to-black text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-6xl font-black tracking-tighter">Apna business scale karna chahte ho?</h2>
          <p className="mt-6 text-blue-200 text-2xl">First 14 days mein ROAS guarantee. No results = next month free.</p>
          <button className="mt-14 bg-orange-500 text-black font-black text-2xl px-16 h-20 rounded-3xl flex items-center justify-center gap-6 mx-auto hover:scale-105 transition-all">
            START 4X GROWTH TODAY <Zap size={32} />
          </button>
        </div>
      </div>

      <footer className="py-12 text-center text-xs font-mono text-blue-300/60 border-t border-white/10">
        © GROWTH_ADS • PERFORMANCE MARKETING PROTOCOL • INDIA 2026
      </footer>

      {/* CASE MODAL */}
      {selectedCase && (
        <div onClick={() => setSelectedCase(null)} className="fixed inset-0 bg-black/90 flex items-center justify-center z-[9999] p-4">
          <div onClick={e => e.stopPropagation()} className="bg-[#0B1229] max-w-md w-full rounded-3xl p-8">
            <div className="text-6xl mb-6">📈</div>
            <h3 className="text-4xl font-black">{selectedCase.brand}</h3>
            <div className="text-orange-400 text-7xl font-black mt-6">{selectedCase.roas}</div>
            <div className="text-blue-300 text-sm mt-2">RETURN ON AD SPEND</div>
            <div className="mt-12 grid grid-cols-2 gap-4 text-sm">
              <div>SPEND<br/><span className="text-4xl font-black">₹{selectedCase.spend}</span></div>
              <div>REVENUE<br/><span className="text-4xl font-black">₹{selectedCase.revenue}</span></div>
            </div>
            <button className="mt-12 w-full bg-orange-500 text-black h-14 font-black">REPLICATE THIS CAMPAIGN</button>
          </div>
        </div>
      )}
    </div>
  );
}