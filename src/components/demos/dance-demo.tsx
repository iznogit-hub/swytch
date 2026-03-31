"use client";

import React, { useState, useEffect } from "react";
import { Users, Camera, Zap, Play, MapPin, Calendar, Star, Flame, Trophy, Heart, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ExpandedDanceDemo() {
  const [activeTab, setActiveTab] = useState<"wedding" | "fest" | "kpop" | "corporate">("wedding");
  const [liveDancers, setLiveDancers] = useState(14);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  // Live dancer counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveDancers(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const tabs = {
    wedding: { label: "Wedding Choreo", emoji: "💍", desc: "Sangeet, baraat, reception — full custom routine in 7 days" },
    fest: { label: "College Fests", emoji: "🎤", desc: "Flash mobs, main stage, crowd hype in 48 hours" },
    kpop: { label: "K-Pop Covers", emoji: "🇰🇷", desc: "Exact idol choreography + Indian twist" },
    corporate: { label: "Corporate Events", emoji: "🏢", desc: "Team building dance, product launch energy" }
  };

  const latestCovers = [
    { title: "NewJeans - Super Shy", location: "Delhi NCR", views: "2.4M", thumbnail: "🪩", duration: "3:12" },
    { title: "Stray Kids - LALALALA", location: "Mumbai", views: "1.8M", thumbnail: "🔥", duration: "2:58" },
    { title: "Blackpink - Pink Venom", location: "Bangalore", views: "3.1M", thumbnail: "💖", duration: "4:01" }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-2xl border-b border-white/10">
        <div className="max-w-screen-2xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-violet-500 rounded-2xl flex items-center justify-center text-3xl rotate-12">🌑</div>
            <div className="text-4xl font-black tracking-[-2px] italic">ECLIPSE<span className="text-pink-500">_CREW</span></div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            <a href="#" className="hover:text-pink-500 transition-colors">The Crew</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Latest Drops</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Book Us</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Merch</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-3xl px-5 h-10 text-xs font-mono">
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse mr-2" />
              {liveDancers} DANCERS LIVE
            </div>
            <button className="bg-pink-600 text-black font-black px-8 h-10 rounded-3xl text-sm uppercase tracking-widest hover:scale-105 transition-all">
              JOIN THE CREW
            </button>
          </div>
        </div>
      </nav>

      {/* HERO STAGE */}
      <section className="min-h-[100svh] flex flex-col justify-between p-6 md:p-12 relative overflow-hidden">
        {/* Stage Lighting + Grain */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-900/60 via-black to-violet-900/60" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />
          <div className="absolute top-[-20%] left-[-20%] w-[70%] h-[70%] bg-pink-600/30 blur-[180px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-15%] right-[-15%] w-[60%] h-[60%] bg-violet-600/30 blur-[160px] rounded-full animate-pulse delay-700" />
        </div>

        <header className="relative z-10 flex justify-between items-start">
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic leading-none">ECLIPSE<br/><span className="text-pink-500">_CREW</span></h1>
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-neutral-400">Delhi • Mumbai • Global Stage</p>
          </div>
          <div className="flex gap-3">
            <div className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/10 hover:bg-pink-600 transition-all">
              <Users size={22} />
            </div>
            <div className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/10 hover:bg-pink-600 transition-all">
              <Camera size={22} />
            </div>
          </div>
        </header>

        <div className="relative z-10 my-auto max-w-3xl">
          <div className="inline-flex items-center gap-3 bg-pink-600 text-black px-6 py-2 rounded-3xl text-xs font-black uppercase tracking-[1px] shadow-[0_0_40px_rgba(236,72,153,0.6)]">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-black"></span>
            </span>
            NEW DROP: K-POP FEST 2026
          </div>

          <h2 className="text-7xl md:text-[9rem] font-black tracking-[-4px] leading-[0.75] uppercase italic drop-shadow-2xl">
            MOVE<br/>OR<span className="text-pink-600">_</span>DIE.
          </h2>

          <p className="max-w-lg text-zinc-300 text-2xl font-medium leading-tight mt-6">
            Wedding sangeet, college fests, K-Pop covers, corporate launches.<br />
            Hum stage pe aag lagate hain. No backup dancers. Only fire.
          </p>

          <div className="flex flex-col md:flex-row gap-6 mt-12">
            <button className="h-16 px-12 bg-pink-600 hover:bg-white hover:text-black text-white font-black text-base uppercase tracking-widest rounded-3xl shadow-[0_25px_60px_rgba(236,72,153,0.4)] transition-all flex items-center gap-4">
              BOOK THE CREW <ArrowRight size={24} />
            </button>
            <button className="h-16 px-12 border-2 border-white/30 hover:border-pink-500 text-white font-black text-base uppercase tracking-widest rounded-3xl backdrop-blur-sm transition-all flex items-center gap-4">
              <Zap size={22} className="text-pink-400" /> WATCH LATEST COVERS
            </button>
          </div>
        </div>

        <div className="relative z-10 flex justify-center gap-8 text-xs font-mono uppercase tracking-widest opacity-60">
          <div className="flex items-center gap-2"><MapPin size={16} /> Delhi • Mumbai</div>
          <div className="flex items-center gap-2"><Flame size={16} /> 47 shows this month</div>
          <div className="flex items-center gap-2"><Trophy size={16} /> 12× National Winners</div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 flex flex-col items-center gap-2 text-xs font-mono tracking-widest opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-pink-400 to-transparent" />
          SCROLL FOR THE STAGE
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
                "px-8 py-4 text-sm font-black uppercase tracking-widest rounded-3xl flex items-center gap-3 transition-all",
                activeTab === key ? "bg-pink-600 text-black shadow-[0_0_40px_rgba(236,72,153,0.5)]" : "bg-white/5 border border-white/10 hover:border-pink-500"
              )}
            >
              <span className="text-2xl">{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ACTIVE SERVICE SHOWCASE */}
      <section className="max-w-screen-2xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h3 className="text-pink-500 text-sm font-black uppercase tracking-widest mb-3">THIS WEEK’S FOCUS</h3>
            <h2 className="text-6xl font-black uppercase italic tracking-[-2px]">{tabs[activeTab].label}</h2>
            <p className="text-zinc-400 text-2xl mt-6 leading-tight">{tabs[activeTab].desc}</p>
            <button className="mt-12 px-10 h-14 bg-white text-black font-black uppercase rounded-3xl flex items-center gap-3 hover:scale-105 transition-all">
              LET’S CREATE MAGIC <ArrowRight />
            </button>
          </div>

          <div className="lg:col-span-7 bg-neutral-900 rounded-3xl p-8 flex items-center justify-center text-8xl min-h-[420px] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent" />
            <div className="text-[180px] opacity-30 animate-pulse">{tabs[activeTab].emoji}</div>
            <div className="absolute bottom-8 left-8 text-xs font-mono bg-black/70 px-6 py-3 rounded-3xl backdrop-blur">
              18 dancers • 4 choreographers • Ready in 7 days
            </div>
          </div>
        </div>
      </section>

      {/* LATEST COVERS / DROPS */}
      <section className="bg-neutral-950 py-20">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl font-black uppercase italic">Latest Stage Fire</h2>
            <button className="text-pink-500 text-sm flex items-center gap-2 font-black uppercase">View all drops →</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestCovers.map((cover, i) => (
              <div
                key={i}
                onClick={() => setSelectedVideo(cover)}
                className="group bg-black rounded-3xl overflow-hidden border border-white/10 hover:border-pink-500 transition-all cursor-pointer"
              >
                <div className="aspect-video bg-neutral-900 flex items-center justify-center text-8xl relative">
                  {cover.thumbnail}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={64} className="text-pink-500 drop-shadow-2xl" />
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 text-xs font-mono px-3 py-1 rounded-3xl">{cover.duration}</div>
                </div>
                <div className="p-6">
                  <h4 className="font-black text-xl">{cover.title}</h4>
                  <div className="flex justify-between text-xs text-neutral-400 mt-4 font-mono">
                    <div>{cover.location}</div>
                    <div>{cover.views} views</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE CREW */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <h2 className="text-center text-4xl font-black uppercase italic mb-16">Meet the Eclipse Crew</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Riya Malhotra", role: "Lead Choreographer", city: "Delhi", emoji: "👑" },
            { name: "Arjun Rao", role: "K-Pop Specialist", city: "Mumbai", emoji: "🇰🇷" },
            { name: "Zara Khan", role: "Wedding Queen", city: "Bangalore", emoji: "💍" },
            { name: "Vihaan Singh", role: "Energy Director", city: "Delhi", emoji: "🔥" }
          ].map((dancer, i) => (
            <div key={i} className="bg-neutral-900 rounded-3xl p-6 text-center group hover:-translate-y-2 transition-all">
              <div className="text-7xl mb-6 transition-transform group-hover:scale-110">{dancer.emoji}</div>
              <h4 className="font-black text-2xl">{dancer.name}</h4>
              <p className="text-pink-400 text-sm">{dancer.role}</p>
              <p className="text-xs text-neutral-400 mt-8">{dancer.city}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-neutral-900 py-20">
        <div className="max-w-screen-2xl mx-auto px-8 grid md:grid-cols-3 gap-8">
          {[
            { quote: "Meri wedding sangeet pe pura hall khada ho gaya tha! Best investment ever.", client: "Anika Sharma, Bride, Gurgaon" },
            { quote: "College fest ka main stage pe 5000 log ne saath mein dance kiya. Unreal energy.", client: "IIT Delhi Cultural Fest 2025" },
            { quote: "K-Pop cover viral ho gaya 3 din mein. 1M+ views in 48 hours.", client: "Viral Creator @dancewithzara" }
          ].map((t, i) => (
            <div key={i} className="bg-black p-8 rounded-3xl">
              <div className="text-pink-500 text-6xl mb-6">“</div>
              <p className="italic text-xl leading-relaxed">{t.quote}</p>
              <div className="mt-12 text-sm font-medium">{t.client}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="bg-gradient-to-b from-transparent to-black py-24 text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-6xl font-black uppercase italic tracking-[-2px]">Stage ready in 7 days.</h2>
          <p className="text-xl text-neutral-400 mt-6">Whether it’s your wedding, college fest or next viral cover — we got you.</p>
          <button className="mt-14 bg-pink-600 text-black font-black text-2xl uppercase tracking-widest px-16 h-20 rounded-3xl inline-flex items-center gap-6 hover:scale-105 transition-all">
            BOOK THE CREW TODAY <Flame size={32} />
          </button>
        </div>
      </div>

      <footer className="border-t border-white/10 py-12 text-center text-xs font-mono text-neutral-400">
        © ECLIPSE CREW 2026 • Delhi • Mumbai • Global • MOVE OR DIE
      </footer>

      {/* VIDEO MODAL */}
      {selectedVideo && (
        <div onClick={() => setSelectedVideo(null)} className="fixed inset-0 bg-black/90 flex items-center justify-center z-[9999] p-4">
          <div onClick={e => e.stopPropagation()} className="max-w-2xl w-full bg-neutral-900 rounded-3xl overflow-hidden">
            <div className="aspect-video bg-black flex items-center justify-center text-9xl relative">
              {selectedVideo.thumbnail}
              <Play size={120} className="absolute text-pink-500 drop-shadow-2xl" />
            </div>
            <div className="p-8">
              <h3 className="font-black text-3xl">{selectedVideo.title}</h3>
              <div className="flex justify-between text-sm text-neutral-400 mt-2">
                <span>{selectedVideo.location}</span>
                <span>{selectedVideo.views} views • {selectedVideo.duration}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}