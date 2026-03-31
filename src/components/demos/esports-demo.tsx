"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Target, Users, Trophy, Zap, Play, Calendar, MapPin, Flame, Star, ArrowRight, Sword } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ExpandedEsportsDemo() {
  const [activeGame, setActiveGame] = useState<"valorant" | "bgmi" | "freefire">("valorant");
  const [liveViewers, setLiveViewers] = useState(18420);
  const [selectedMatch, setSelectedMatch] = useState<any>(null);

  // Live viewer counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => prev + Math.floor(Math.random() * 420) + 80);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const games = {
    valorant: { label: "VALORANT", emoji: "🔥", rosterSize: 8, winRate: "84%" },
    bgmi: { label: "BGMI", emoji: "🪖", rosterSize: 12, winRate: "77%" },
    freefire: { label: "FREE FIRE", emoji: "⚔️", rosterSize: 6, winRate: "91%" }
  };

  const roster = [
    { name: "VULKAN•KRAKEN", role: "Duelist / IGL", flag: "🇮🇳", kd: "1.84" },
    { name: "VULKAN•RAIJIN", role: "Controller", flag: "🇮🇳", kd: "1.62" },
    { name: "VULKAN•PHOENIX", role: "Initiator", flag: "🇮🇳", kd: "1.91" },
    { name: "VULKAN•SHADOW", role: "Sentinel", flag: "🇮🇳", kd: "1.33" }
  ];

  const upcomingMatches = [
    { team: "VULKAN vs GIANTS", game: "Valorant", time: "18:00 IST", prize: "₹2,40,000" },
    { team: "VULKAN vs GODL", game: "BGMI", time: "20:30 IST", prize: "₹1,80,000" },
    { team: "VULKAN vs SOUL", game: "Free Fire", time: "Tomorrow", prize: "₹3,00,000" }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-black uppercase italic overflow-x-hidden selection:bg-red-600 selection:text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-red-600/30">
        <div className="max-w-screen-2xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-red-600 flex items-center justify-center text-4xl rounded-2xl rotate-12">🔥</div>
            <div className="text-4xl tracking-[-2px]">VULKAN<span className="text-red-600">ESPORTS</span></div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm tracking-widest">
            <a href="#" className="hover:text-red-500 transition-colors">ROSTER</a>
            <a href="#" className="hover:text-red-500 transition-colors">ACADEMY</a>
            <a href="#" className="hover:text-red-500 transition-colors">TOURNAMENTS</a>
            <a href="#" className="hover:text-red-500 transition-colors">MERCH</a>
            <a href="#" className="hover:text-red-500 transition-colors">LIVE</a>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center bg-white/5 border border-red-600/30 px-5 h-10 rounded-3xl text-xs font-mono">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse mr-2" />
              {liveViewers.toLocaleString()} WATCHING LIVE
            </div>
            <button className="bg-red-600 text-black px-8 h-10 text-sm font-black tracking-widest rounded-none hover:scale-105 transition-all">
              JOIN ACADEMY
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 relative overflow-hidden border-b-2 border-red-600/30">
        {/* Background Grid + Scanlines + Lighting */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-tr from-red-950/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-[-30%] left-[-20%] w-[80%] h-[80%] bg-red-600/20 blur-[200px] rounded-full animate-pulse" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16 border-l-8 border-red-600 pl-6 md:pl-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-2 bg-red-600 text-black text-xs font-black tracking-widest">
                <div className="w-2 h-2 bg-black rounded-full animate-ping" />
                STATUS: IN TOURNAMENT • VCT PACIFIC QUALIFIERS
              </div>
              <h1 className="text-7xl md:text-[12rem] tracking-[-6px] leading-[0.75] drop-shadow-2xl">
                VULKAN<br/><span className="text-red-600">ESPORTS</span>
              </h1>
              <p className="text-sm md:text-base font-mono tracking-[0.5em] text-neutral-400">
                ASIA-PACIFIC CHAMPIONS • VALORANT • BGMI • FREE FIRE
              </p>
            </div>

            <div className="grid grid-cols-3 gap-12 text-right">
              <div>
                <div className="text-neutral-400 text-xs mb-1 font-mono">CURRENT RANK</div>
                <div className="text-6xl text-red-600">RADIANT</div>
              </div>
              <div>
                <div className="text-neutral-400 text-xs mb-1 font-mono">WIN RATE</div>
                <div className="text-6xl">82.4%</div>
              </div>
              <div>
                <div className="text-neutral-400 text-xs mb-1 font-mono">TROPHIES</div>
                <div className="text-6xl text-red-600">14</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="h-16 px-14 bg-red-600 hover:bg-white hover:text-black text-white font-black text-lg tracking-widest transition-all flex items-center justify-center gap-4 shadow-[0_0_40px_rgba(220,38,38,0.5)]">
              <Target size={24} /> ACADEMY JOIN KARO
            </button>
            <button className="h-16 px-14 border-2 border-white/30 hover:border-red-500 text-white font-black text-lg tracking-widest transition-all flex items-center gap-4">
              <Zap size={24} className="text-red-500" /> LIVE MATCH STREAM
            </button>
          </div>
        </div>

        {/* LIVE MATCH TICKER */}
        <div className="absolute bottom-0 left-0 right-0 bg-red-600 text-black py-5 border-y-4 border-black overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap font-black text-2xl gap-16 items-center">
            <div>VULKAN 2 - 0 GIANTS • VALORANT</div>
            <div className="w-4 h-4 bg-black rounded-full animate-ping" />
            <div>UPCOMING: VULKAN vs SOUL • BGMI • 20:30 IST</div>
            <div className="w-4 h-4 bg-black rounded-full animate-ping" />
            <div>NEW ROSTER ANNOUNCED • KRAKEN JOINED</div>
            <div className="w-4 h-4 bg-black rounded-full animate-ping" />
            <div>VULKAN 2 - 0 GIANTS • VALORANT</div>
            <div className="w-4 h-4 bg-black rounded-full animate-ping" />
            <div>UPCOMING: VULKAN vs SOUL • BGMI • 20:30 IST</div>
          </div>
        </div>
      </section>

      {/* GAME TABS */}
      <div className="max-w-screen-2xl mx-auto px-8 py-8 border-b border-white/10">
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.entries(games).map(([key, game]) => (
            <button
              key={key}
              onClick={() => setActiveGame(key as any)}
              className={cn(
                "px-10 py-5 text-xl font-black tracking-widest rounded-none flex items-center gap-4 transition-all",
                activeGame === key ? "bg-red-600 text-black shadow-[0_0_40px_rgba(220,38,38,0.6)]" : "bg-white/5 border border-white/10 hover:border-red-500"
              )}
            >
              <span className="text-4xl">{game.emoji}</span>
              {game.label}
            </button>
          ))}
        </div>
      </div>

      {/* CURRENT ROSTER + STATS */}
      <section className="max-w-screen-2xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="text-red-600 text-sm font-black tracking-widest mb-3">CURRENT ROSTER • {games[activeGame].label}</div>
            <h2 className="text-6xl font-black tracking-tighter">THE KILLERS</h2>
            <p className="text-neutral-400 mt-6 text-2xl">Win rate {games[activeGame].winRate} • {games[activeGame].rosterSize} players ready</p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {roster.map((player, i) => (
                <div key={i} className="bg-neutral-900 p-6 rounded-none border border-red-600/30 hover:border-red-600 transition-all group">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-2xl">{player.name}</div>
                      <div className="text-red-400 text-sm">{player.role}</div>
                    </div>
                    <div className="text-4xl">{player.flag}</div>
                  </div>
                  <div className="mt-8 flex justify-between text-xs">
                    <div className="font-mono">K/D</div>
                    <div className="text-4xl font-black text-red-500">{player.kd}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING MATCHES */}
      <section className="bg-neutral-950 py-20">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-4xl font-black mb-12">UPCOMING WARS</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {upcomingMatches.map((match, i) => (
              <div
                key={i}
                onClick={() => setSelectedMatch(match)}
                className="bg-black border border-red-600/20 hover:border-red-600 p-8 rounded-none cursor-pointer transition-all"
              >
                <div className="flex justify-between items-center text-sm mb-8">
                  <div className="font-mono text-red-500">{match.game}</div>
                  <div className="font-mono">{match.time}</div>
                </div>
                <div className="text-4xl font-black">{match.team}</div>
                <div className="mt-12 flex justify-between">
                  <div className="text-red-600 text-4xl">₹{match.prize}</div>
                  <button className="px-8 bg-red-600 text-black h-12 text-sm font-black">WATCH LIVE</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMY CTA */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20 bg-gradient-to-r from-red-950/30 to-transparent">
        <div className="max-w-2xl">
          <div className="text-red-600 text-xs tracking-widest font-black mb-4">VULKAN ACADEMY</div>
          <h2 className="text-6xl font-black leading-none">NEXT GEN PROS START HERE</h2>
          <p className="text-xl text-neutral-300 mt-8">Free tryouts every weekend. Top 5 get full roster contract + ₹50,000 stipend.</p>
          <button className="mt-12 h-16 px-16 bg-red-600 text-black font-black text-2xl tracking-widest flex items-center gap-6 hover:scale-105 transition-all">
            APPLY NOW <Sword size={32} />
          </button>
        </div>
      </section>

      {/* MERCH + FINAL CTA */}
      <div className="bg-black py-20 text-center border-t border-red-600/30">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-6xl font-black">NEW MERCH DROP LIVE</h2>
          <p className="text-red-400 text-2xl mt-4">Limited “VULKAN INFERNO” hoodies &amp; jerseys</p>
          <button className="mt-12 bg-white text-black px-16 h-20 text-3xl font-black flex items-center justify-center gap-6 mx-auto rounded-none hover:bg-red-600 hover:text-white transition-all">
            SHOP THE DROP <Flame size={36} />
          </button>
        </div>
      </div>

      <footer className="py-12 text-center text-xs font-mono text-neutral-500 border-t border-red-600/20">
        © VULKAN ESPORTS 2026 • ASIA-PACIFIC DOMINATION • MOVE OR GET ELIMINATED
      </footer>

      {/* MATCH MODAL */}
      {selectedMatch && (
        <div onClick={() => setSelectedMatch(null)} className="fixed inset-0 bg-black/90 flex items-center justify-center z-[9999] p-6">
          <div onClick={e => e.stopPropagation()} className="max-w-lg w-full bg-neutral-900 p-8 text-center rounded-none">
            <div className="text-6xl mb-6">🔥</div>
            <h3 className="text-4xl font-black">{selectedMatch.team}</h3>
            <div className="text-red-400 mt-2">{selectedMatch.game} • {selectedMatch.time}</div>
            <div className="mt-12 text-5xl font-black text-red-600">₹{selectedMatch.prize}</div>
            <button className="mt-12 w-full h-16 bg-red-600 text-black text-xl font-black">JOIN THE WATCH PARTY</button>
          </div>
        </div>
      )}
    </div>
  );
}