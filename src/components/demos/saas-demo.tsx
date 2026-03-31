"use client";

import React from "react";
import { CloudLightning, Zap, ArrowRight, ShieldCheck, CheckCircle2, BarChart3, Users, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SaaSDemo() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-300 font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center border-b border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-white font-black tracking-tight text-2xl">
          <CloudLightning className="text-cyan-500" /> SaaS<span className="text-cyan-500">PE</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-cyan-400 transition-colors">Product</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Customers</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Pricing</a>
        </div>
        <button className="border border-white/20 hover:bg-white hover:text-black text-white font-bold px-6 h-10 text-xs rounded-full transition-colors">
          Login
        </button>
      </nav>

      {/* HERO */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden flex flex-col items-center text-center min-h-[90vh]">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.15)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Zap size={14} /> Built for Bharat's Startups
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-black text-white tracking-tighter leading-[1]">
            Automate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Business Growth.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Invoicing, HR, aur client management sab ek hi dashboard pe. Indian GST aur UPI compliance ke saath ready-to-use.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="h-14 px-10 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-widest rounded-full transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2">
              Start 14-Day Free Trial <ArrowRight size={18} />
            </button>
          </div>

          {/* Feature Ticker */}
          <div className="flex flex-wrap justify-center gap-8 pt-12 text-sm font-bold text-slate-500">
            <span className="flex items-center gap-2"><IndianRupee size={18} className="text-cyan-500"/> GST Ready</span>
            <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-cyan-500"/> ISO 27001</span>
            <span className="flex items-center gap-2"><Users size={18} className="text-cyan-500"/> Unlimited Users</span>
          </div>
        </div>

        {/* Dashboard Mockup */}
        <div className="relative w-full max-w-5xl mx-auto mt-20 z-20">
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-10" />
          <div className="bg-[#0f172a] border border-slate-700/50 rounded-t-[2rem] p-4 shadow-2xl overflow-hidden relative">
            <div className="flex gap-2 mb-4 px-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200" className="w-full rounded-xl opacity-80" alt="SaaS Dashboard" />
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-24 px-6 bg-[#0B1120] border-t border-white/5 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Har tool jo aapko chahiye.</h2>
            <p className="text-slate-400">Multiple subscriptions ki zaroorat nahi. Sab kuch ek jagah.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: BarChart3, t: "Real-time Analytics", d: "Live sales aur revenue tracking single dashboard par." },
              { icon: IndianRupee, t: "Smart Invoicing", d: "1-click GST invoices aur auto UPI payment links." },
              { icon: CheckCircle2, t: "Auto Follow-ups", d: "Pending payments ke liye automatic WhatsApp reminders." }
            ].map((f, i) => (
              <div key={i} className="bg-[#1e293b]/40 border border-white/5 p-8 rounded-[2rem] hover:border-cyan-500/30 transition-all hover:-translate-y-1">
                <f.icon size={32} className="text-cyan-400 mb-6" />
                <h3 className="text-xl font-bold text-white mb-3">{f.t}</h3>
                <p className="text-slate-400 font-medium leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}