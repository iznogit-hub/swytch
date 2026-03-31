"use client";

import React, { useState } from "react";
import { Rocket, BarChart, ShieldCheck, Target, Users, Zap, CheckCircle2, ArrowRight, TrendingUp, Award, Clock, Phone, Star, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UltimateScaleDemo() {
  const [activeMetric, setActiveMetric] = useState(0);

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-300 font-sans selection:bg-amber-500 selection:text-slate-950 overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-6 flex justify-between items-center bg-[#0a0f1c]/95 backdrop-blur-2xl border-b border-slate-800">
        <div className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
          <Rocket className="text-amber-500" size={32} /> 
          SCALE<span className="text-amber-500">PARTNERS</span>
          <span className="text-[10px] ml-2 px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full font-mono border border-amber-500/30">INDIA</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#results" className="hover:text-amber-400 transition">Real Results</a>
          <a href="#services" className="hover:text-amber-400 transition">Services</a>
          <a href="#process" className="hover:text-amber-400 transition">Process</a>
          <a href="#forwhom" className="hover:text-amber-400 transition">Kaun Kaun Join Kare</a>
        </div>

        <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black px-8 py-3.5 rounded-2xl text-xs uppercase tracking-[1px] hover:scale-105 transition-all shadow-[0_0_25px_rgba(245,158,11,0.4)] flex items-center gap-2">
          FREE Strategy Call Book Karo
          <ArrowRight size={16} />
        </button>
      </nav>

      {/* HERO SECTION - Massively Expanded */}
      <section className="pt-32 pb-32 px-6 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.08)_0%,transparent_70%)]" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-3xl text-xs font-black uppercase tracking-[2px] mb-8 shadow-inner">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400"></span>
            </span>
            2026 ke liye Limited Slots Open • 47 Founders Already Scaling
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[5.8rem] font-black tracking-[-2px] leading-[1.02] text-white">
            Aapka Business<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-600">Explosion Level Pe Le Jayenge</span>
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
            Fractional CMO + Full Digital Agency ek saath. 
            Meta Ads, Google Ads, Instagram Reels, YouTube, SEO, Email Funnels, WhatsApp Marketing — sab kuch ek hi team handle karta hai.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="h-16 px-14 bg-white text-slate-950 hover:bg-amber-500 hover:text-white font-black text-base uppercase tracking-widest rounded-2xl transition-all shadow-xl hover:shadow-2xl flex items-center gap-4 group">
              Abhi Strategy Session Book Karo
              <ArrowRight className="group-hover:translate-x-1 transition" size={22} />
            </button>

            <div className="text-left">
              <div className="text-emerald-400 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 size={18} /> Next Slot Available in 4 Days
              </div>
              <p className="text-xs font-mono text-slate-500">Premium Retainer starts at ₹14,999/month</p>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8 text-xs font-mono uppercase tracking-widest text-slate-500">
            <div>Meta Ads</div>
            <div>Google Ads</div>
            <div>Instagram Growth</div>
            <div>YouTube Scaling</div>
            <div>SEO + Content</div>
            <div>WhatsApp Automation</div>
            <div>Conversion Funnels</div>
          </div>
        </div>

        {/* Live Metrics Dashboard - More Detailed */}
        <div id="results" className="w-full max-w-6xl mx-auto mt-24 px-6 relative z-20">
          <div className="bg-[#1a2333] border border-slate-700/80 rounded-3xl p-8 md:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Current Live Results (March 2026)</h3>
                <p className="text-slate-400 text-sm">Real numbers from our Indian clients</p>
              </div>
              <div className="flex items-center gap-2 text-xs bg-slate-800 px-5 py-2 rounded-3xl">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                Updated 2 hours ago
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Ad Spend Managed", value: "₹4.8 Crore+", growth: "+41% this quarter", color: "emerald" },
                { label: "Average ROAS Across Clients", value: "6.2x", growth: "+1.9x", color: "emerald" },
                { label: "Monthly Leads Generated", value: "1,28,000+", growth: "+34%", color: "emerald" },
                { label: "Revenue Attributed", value: "₹37.4 Crore", growth: "This Year", color: "amber" }
              ].map((stat, i) => (
                <div 
                  key={i}
                  onClick={() => setActiveMetric(i)}
                  className={`bg-[#0f172a] p-7 rounded-2xl border transition-all cursor-pointer hover:border-amber-500 group ${activeMetric === i ? 'border-amber-500 scale-105' : 'border-slate-800'}`}
                >
                  <div className="uppercase text-xs tracking-widest text-slate-400 mb-3 font-medium">{stat.label}</div>
                  <div className="text-5xl font-black text-white mb-4">{stat.value}</div>
                  <div className={`text-sm font-bold flex items-center gap-1.5 text-${stat.color}-400`}>
                    <TrendingUp size={16} /> {stat.growth}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8 text-[10px] font-mono text-slate-500">
              Results from D2C brands, coaches, edtech & health startups in last 90 days
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="bg-slate-950 py-6 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-12 gap-y-4 text-xs font-medium text-slate-400">
          <div className="flex items-center gap-2"><Star className="text-amber-400" /> 4.9/5 Average Rating</div>
          <div>87+ Indian Brands Scaled</div>
          <div>Delhi • Mumbai • Bangalore • Hyderabad</div>
          <div>100% Retention in 2025</div>
        </div>
      </div>

      {/* SERVICES SECTION - Heavily Expanded */}
      <section id="services" className="py-24 px-6 bg-[#0a0f1c]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">Ek Hi Roof Ke Neeche Sab Kuch</h2>
            <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto">
              Freelancers aur alag-alag agencies ko manage karne ki tension khatam. 
              Hum aapka pura growth department ban jaate hain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#1a2333] border border-slate-700 p-8 rounded-3xl hover:border-amber-500/70 transition-all group">
              <div className="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-amber-500/10 transition">
                <Target className="text-amber-400" size={38} />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">Performance Advertising</h3>
              <p className="text-slate-400 leading-relaxed">
                Meta Ads, Google Ads, YouTube Ads aur LinkedIn campaigns. 
                Daily optimization, creative testing aur scaling jo real ROI deta hai.
              </p>
              <div className="mt-8 text-xs text-amber-400 font-mono">ROAS Guarantee on qualified accounts</div>
            </div>

            {/* Highlighted Card */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-8 rounded-3xl text-slate-950 shadow-2xl shadow-amber-500/30 md:-translate-y-6 relative">
              <div className="absolute -top-4 -right-4 bg-white text-amber-600 text-[10px] font-black px-5 py-1 rounded-3xl shadow">MOST POPULAR</div>
              
              <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center mb-8">
                <Users className="text-slate-950" size={38} />
              </div>
              <h3 className="text-3xl font-black mb-4">Dedicated Growth Squad</h3>
              <p className="font-medium leading-relaxed opacity-95">
                Aapko milta hai ek full team — Account Manager, Creative Strategist, Media Buyer, Copywriter aur Designer — jaise aapka in-house marketing department ho.
              </p>
              <ul className="mt-10 space-y-4 text-sm">
                <li className="flex gap-3 items-start"><CheckCircle2 className="mt-0.5" size={20} /> Weekly 1:1 Strategy Call</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="mt-0.5" size={20} /> Custom WhatsApp + Slack Channel</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="mt-0.5" size={20} /> Unlimited Creative Revisions</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="mt-0.5" size={20} /> Monthly Performance Report</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#1a2333] border border-slate-700 p-8 rounded-3xl hover:border-amber-500/70 transition-all group">
              <div className="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-amber-500/10 transition">
                <BarChart className="text-amber-400" size={38} />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">SEO + Organic Growth</h3>
              <p className="text-slate-400 leading-relaxed">
                Long-term brand building through SEO, Content Marketing, YouTube SEO aur Instagram organic growth. 
                Google pe rank 1 laate hain.
              </p>
            </div>

            {/* Additional Cards for Expansion */}
            <div className="bg-[#1a2333] border border-slate-700 p-8 rounded-3xl hover:border-amber-500/70 transition-all group">
              <div className="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-amber-500/10 transition">
                <Zap className="text-amber-400" size={38} />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">Reels + Short Video Mastery</h3>
              <p className="text-slate-400 leading-relaxed">
                Viral Reels strategy, hook writing, trending audio aur high-retention editing jo followers aur sales dono badhaye.
              </p>
            </div>

            <div className="bg-[#1a2333] border border-slate-700 p-8 rounded-3xl hover:border-amber-500/70 transition-all group">
              <div className="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-amber-500/10 transition">
                <MessageCircle className="text-amber-400" size={38} />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">WhatsApp & Email Marketing</h3>
              <p className="text-slate-400 leading-relaxed">
                Abandoned cart recovery, broadcast campaigns, automated sequences aur high-converting email flows.
              </p>
            </div>

            <div className="bg-[#1a2333] border border-slate-700 p-8 rounded-3xl hover:border-amber-500/70 transition-all group">
              <div className="w-16 h-16 bg-slate-800 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-amber-500/10 transition">
                <ShieldCheck className="text-amber-400" size={38} />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">Funnel Optimization</h3>
              <p className="text-slate-400 leading-relaxed">
                Landing pages, checkout optimization aur conversion rate improvement jo har rupee ka maximum return de.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="py-24 px-6 bg-slate-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">4 Hafte Mein Aapka Growth Engine Ready</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Simple, transparent aur result-oriented process</p>
        </div>

        <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-4 gap-8 px-6">
          {[
            { step: "01", title: "Deep Dive Audit", desc: "Aapke current ads, website, funnels aur data ka full audit. Pain points identify karte hain." },
            { step: "02", title: "Strategy + Roadmap", desc: "Custom 90-day growth plan with clear KPIs aur budget allocation." },
            { step: "03", title: "Execution Mode On", desc: "Campaigns launch, creatives shoot, content calendar live. Daily optimization shuru." },
            { step: "04", title: "Scale & Report", desc: "Winning campaigns ko scale karte hain aur har month detailed report + next steps." }
          ].map((item, i) => (
            <div key={i} className="text-center group">
              <div className="inline-flex w-20 h-20 items-center justify-center bg-amber-500/10 text-amber-400 text-4xl font-black rounded-2xl mb-8 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all">
                {item.step}
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">{item.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section id="forwhom" className="py-24 px-6 bg-[#0a0f1c]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-4xl md:text-5xl font-black text-white mb-16">Yeh Service Perfect Hai Agar Aap...</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1a2333] p-8 rounded-3xl border border-slate-800">
              <div className="text-4xl mb-6">🛍️</div>
              <h3 className="font-black text-2xl mb-3">D2C / E-commerce Founder</h3>
              <p className="text-slate-400">Jo apna brand ₹1Cr+ tak le jaana chahte hain without burning money on wrong ads.</p>
            </div>
            <div className="bg-[#1a2333] p-8 rounded-3xl border border-slate-800">
              <div className="text-4xl mb-6">🎤</div>
              <h3 className="font-black text-2xl mb-3">Coach / Course Creator</h3>
              <p className="text-slate-400">High-ticket offers bechne wale jo consistent leads aur enrollments chahte hain.</p>
            </div>
            <div className="bg-[#1a2333] p-8 rounded-3xl border border-slate-800">
              <div className="text-4xl mb-6">🏥</div>
              <h3 className="font-black text-2xl mb-3">Health, Edtech, SaaS</h3>
              <p className="text-slate-400">B2C ya B2B businesses jo scalable customer acquisition channel chahte hain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-br from-amber-500 to-orange-600 py-20 text-slate-950 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-5xl font-black mb-6">Ab Der Mat Karo</h2>
          <p className="text-2xl mb-10">Agar aap seriously 2026 mein apna business 3x–10x karna chahte ho, toh aaj hi baat karte hain.</p>
          
          <button className="bg-slate-950 text-white font-black text-lg px-16 py-7 rounded-3xl hover:bg-black transition flex items-center gap-4 mx-auto">
            Book Your FREE 45-Min Strategy Call
            <Phone size={26} />
          </button>
          
          <p className="text-xs mt-8 opacity-75">Zero pressure. Sirf honest strategy aur growth opportunities ki baat hogi.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 px-6 text-xs text-slate-500 font-mono">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 text-white text-2xl mb-6">
            <Rocket /> SCALE<span className="text-amber-500">PARTNERS</span>
          </div>
          <p>Helping Indian founders scale profitably • 2024–2026</p>
          <p className="mt-8">© ScalePartners India • All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}