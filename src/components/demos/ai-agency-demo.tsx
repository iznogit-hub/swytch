"use client";

import React, { useState, useEffect } from "react";
import { Terminal as TermIcon, Zap, Users, MessageSquare, BarChart3, Globe, Phone, MessageCircle, Instagram, ArrowRight, CheckCircle2, Play, Cpu, Shield, Flame, Trophy, Star, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ExpandedAIAgencyDemo() {
  const [terminalStep, setTerminalStep] = useState(0);
  const [liveLeads, setLiveLeads] = useState(1428);
  const [activeTab, setActiveTab] = useState<"lead" | "sales" | "support" | "crm" | "local">("lead");

  const steps = [
    "> SCRAPER INITIALIZE HO RAHA HAI... 1428 leads found",
    "> B2B LEADS EXTRACT HO RAHI HAIN... Zomato + IndiaMart + JustDial",
    "> LOCAL LLM (Hinglish) TRAIN HO RAHA HAI...",
    "> WHATSAPP + INSTAGRAM AGENTS DEPLOYED. SALES CHALU.",
    "> AUTO-REPLY + FOMO MESSAGES bhej rahe hain...",
    "> PAYMENT LINKS + UPI INTENT TRIGGERED!"
  ];

  // Live counter for leads
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveLeads(prev => prev + Math.floor(Math.random() * 47) + 12);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  // Terminal cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setTerminalStep((prev) => (prev + 1) % steps.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const ecosystemData = {
    lead: {
      title: "LEAD GEN ENGINE",
      subtitle: "India ka sabse tez scraper",
      desc: "JustDial, IndiaMart, Zomato, Google Maps, Facebook Groups — sab scrape karo. 10,000+ leads roz.",
      mock: (
        <div className="bg-black border border-[#00ff41]/30 rounded-2xl p-5 h-full flex flex-col">
          <div className="flex justify-between mb-4 text-xs font-mono">
            <span className="text-[#00ff41]">LIVE SCRAPE • Delhi NCR</span>
            <span className="text-white/70">4,872 leads today</span>
          </div>
          <div className="space-y-3 flex-1 overflow-auto text-sm">
            {["Kirana Store - Rohini", "Salon - Greater Kailash", "Gym - South Ex", "CA Firm - Connaught Place", "D2C Brand - Gurgaon"].map((lead, i) => (
              <div key={i} className="flex items-center gap-3 bg-neutral-900 p-3 rounded-xl">
                <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></div>
                <div className="flex-1 font-medium text-white text-sm">{lead}</div>
                <div className="text-xs text-[#00ff41] font-mono">+91 98XXXXXX</div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    sales: {
      title: "AUTONOMOUS SALES AGENTS",
      subtitle: "WhatsApp + Instagram pe non-stop baat",
      desc: "Cold DMs, voice notes, FOMO offers, payment links — sab AI khud handle karta hai.",
      mock: (
        <div className="bg-black border border-[#00ff41]/30 rounded-2xl p-5 h-full flex flex-col">
          <div className="text-xs font-mono mb-3 text-[#00ff41] flex items-center gap-2">
            <MessageCircle className="w-4 h-4" /> WHATSAPP BROADCAST LIVE
          </div>
          <div className="flex-1 space-y-4">
            <div className="flex gap-3">
              <div className="bg-[#00ff41]/10 text-[#00ff41] text-xs px-4 py-2 rounded-2xl flex-1">Bhai aaj last day hai 40% off pe!</div>
              <div className="text-xs text-white/60 font-mono self-end">09:41</div>
            </div>
            <div className="flex gap-3">
              <div className="bg-neutral-800 text-white text-xs px-4 py-2 rounded-2xl flex-1">Payment link bhej diya — UPI instant</div>
              <div className="text-xs text-white/60 font-mono self-end">09:42</div>
            </div>
          </div>
          <div className="text-center text-[10px] text-white/40 mt-4">4 agents active • 87 messages sent today</div>
        </div>
      )
    },
    support: {
      title: "24×7 AI SUPPORT DESK",
      subtitle: "Hinglish mein baat karega",
      desc: "Customer poochta hai — AI turant reply. Refund, tracking, complaint sab handle.",
      mock: (
        <div className="bg-black border border-[#00ff41]/30 rounded-2xl p-5 h-full flex flex-col">
          <div className="flex justify-between text-xs mb-4">
            <span className="text-[#00ff41]">AI SUPPORT • LIVE</span>
            <span className="font-mono text-white">98% resolution rate</span>
          </div>
          <div className="flex-1 space-y-6 text-sm">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-neutral-700 rounded-2xl flex items-center justify-center text-xs font-bold">C</div>
              <div>
                <div className="text-white text-xs">Customer:</div>
                <div className="text-white/80">Mera order kahan hai bhai?</div>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <div className="max-w-[70%]">
                <div className="bg-[#00ff41]/10 text-[#00ff41] text-xs px-4 py-2 rounded-3xl">Bilkul bhai! Tracking link bhej raha hoon →</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    crm: {
      title: "SMART CRM + PIPELINE",
      subtitle: "Sab kuch ek jagah",
      desc: "Leads → Sales → Support → Repeat. AI khud follow-up karta hai.",
      mock: (
        <div className="bg-black border border-[#00ff41]/30 rounded-2xl p-5 h-full">
          <div className="flex items-center justify-between mb-6">
            <div className="text-xs font-mono text-white">PIPELINE • 42 deals active</div>
            <div className="flex gap-1">
              <div className="px-3 py-1 bg-emerald-400/10 text-emerald-400 text-xs rounded-2xl">₹4.8 Lakh today</div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="bg-neutral-900 p-3 rounded-2xl text-center">
              <div className="text-emerald-400">New</div>
              <div className="text-3xl font-black text-white mt-1">18</div>
            </div>
            <div className="bg-neutral-900 p-3 rounded-2xl text-center">
              <div className="text-amber-400">Contacted</div>
              <div className="text-3xl font-black text-white mt-1">14</div>
            </div>
            <div className="bg-neutral-900 p-3 rounded-2xl text-center">
              <div className="text-blue-400">Negotiation</div>
              <div className="text-3xl font-black text-white mt-1">7</div>
            </div>
            <div className="bg-neutral-900 p-3 rounded-2xl text-center">
              <div className="text-[#00ff41]">Closed Won</div>
              <div className="text-3xl font-black text-white mt-1">3</div>
            </div>
          </div>
        </div>
      )
    },
    local: {
      title: "LOCAL BUSINESS SUITE",
      subtitle: "Kirana, Salon, Cafe ke liye bana",
      desc: "WhatsApp loyalty, menu QR, auto offers — sab ready-to-deploy.",
      mock: (
        <div className="bg-black border border-[#00ff41]/30 rounded-2xl p-5 h-full flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-[#00ff41] to-cyan-400 rounded-3xl flex items-center justify-center text-4xl mb-6">🛒</div>
          <div className="text-white font-black text-2xl">Cafe Loyalty</div>
          <div className="text-[#00ff41] text-xs tracking-widest mt-2">+187 customers this week</div>
          <div className="mt-8 text-xs font-mono bg-neutral-900 px-6 py-3 rounded-3xl">QR code scan → 10% off next visit</div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-[#020502] text-[#00ff41] font-mono overflow-x-hidden selection:bg-[#00ff41] selection:text-black">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-xl border-b border-[#00ff41]/20">
        <div className="max-w-screen-2xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#00ff41] text-black flex items-center justify-center font-black text-3xl rounded-2xl rotate-12">AI</div>
            <div className="text-3xl font-black text-white tracking-[-2px]">AGENTRA</div>
            <span className="text-xs bg-[#00ff41]/10 text-[#00ff41] px-3 py-1 rounded-3xl">Bharat Edition</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
            <a href="#" className="hover:text-white transition-colors">Lead Engine</a>
            <a href="#" className="hover:text-white transition-colors">Sales Agents</a>
            <a href="#" className="hover:text-white transition-colors">Support Desk</a>
            <a href="#" className="hover:text-white transition-colors">Local Suite</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center text-xs bg-neutral-900 px-4 h-9 rounded-3xl border border-[#00ff41]/30">
              <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse mr-2"></div>
              187 agents online
            </div>
            <button className="bg-[#00ff41] text-black font-black px-8 h-9 text-xs rounded-3xl hover:scale-105 transition-all">
              START FREE TRIAL
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden border-b border-[#00ff41]/10">
        {/* Matrix Rain Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:40px_40px] animate-[matrix_8s_linear_infinite]" />
        
        <div className="max-w-7xl w-full bg-black border-2 border-[#00ff41]/30 p-8 md:p-16 relative z-10 rounded-3xl shadow-[0_0_80px_-10px] shadow-[#00ff41]">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#00ff41] to-transparent" />

          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left content */}
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[2px] bg-[#00ff41]/10 border border-[#00ff41] px-6 h-9 rounded-3xl">
                🔥 INDIA KA SABSE TEZ AI AGENCY
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-[-3px]">
                HUMAN LIMITS<br />
                <span className="text-[#00ff41]">KHATAM.</span>
              </h1>

              <p className="max-w-lg text-xl text-neutral-400 leading-tight">
                Autonomous AI agents jo aapke liye leads nikaalte hain, WhatsApp pe baat karte hain, support dete hain aur sales close karte hain. 24×7. Zero chhutti.
              </p>

              {/* Trust signals */}
              <div className="flex items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-[#00ff41]" />
                  <span>Used by 487 Indian businesses</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="text-[#00ff41]" />
                  <span>₹3.2 Cr+ revenue generated last month</span>
                </div>
              </div>

              {/* CTA Form */}
              <div className="bg-neutral-900/70 backdrop-blur-2xl border border-[#00ff41]/20 p-8 rounded-3xl max-w-lg">
                <div className="text-white font-bold text-lg mb-4">Apna business AI se automate karo</div>
                <input 
                  type="text" 
                  placeholder="Aapki website ya Instagram link daalo" 
                  className="w-full bg-black border border-white/10 focus:border-[#00ff41] outline-none px-6 py-6 text-white placeholder:text-neutral-500 rounded-2xl text-sm"
                />
                <button className="mt-6 w-full h-16 bg-[#00ff41] text-black font-black text-lg tracking-widest flex items-center justify-center gap-3 hover:gap-5 transition-all rounded-2xl">
                  FREE AUDIT BOOK KAREIN 
                  <ArrowRight className="w-6 h-6" />
                </button>
                <p className="text-center text-[10px] text-neutral-500 mt-4">Zero cost • 2 minute mein report</p>
              </div>
            </div>

            {/* Right visual */}
            <div className="flex-1 w-full max-w-md lg:max-w-none">
              <div className="bg-neutral-950 border border-[#00ff41]/30 rounded-3xl p-6 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex gap-2">
                    <div className="px-4 py-2 bg-black text-[#00ff41] text-xs font-bold rounded-3xl flex items-center">LIVE</div>
                    <div className="px-4 py-2 bg-black text-white text-xs font-bold rounded-3xl flex items-center">AGENTRA v2.4</div>
                  </div>
                  <div className="text-xs font-mono text-white/60">Delhi • {liveLeads} leads scanning...</div>
                </div>

                {/* Live Terminal inside hero */}
                <div className="bg-black rounded-2xl p-6 font-mono text-xs leading-relaxed h-72 flex flex-col justify-end overflow-hidden border border-[#00ff41]/10">
                  {steps.map((step, i) => (
                    <div 
                      key={i}
                      className={cn(
                        "transition-all duration-700 mb-3",
                        i === terminalStep 
                          ? "text-[#00ff41] opacity-100 translate-x-3 font-bold" 
                          : "text-[#00ff41]/30 opacity-40"
                      )}
                    >
                      {step}
                    </div>
                  ))}
                  <div className="text-[#00ff41] animate-pulse text-xl leading-none">_</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ECOSYSTEM NAV */}
      <div className="max-w-screen-2xl mx-auto px-8 py-6 border-b border-[#00ff41]/10">
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.keys(ecosystemData).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={cn(
                "px-8 py-4 text-sm font-black uppercase tracking-widest rounded-3xl transition-all flex items-center gap-2",
                activeTab === key 
                  ? "bg-[#00ff41] text-black shadow-[0_0_30px_-10px] shadow-[#00ff41]" 
                  : "bg-black border border-[#00ff41]/20 hover:border-[#00ff41]"
              )}
            >
              {key === "lead" && <Zap className="w-4 h-4" />}
              {key === "sales" && <MessageSquare className="w-4 h-4" />}
              {key === "support" && <Phone className="w-4 h-4" />}
              {key === "crm" && <BarChart3 className="w-4 h-4" />}
              {key === "local" && <Globe className="w-4 h-4" />}
              {ecosystemData[key as keyof typeof ecosystemData].title}
            </button>
          ))}
        </div>
      </div>

      {/* ACTIVE ECOSYSTEM DEMO */}
      <section className="max-w-screen-2xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Description */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-5xl font-black leading-none text-white">
              {ecosystemData[activeTab].title}
            </div>
            <div className="text-[#00ff41] text-2xl font-medium">{ecosystemData[activeTab].subtitle}</div>
            <p className="text-neutral-400 text-xl leading-relaxed">
              {ecosystemData[activeTab].desc}
            </p>
            
            <div className="flex items-center gap-8 pt-6 border-t border-white/10">
              <div>
                <div className="text-6xl font-black text-white">24×7</div>
                <div className="text-xs uppercase tracking-widest">Running</div>
              </div>
              <div className="h-12 w-px bg-white/10" />
              <div className="flex items-center gap-4">
                <Trophy className="text-[#00ff41]" size={42} />
                <div>
                  <div className="text-white font-black">₹18 Lakh</div>
                  <div className="text-xs text-neutral-400">generated this week by this agent</div>
                </div>
              </div>
            </div>

            <button className="mt-8 flex items-center gap-3 bg-white text-black px-10 h-14 rounded-3xl font-black text-lg">
              DEPLOY THIS AGENT NOW <ArrowRight />
            </button>
          </div>

          {/* Live Mock UI */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900/70 backdrop-blur-3xl rounded-3xl p-2 border border-[#00ff41]/10">
              {ecosystemData[activeTab].mock}
            </div>
          </div>
        </div>
      </section>

      {/* MORE ECOSYSTEM HIGHLIGHTS */}
      <section className="bg-black py-20 border-t border-b border-[#00ff41]/10">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-center text-4xl font-black text-white mb-12">Full Ecosystem — Sab kuch ek hi platform pe</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: Zap, label: "Lead Scraper", desc: "JustDial + Google Maps pe 24×7 crawl" },
              { icon: Send, label: "WhatsApp Sales", desc: "Auto broadcast + payment links" },
              { icon: MessageSquare, label: "Instagram DMs", desc: "Cold outreach + follow-ups" },
              { icon: Phone, label: "Voice Agents", desc: "Hinglish calls + appointment booking" },
              { icon: BarChart3, label: "Smart CRM", desc: "Pipeline + auto follow-up" }
            ].map((item, i) => (
              <div key={i} className="bg-neutral-900 border border-[#00ff41]/10 rounded-3xl p-8 hover:border-[#00ff41] transition-colors group">
                <item.icon className="text-[#00ff41] group-hover:scale-110 transition-transform" size={42} />
                <div className="mt-6 text-2xl font-black text-white">{item.label}</div>
                <div className="text-neutral-400 mt-2 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS + SOCIAL PROOF */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-neutral-900 border border-[#00ff41]/20 p-8 rounded-3xl">
            <div className="flex gap-2 mb-8">
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
            </div>
            <p className="text-lg text-white">"Mere cafe ke liye 400+ repeat customers aaye sirf 9 din mein. AI khud WhatsApp pe offers bhej raha hai!"</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-10 h-10 bg-orange-400 rounded-2xl flex items-center justify-center text-xs font-bold">RS</div>
              <div>
                <div className="font-black">Rahul Sharma</div>
                <div className="text-xs text-neutral-400">Owner — The Chaiwala, Gurgaon</div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 border border-[#00ff41]/20 p-8 rounded-3xl">
            <div className="flex gap-2 mb-8">
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
            </div>
            <p className="text-lg text-white">"Mere D2C brand ke liye Instagram pe 1,200+ leads aaye. AI ne khud DM close kiye aur UPI payment liya."</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-10 h-10 bg-pink-400 rounded-2xl flex items-center justify-center text-xs font-bold">SP</div>
              <div>
                <div className="font-black">Sneha Patel</div>
                <div className="text-xs text-neutral-400">Founder — GlowSkincare</div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 border border-[#00ff41]/20 p-8 rounded-3xl">
            <div className="flex gap-2 mb-8">
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
              <Star className="text-[#00ff41]" />
            </div>
            <p className="text-lg text-white">"CA firm ke liye 87 new clients mile. AI ne lead scrape kiya aur appointment book kiya."</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-400 rounded-2xl flex items-center justify-center text-xs font-bold">AK</div>
              <div>
                <div className="font-black">Amit Khanna</div>
                <div className="text-xs text-neutral-400">CA • Noida</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="bg-gradient-to-b from-transparent via-black to-black py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-6xl font-black text-white tracking-tighter">Ab apna business bhi AI powered ho jaye</h2>
          <p className="mt-6 text-neutral-400 text-xl">Pehla 14 din bilkul free. Koi card nahi, koi commitment nahi.</p>
          
          <button className="mt-12 text-2xl bg-[#00ff41] text-black font-black px-16 h-20 rounded-3xl inline-flex items-center justify-center gap-6 hover:scale-105 transition-all">
            START YOUR AI EMPIRE TODAY
            <Play className="w-8 h-8" />
          </button>
          
          <div className="text-xs text-neutral-500 mt-8 flex items-center justify-center gap-8">
            <div className="flex items-center gap-2"><Shield /> Bank-level security</div>
            <div className="flex items-center gap-2"><Cpu /> Made for Bharat</div>
            <div className="flex items-center gap-2"><MessageCircle /> WhatsApp + UPI ready</div>
          </div>
        </div>
      </div>

      <footer className="border-t border-[#00ff41]/10 py-8 text-center text-xs text-neutral-500 font-mono">
        © AGENTRA 2026 • Bharat ka AI Agency • Human limits khatam, hustle shuru
      </footer>
    </div>
  );
}