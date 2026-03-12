"use client";

import React, { useState, useMemo, Activity } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, ShoppingCart, Sparkles, Zap, 
  ShoppingCart as CartIcon, Cpu, Terminal as TermIcon,
  Search, ShieldCheck, Star, ArrowRight,
  CloudLightning,
  Gem,
  MonitorPlay,
  Camera,
  Keyboard,
  Moon,
  Music,
  Users,
  Volume2,
  Box,
  CheckCircle2,
  Layers,
  LayoutTemplate,
  Target,
  Droplets,
  LockIcon,
  ActivityIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { HackerText } from "@/components/ui/hacker-text";

// ==========================================================
// 1. STREETWEAR DEMO (The Brutalist Engine)
// ==========================================================
const StreetwearDemo = () => (
  <div className="min-h-screen bg-[#050505] text-white font-black uppercase">
    {/* Background Video Mock */}
    <div className="fixed inset-0 z-0 opacity-40">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black z-10" />
      <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1523398003111-cd21c83b443a?q=80&w=2000')] bg-cover bg-center grayscale contrast-150" />
    </div>

    <div className="relative z-10 pt-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <h1 className="text-7xl md:text-[12rem] leading-[0.8] tracking-tighter italic">NEON<br/>DIRT</h1>
          <div className="text-right">
            <p className="text-red-600 mb-2 tracking-widest text-sm">DROP_04 LIVE NOW</p>
            <div className="text-4xl md:text-6xl tabular-nums border-t-4 border-white pt-4">23:59:01</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group relative bg-neutral-900 border border-white/5 overflow-hidden aspect-[3/4]">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all" />
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                <Button className="w-full h-14 bg-white text-black font-black rounded-none">ADD TO CART — ₹4,999</Button>
              </div>
              <div className="absolute top-6 left-6 text-2xl">0{i}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ==========================================================
// 2. AI AGENCY DEMO (The Matrix Protocol)
// ==========================================================
const AIAgencyDemo = () => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = ["Scraping Data...", "Training Model...", "Deploying Agents...", "Revenue Secured."];

  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono p-6 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full border border-[#00ff41]/30 bg-[#00ff41]/5 p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#00ff41] shadow-[0_0_20px_#00ff41]" />
        
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <TermIcon size={24} />
            <span className="text-xs tracking-[0.5em] uppercase">Autonomous Intelligence Unit</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">SYNTH_AGENCY</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="space-y-6">
            <p className="text-white/80 leading-relaxed">We replace your $5,000/mo operations cost with localized AI agents. 100% uptime. 0% human error.</p>
            <div className="space-y-4">
              {steps.map((s, i) => (
                <div key={i} className={cn("flex items-center gap-4 text-xs transition-opacity", i > activeStep ? "opacity-20" : "opacity-100")}>
                  <div className={cn("w-2 h-2 rounded-full", i === activeStep ? "bg-[#00ff41] animate-pulse" : "bg-[#00ff41]")} />
                  {s}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-black border border-[#00ff41]/20 p-6 flex flex-col justify-center items-center text-center">
             <div className="text-[10px] uppercase mb-2">Target_ROI</div>
             <div className="text-5xl font-black text-white">840%</div>
             <Button 
                onClick={() => setActiveStep((prev) => (prev + 1) % 4)}
                className="mt-6 bg-[#00ff41] text-black hover:bg-[#00ff41]/80 font-black rounded-none w-full"
              >
                RUN SIMULATION
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================================
// 3. TAROT DEMO (Previous)
// ==========================================================
// --- 1. AI AGENCY DEMO (The Automation Command Center) ---
// --- 1. AI AGENCY DEMO (The Multi-Section Command Center) ---
const AIAgency_Demo = () => {
  const [terminalStep, setTerminalStep] = React.useState(0);
  const steps = [
    "> INITIALIZING SCRAPER...",
    "> EXTRACTING B2B INTELLIGENCE...",
    "> TRAINING LOCAL LLM...",
    "> AGENTS DEPLOYED. REVENUE UNLOCKED."
  ];

  // Auto-animate the terminal for the demo vibe
  React.useEffect(() => {
    const interval = setInterval(() => {
      setTerminalStep((prev) => (prev + 1) % steps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#020502] text-[#00ff41] font-mono selection:bg-[#00ff41] selection:text-black">
      
      {/* SECTION 1: THE NEURAL HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden border-b border-[#00ff41]/10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        <div className="max-w-5xl w-full bg-black border border-[#00ff41]/20 p-8 md:p-16 relative z-10 shadow-[0_0_50px_rgba(0,255,65,0.05)]">
          <div className="absolute top-0 left-0 w-full h-1 bg-[#00ff41] shadow-[0_0_15px_#00ff41]" />
          
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#00ff41]/50 bg-[#00ff41]/10 text-[10px] uppercase tracking-[0.3em]">
                System Status: Optimal
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-[0.85]">
                Scale Without <br/> <span className="text-[#00ff41]">Human Limit.</span>
              </h1>
              <p className="text-sm md:text-lg text-neutral-400 max-w-md leading-relaxed">
                We deploy autonomous AI workforces that handle your CRM, lead outreach, and support 24/7.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                 <div className="p-4 border border-white/5 bg-white/5 backdrop-blur-sm">
                    <div className="text-2xl font-black text-white">98%</div>
                    <div className="text-[9px] uppercase text-[#00ff41]">Cost Reduction</div>
                 </div>
                 <div className="p-4 border border-white/5 bg-white/5 backdrop-blur-sm">
                    <div className="text-2xl font-black text-white">2.4s</div>
                    <div className="text-[9px] uppercase text-[#00ff41]">Response Latency</div>
                 </div>
              </div>
            </div>
            
            <div className="w-full md:w-[350px] space-y-4 self-center">
               <div className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 p-6 space-y-4">
                  <div className="text-xs text-white font-bold uppercase tracking-widest">Ready to Automate?</div>
                  <input placeholder="Enter Enterprise URL" className="w-full bg-black border border-white/10 p-4 text-xs outline-none focus:border-[#00ff41] transition-colors" />
                  <Button className="w-full bg-[#00ff41] text-black font-black hover:bg-[#00ff41]/80 rounded-none h-14 tracking-widest text-xs">BOOK ARCHITECTURE AUDIT</Button>
               </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[8px] uppercase tracking-[0.5em]">Scroll to Inspect</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#00ff41] to-transparent" />
        </div>
      </section>

      {/* SECTION 2: CAPABILITIES MATRIX */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-xs font-mono uppercase tracking-[0.5em] text-[#00ff41] mb-4">/// Capabilities_Matrix</h2>
          <p className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter max-w-3xl">
            Human operators are a bottleneck. <span className="text-neutral-700">Our agents are the solution.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {[
            { title: "Lead Generation", desc: "Autonomous scrapers finding and warming up 500+ prospects daily." },
            { title: "Neural Support", desc: "Trained on your docs to resolve 90% of tickets without a human." },
            { title: "Workflow Sync", desc: "Connects directly to Zapier, Make, and your custom internal APIs." }
          ].map((item, i) => (
            <div key={i} className="group bg-neutral-950 border border-white/5 p-10 hover:bg-[#00ff41]/5 hover:border-[#00ff41]/30 transition-all cursor-crosshair">
               <div className="text-[#00ff41] mb-6 text-sm">0{i+1} //</div>
               <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">{item.title}</h3>
               <p className="text-xs text-neutral-500 leading-relaxed group-hover:text-neutral-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE LIVE TERMINAL (Process) */}
      <section className="py-24 bg-black border-y border-[#00ff41]/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8 leading-none">
                Visible <br/> <span className="text-[#00ff41]">Intelligence.</span>
              </h2>
              <p className="text-neutral-400 text-sm leading-relaxed mb-8">
                Unlike other agencies, we provide a live dashboard where you can see every decision your AI agents are making in real-time. Full transparency, zero guesswork.
              </p>
              <ul className="space-y-4">
                {['Encryption: Tier-1', 'Uptime: 99.99%', 'Latency: < 500ms'].map(stat => (
                  <li key={stat} className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#00ff41]">
                    <div className="w-1.5 h-1.5 bg-[#00ff41] rounded-full shadow-[0_0_5px_#00ff41]" />
                    {stat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-neutral-950 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
               <div className="bg-neutral-900 px-4 py-2 border-b border-white/5 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  <span className="text-[9px] text-neutral-500 ml-4 font-mono">live_agent_logs.exe</span>
               </div>
               <div className="p-6 h-64 font-mono text-[11px] space-y-2 overflow-hidden">
                  {steps.map((step, i) => (
                    <div key={i} className={cn(
                      "transition-all duration-500",
                      i === terminalStep ? "text-[#00ff41] opacity-100 translate-x-2" : "text-[#00ff41]/20 opacity-40"
                    )}>
                      {step}
                    </div>
                  ))}
                  <div className="pt-4 text-white animate-pulse">_</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE FINAL UPLINK (CTA) */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00ff41]/5 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter mb-8 leading-none">
            Join the <br/> <span className="text-[#00ff41]">Efficient.</span>
          </h2>
          <p className="text-neutral-400 font-mono text-sm mb-12 uppercase tracking-widest">
            Only 4 client slots remaining for Q1 architecture deployment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="h-16 px-12 bg-[#00ff41] text-black font-black text-sm tracking-widest uppercase rounded-none hover:bg-white transition-all shadow-[0_0_30px_rgba(0,255,65,0.3)]">
              INITIALIZE PROJECT
            </Button>
            <Button variant="outline" className="h-16 px-12 border-[#00ff41]/30 text-[#00ff41] font-black text-sm tracking-widest uppercase rounded-none hover:bg-[#00ff41]/10">
              DOWNLOAD SPECS
            </Button>
          </div>
        </div>
        
        <footer className="mt-32 pt-12 border-t border-white/5 text-[9px] text-neutral-600 uppercase tracking-[0.5em]">
          © 2026 AI_AGENCY_OPERATING_SYSTEM // NEURAL_LINK_SECURED
        </footer>
      </section>

    </div>
  );
};

// --- 2. UGC CREATOR DEMO (The Full-Scroll Media Kit) ---
const UGC_Demo = () => {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-rose-100 selection:text-rose-600">
      
      {/* SECTION 1: THE IDENTITY CARD */}
      <section className="min-h-screen flex flex-col items-center justify-center p-4 md:p-12 relative overflow-hidden">
        {/* Decorative Aura */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[40%] bg-rose-50 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-xl w-full space-y-10 relative z-10">
          <div className="relative aspect-[4/5] w-full rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.15)] border-8 border-white group">
            <Image 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000" 
              alt="Creator" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest mb-4">
                 <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> Available for Q2 Collabs
               </div>
               <h2 className="text-5xl font-black tracking-tighter uppercase">Alex Rivera</h2>
               <p className="text-neutral-300 font-mono text-xs uppercase tracking-widest mt-2 flex items-center gap-3">
                 Lifestyle <span className="opacity-30">/</span> Tech <span className="opacity-30">/</span> UGC
               </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
             {[
               { val: "850K+", label: "Reach", sub: "Monthly" },
               { val: "14%", label: "Engage", sub: "Rate" },
               { val: "40+", label: "Brands", sub: "Trusted" }
             ].map((stat, i) => (
               <div key={i} className="p-5 bg-neutral-50 rounded-3xl border border-neutral-100 text-center group hover:bg-black hover:text-white transition-all duration-500">
                  <div className="text-2xl font-black tracking-tighter">{stat.val}</div>
                  <div className="text-[9px] text-neutral-500 group-hover:text-neutral-400 uppercase font-bold tracking-widest mt-1">{stat.label}</div>
                  <div className="text-[7px] text-neutral-400 uppercase font-mono">{stat.sub}</div>
               </div>
             ))}
          </div>
        </div>

        {/* Floating Scroll Prompt */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-[8px] uppercase tracking-[0.4em] font-bold">Watch Portfolio</span>
          <div className="w-px h-10 bg-black" />
        </div>
      </section>

      {/* SECTION 2: VIDEO SHOWCASE (TikTok Style Grid) */}
      <section className="py-24 px-4 max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h3 className="text-xs font-black uppercase tracking-[0.5em] text-rose-500">Visual Mastery</h3>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">Recent Edits</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="relative aspect-[9/16] bg-neutral-100 rounded-2xl overflow-hidden group cursor-pointer">
              <Image 
                src={`https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=500&auto=format&crop=entropy`} 
                alt="Work" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center">
                  <Zap size={20} className="fill-black" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                 <div className="text-[8px] text-white font-mono uppercase bg-black/50 backdrop-blur-md px-2 py-1 rounded w-fit">240K Views</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE TRUST BAR (Brand Logos) */}
      <section className="py-20 bg-neutral-50 border-y border-neutral-100">
        <div className="max-w-5xl mx-auto px-6 overflow-hidden">
           <p className="text-center text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-400 mb-10">Previous Collaborations</p>
           <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale">
              {['SAMSUNG', 'NIKE', 'ADOBE', 'LEVIS', 'GLOSSIER'].map(brand => (
                <span key={brand} className="text-xl md:text-2xl font-black italic tracking-tighter">{brand}</span>
              ))}
           </div>
        </div>
      </section>

      {/* SECTION 4: AUDIENCE INTEL */}
      <section className="py-24 px-6 max-w-xl mx-auto space-y-16">
        <div className="space-y-8">
           <h4 className="text-xs font-black uppercase tracking-[0.3em] text-neutral-400">Audience Architecture</h4>
           <div className="space-y-6">
              {[
                { label: "Female Audience", pct: "72%" },
                { label: "Age 18 - 34", pct: "84%" },
                { label: "Top Region: USA", pct: "55%" }
              ].map(stat => (
                <div key={stat.label} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span>{stat.label}</span>
                    <span className="text-rose-500">{stat.pct}</span>
                  </div>
                  <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-black rounded-full" style={{ width: stat.pct }} />
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* CTA CARD */}
        <div className="bg-neutral-950 text-white p-10 rounded-[40px] space-y-8 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/20 blur-[60px] rounded-full" />
           <div className="space-y-2 relative z-10">
              <h2 className="text-3xl font-black tracking-tight uppercase">Start the Project</h2>
              <p className="text-neutral-400 text-sm leading-relaxed">Book high-conversion organic content for your brand today.</p>
           </div>
           
           <div className="space-y-3 relative z-10">
              <Button className="w-full h-16 bg-white text-black hover:bg-neutral-200 font-black text-sm uppercase tracking-widest rounded-2xl">
                 GET RATE CARD
              </Button>
              <Button variant="outline" className="w-full h-16 border-white/10 text-white hover:bg-white hover:text-black font-black text-sm uppercase tracking-widest rounded-2xl">
                 CONTACT ME
              </Button>
           </div>
           
           <p className="text-center text-[8px] font-mono text-neutral-600 uppercase tracking-widest">
              Est. Response Time: 4-6 Hours
           </p>
        </div>
      </section>

      <footer className="pb-12 text-center">
         <p className="text-[9px] font-mono text-neutral-300 uppercase tracking-[0.5em]">© 2026 Alex Rivera // Powered by Loyalties</p>
      </footer>

    </div>
  );
};

// --- 3. VTUBER DEMO (The Full-Scroll Lore Interface) ---
const VTuber_Demo = () => {
  return (
    <div className="min-h-screen bg-[#06010a] text-fuchsia-400 font-sans selection:bg-fuchsia-500 selection:text-black">
      
      {/* SECTION 1: THE NEURAL LINK (Hero) */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background FX */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#701a75_0%,transparent_70%)] opacity-20" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />
        
        <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="relative aspect-square rounded-full border-4 border-fuchsia-500/20 p-4 group">
            <div className="absolute inset-0 bg-fuchsia-600/10 blur-[120px] group-hover:bg-fuchsia-600/20 transition-all duration-1000" />
            
            {/* The Avatar Rotating HUD */}
            <div className="absolute inset-0 border-2 border-dashed border-fuchsia-500/40 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none" />
            
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-fuchsia-400 shadow-[0_0_60px_rgba(217,70,239,0.3)]">
               <Image 
                src="https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=1000" 
                alt="Avatar" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" 
               />
            </div>
            
            {/* Floating Level Badge */}
            <div className="absolute -bottom-2 -right-2 bg-black border border-fuchsia-500 px-4 py-2 rounded-xl shadow-2xl">
               <div className="text-[8px] uppercase tracking-widest text-fuchsia-500 opacity-60">System_LV</div>
               <div className="text-xl font-black text-white">99.2</div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 px-3 py-1 bg-fuchsia-500 text-black text-[10px] font-black uppercase rounded-full shadow-[0_0_20px_rgba(217,70,239,0.5)]">
                <span className="w-2 h-2 bg-black rounded-full animate-pulse" /> LIVE_ON_TWITCH
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-white italic tracking-tighter uppercase leading-[0.8]">
                NOVA<span className="text-fuchsia-500">_V2</span>
              </h1>
              <p className="text-fuchsia-200/60 font-mono text-sm leading-relaxed max-w-md">
                Protocol: Chaos Architect. <br/>
                "Reality is a poorly optimized simulation. Let's rewrite it."
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 pt-4">
               <div className="p-4 bg-fuchsia-950/20 border border-fuchsia-500/20 rounded-2xl hover:bg-fuchsia-500 hover:text-black transition-all cursor-pointer group">
                  <MonitorPlay size={20} className="mb-2 group-hover:scale-110 transition-transform" />
                  <span className="block font-black uppercase text-[10px] tracking-widest">Access_Archives</span>
               </div>
               <div className="p-4 bg-fuchsia-950/20 border border-fuchsia-500/20 rounded-2xl hover:bg-fuchsia-500 hover:text-black transition-all cursor-pointer group">
                  <Gem size={20} className="mb-2 group-hover:scale-110 transition-transform" />
                  <span className="block font-black uppercase text-[10px] tracking-widest">Support_Core</span>
               </div>
            </div>
          </div>
        </div>

        {/* Scroll HUD */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40">
           <div className="w-[1px] h-16 bg-gradient-to-b from-fuchsia-500 to-transparent" />
           <span className="text-[8px] font-mono uppercase tracking-[0.6em] rotate-90 translate-y-10">DECIPHER_LORE</span>
        </div>
      </section>

      {/* SECTION 2: CHARACTER SPECS (Bento Grid) */}
      <section className="py-24 px-6 max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-fuchsia-500/20 pb-8">
           <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white">Spec_Sheet</h2>
           <span className="font-mono text-xs opacity-40 uppercase tracking-widest text-fuchsia-500">Model: Generation_Alpha_04</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           {/* Spec 1 */}
           <div className="md:col-span-2 bg-neutral-900/50 border border-fuchsia-500/10 p-8 rounded-[32px] relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase mb-4">Origin Protocol</h3>
                <p className="text-sm text-fuchsia-100/60 leading-relaxed max-w-md">
                  Born in the deep-cache of a defunct neon-city mainframe. Nova_V2 escaped the firewall to bring high-energy entertainment to the meat-space through Twitch.
                </p>
              </div>
              <Zap className="absolute right-[-20px] bottom-[-20px] text-fuchsia-500/5 w-64 h-64 rotate-12" />
           </div>
           {/* Spec 2 */}
           <div className="bg-fuchsia-600 p-8 rounded-[32px] text-black flex flex-col justify-between">
              <Sparkles size={32} />
              <div>
                <h3 className="text-2xl font-black uppercase leading-none mb-2">Hobby</h3>
                <p className="font-bold text-sm uppercase opacity-80">Rhythm Games & Malware Analysis</p>
              </div>
           </div>
        </div>
      </section>

      {/* SECTION 3: DEPLOYMENT SCHEDULE */}
      <section className="py-24 bg-fuchsia-950/10 border-y border-fuchsia-500/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
             <h2 className="text-5xl font-black uppercase tracking-tighter text-white">Uplink_Times</h2>
             <p className="text-xs font-mono text-fuchsia-500/60 uppercase tracking-widest">All times synchronized to UTC+5:30</p>
          </div>

          <div className="space-y-3">
             {[
               { day: "Monday", type: "Chatting / ASMR", time: "21:00" },
               { day: "Wednesday", type: "Pro Gaming", time: "18:00" },
               { day: "Friday", type: "Collab Chaos", time: "22:00" },
               { day: "Saturday", type: "Lore Reveal", time: "20:00" },
             ].map((s, i) => (
               <div key={i} className="flex items-center justify-between p-6 bg-black/40 border border-white/5 rounded-2xl group hover:border-fuchsia-500/50 transition-all">
                  <div className="flex items-center gap-6">
                     <span className="text-xs font-black text-fuchsia-500 w-20">{s.day}</span>
                     <span className="text-sm font-bold text-white uppercase tracking-tight group-hover:translate-x-2 transition-transform">{s.type}</span>
                  </div>
                  <span className="font-mono text-xs bg-fuchsia-500/10 px-3 py-1 rounded-lg border border-fuchsia-500/20">{s.time}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE ARMORY (Merch/CTA) */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-12">
           <div className="space-y-4">
              <h2 className="text-6xl font-black text-white uppercase tracking-tighter">Enter_The_Void</h2>
              <p className="text-sm text-fuchsia-200/40 font-mono uppercase tracking-[0.3em]">Join 50,000+ System Residents</p>
           </div>
           
           <div className="grid grid-cols-1 gap-4">
              <Button className="h-20 bg-fuchsia-600 hover:bg-fuchsia-500 text-black font-black text-xl uppercase tracking-widest rounded-3xl shadow-[0_0_50px_rgba(217,70,239,0.3)]">
                 JOIN THE DISCORD
              </Button>
              <div className="grid grid-cols-2 gap-4">
                 <Button variant="outline" className="h-16 border-fuchsia-500/30 text-fuchsia-400 font-black uppercase tracking-widest rounded-2xl hover:bg-fuchsia-500/10">
                    MERCH_DROP
                 </Button>
                 <Button variant="outline" className="h-16 border-fuchsia-500/30 text-fuchsia-400 font-black uppercase tracking-widest rounded-2xl hover:bg-fuchsia-500/10">
                    WISH_LIST
                 </Button>
              </div>
           </div>
        </div>
      </section>

      <footer className="pb-12 text-center opacity-20">
         <p className="text-[8px] font-mono uppercase tracking-[0.8em]">Nova_V2 // Core_System_Authenticated</p>
      </footer>

    </div>
  );
};

// --- 4. INDIE SAAS DEMO (The High-Performance SaaS Scroll) ---
const SaaS_Demo = () => {
  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* SECTION 1: THE DISRUPTOR HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden border-b border-white/5">
        {/* Animated Background Mesh */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)] pointer-events-none" />
        
        <nav className="fixed top-20 left-0 right-0 z-[50] px-6 py-4 flex justify-center pointer-events-none">
          <div className="max-w-6xl w-full flex justify-between items-center bg-black/40 backdrop-blur-xl border border-white/10 p-2 pl-6 rounded-full pointer-events-auto shadow-2xl">
            <div className="flex items-center gap-2 text-sm font-black tracking-tighter uppercase">
              <CloudLightning className="text-cyan-400 fill-cyan-400" size={18} /> Velocity_OS
            </div>
            <div className="hidden md:flex gap-6 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
              <span>Features</span><span>Log</span><span>Pricing</span>
            </div>
            <Button className="bg-white text-black font-black text-[10px] rounded-full px-6 h-10 hover:scale-105 transition-transform">
              GET ACCESS
            </Button>
          </div>
        </nav>

        <div className="max-w-5xl text-center space-y-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] font-black text-cyan-400 uppercase tracking-widest animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            v2.4.0 Live Now: Native AI Integration
          </div>

          <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-[0.8] uppercase italic">
            Ship <br/> <span className="text-neutral-500">Before</span> <br/> You're Ready.
          </h1>
          
          <p className="text-neutral-400 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed font-medium">
            The ultra-fast dashboard for 1-person agencies. Built for speed, optimized for conversion, and ready for global scale.
          </p>
          
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
             <Button className="h-16 px-12 bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm uppercase rounded-2xl shadow-[0_0_40px_rgba(6,182,212,0.3)] transition-all">
                CLAIM WAITLIST SPOT
             </Button>
             <Button variant="outline" className="h-16 px-12 border-white/10 bg-white/5 hover:bg-white/10 text-white font-black text-sm uppercase rounded-2xl backdrop-blur-md">
                WATCH PRODUCT TOUR
             </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
           <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
           </div>
        </div>
      </section>

      {/* SECTION 2: THE BENTO MATRIX */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-xs font-black uppercase tracking-[0.5em] text-cyan-500">The Infrastructure</h2>
          <p className="text-4xl md:text-6xl font-black uppercase tracking-tight italic">Engineered for Dominance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-4 h-auto md:h-[800px]">
          {/* Feature 1: Main */}
          <div className="md:col-span-4 md:row-span-1 bg-neutral-900/40 border border-white/5 rounded-[40px] p-10 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-3xl font-black uppercase mb-4 italic">Sub-400ms <br/> Latency</h3>
              <p className="text-neutral-500 max-w-xs text-sm leading-relaxed">Global edge deployment means your site loads instantly, anywhere on the planet. Zero friction for your customers.</p>
            </div>
            <Zap className="absolute bottom-[-40px] right-[-20px] w-80 h-80 text-cyan-500/5 group-hover:text-cyan-500/10 transition-colors" />
          </div>

          {/* Feature 2: Analytics */}
          <div className="md:col-span-2 md:row-span-2 bg-cyan-600 rounded-[40px] p-10 text-black flex flex-col justify-between">
            <ActivityIcon size={48} strokeWidth={3} />
            <div>
              <h3 className="text-4xl font-black uppercase leading-none mb-4 italic">Real-Time <br/> Intel</h3>
              <p className="font-bold text-sm uppercase opacity-70">Native analytics that don't violate privacy. Watch your empire grow in 4K.</p>
            </div>
          </div>

          {/* Feature 3: Small 1 */}
          <div className="md:col-span-2 md:row-span-1 bg-neutral-950 border border-white/5 rounded-[40px] p-10 flex flex-col justify-center">
             <Cpu className="text-cyan-500 mb-6" size={32} />
             <h4 className="text-xl font-black uppercase italic mb-2">WASM Engine</h4>
             <p className="text-neutral-500 text-xs uppercase font-bold tracking-widest">Client-side processing.</p>
          </div>

          {/* Feature 4: Small 2 */}
          <div className="md:col-span-2 md:row-span-1 bg-neutral-950 border border-white/5 rounded-[40px] p-10 flex flex-col justify-center">
             <LayoutTemplate className="text-cyan-500 mb-6" size={32} />
             <h4 className="text-xl font-black uppercase italic mb-2">Modular UI</h4>
             <p className="text-neutral-500 text-xs uppercase font-bold tracking-widest">Custom bento blocks.</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE TICKER (Integrations) */}
      <section className="py-20 bg-neutral-900/20 border-y border-white/5 overflow-hidden">
        <div className="flex gap-12 items-center animate-marquee whitespace-nowrap">
           {[1, 2].map((group) => (
             <div key={group} className="flex gap-20 items-center opacity-30 grayscale hover:opacity-100 transition-opacity">
               {['STRIPE', 'RAZORPAY', 'FIREBASE', 'VERCEL', 'LOOPS', 'MAILCHIMP', 'SLACK'].map(tool => (
                 <span key={tool} className="text-3xl font-black italic tracking-tighter">{tool}</span>
               ))}
             </div>
           ))}
        </div>
      </section>

      {/* SECTION 4: PRICING PROTOCOL */}
      <section className="py-32 px-6 max-w-5xl mx-auto space-y-20">
         <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">Simple Scaling.</h2>
            <p className="text-neutral-500 font-mono text-xs uppercase tracking-[0.4em]">Zero hidden fees. Unlimited ambition.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Solo Tier */}
            <div className="bg-neutral-900/50 border border-white/5 p-12 rounded-[40px] space-y-10">
               <div>
                  <h3 className="text-2xl font-black uppercase italic mb-2">Founder</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black tracking-tighter italic">₹4,999</span>
                    <span className="text-neutral-500 font-bold uppercase text-xs">/month</span>
                  </div>
               </div>
               <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-neutral-400">
                  <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-cyan-500" /> 1 Active Project</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-cyan-500" /> 50K Requests / mo</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-cyan-500" /> Standard Support</li>
               </ul>
               <Button variant="outline" className="w-full h-16 border-white/10 text-white font-black uppercase rounded-2xl hover:bg-white hover:text-black transition-all">SELECT FOUNDER</Button>
            </div>

            {/* Scale Tier */}
            <div className="bg-white text-black p-12 rounded-[40px] space-y-10 shadow-[0_0_60px_rgba(255,255,255,0.1)]">
               <div>
                  <h3 className="text-2xl font-black uppercase italic mb-2">Sovereign</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black tracking-tighter italic">₹12,499</span>
                    <span className="opacity-50 font-bold uppercase text-xs">/month</span>
                  </div>
               </div>
               <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
                  <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-cyan-600" /> 5 Active Projects</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-cyan-600" /> Unlimited Requests</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={14} className="text-cyan-600" /> Priority Support</li>
               </ul>
               <Button className="w-full h-16 bg-black text-white font-black uppercase rounded-2xl hover:bg-neutral-800 transition-all">SELECT SOVEREIGN</Button>
            </div>
         </div>
      </section>

      <footer className="pb-20 text-center space-y-8">
         <div className="w-px h-24 bg-gradient-to-b from-cyan-500 to-transparent mx-auto opacity-40" />
         <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-[0.8em]">Velocity_OS // Neural_Deploy_Confirmed</p>
      </footer>

    </div>
  );
};
// --- 5. STREETWEAR DEMO (The Full-Scroll Brutalist Drop) ---
const Streetwear_Demo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-black uppercase overflow-x-hidden selection:bg-red-600 selection:text-white">
      
      {/* SECTION 1: THE TICKING CLOCK (Hero) */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 relative">
        {/* Grainy Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-20" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-20 border-b-4 border-white pb-12">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
                <span className="text-[10px] font-mono tracking-[0.5em] text-red-500">System_Status // Live_Drop</span>
              </div>
              <h1 className="text-8xl md:text-[16rem] leading-[0.7] tracking-[ -0.05em] italic">
                VOID<br/>FORM
              </h1>
            </div>
            <div className="text-right space-y-2">
              <p className="text-xs font-mono tracking-widest text-neutral-500">Time_Remaining_In_Batch</p>
              <div className="text-6xl md:text-9xl tabular-nums tracking-tighter">14:22:09</div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center">
            <p className="max-w-md text-xs font-mono leading-relaxed text-neutral-400">
              [Archive_001] Built for the underground. Brutalist architecture deployed for those who refuse to follow templates. Limited to 50 units worldwide.
            </p>
            <Button className="h-20 px-12 bg-white text-black font-black text-xl hover:bg-red-600 hover:text-white transition-all rounded-none w-full md:w-auto">
              ENTER COLLECTION
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE LOOKBOOK (Vertical Scroll) */}
      <section className="py-24 space-y-24">
        {[
          { label: "Oversized_Heavy_Jersey", img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000", pos: "left" },
          { label: "Distressed_Cargo_V2", img: "https://images.unsplash.com/photo-1523398003111-cd21c83b443a?q=80&w=1000", pos: "right" }
        ].map((item, i) => (
          <div key={i} className={cn("flex flex-col md:flex-row gap-12 items-center px-6 md:px-20", item.pos === "right" && "md:flex-row-reverse")}>
            <div className="relative w-full md:w-1/2 aspect-[3/4] bg-neutral-900 group overflow-hidden">
               <Image src={item.img} alt="Lookbook" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent" />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <span className="text-red-600 font-mono text-xs tracking-[0.4em]">Look_0{i+1}</span>
              <h2 className="text-5xl md:text-8xl tracking-tighter italic leading-none">{item.label}</h2>
              <p className="text-neutral-500 font-mono text-[10px] leading-loose max-w-sm">
                450GSM French Terry. Hand-finished details. Designed to erode over time. True ownership means no compromise on fabric weight.
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* SECTION 3: THE RETAIL GRID */}
      <section className="py-32 bg-white text-black px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16 border-b-2 border-black pb-8">
            <h3 className="text-4xl md:text-6xl tracking-tighter italic">SHOP_READY</h3>
            <span className="text-[10px] font-mono font-bold">Total_Stock: 14/50</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group relative aspect-[3/4] bg-neutral-100 overflow-hidden border border-black/5">
                <Image 
                  src={`https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000`} 
                  alt="Product" fill className="object-cover grayscale group-hover:grayscale-0 transition-all" 
                />
                <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-all" />
                
                {/* Sale Badge */}
                <div className="absolute top-4 left-4 bg-black text-white px-2 py-1 text-[8px] font-bold">SOLD_OUT</div>
                
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-[10px] font-bold mb-1">VOID_HOODIE_01</div>
                  <div className="text-xs font-black">₹4,999</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE GATE (Password Preview) */}
      <section className="py-40 px-6 text-center bg-[#050505] relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-12 relative z-10">
          <div className="w-20 h-20 bg-neutral-900 border border-white/20 mx-auto flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-700">
            <LockIcon className= "-rotate-45" size={32} />
          </div>
          <h2 className="text-5xl md:text-7xl tracking-tighter italic">V.I.P_ACCESS</h2>
          <p className="text-neutral-500 font-mono text-xs uppercase tracking-[0.4em]">Next Drop: March 22 // 18:00 IST</p>
          
          <div className="flex flex-col gap-4">
             <input 
              type="text" 
              placeholder="ENTER_SMS_CODE" 
              className="bg-transparent border-b-2 border-white/20 py-4 text-center font-mono focus:border-red-600 outline-none transition-colors" 
             />
             <Button className="h-16 bg-white text-black font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
                REQUEST EARLY ACCESS
             </Button>
          </div>
        </div>
      </section>

      <footer className="py-20 text-center border-t border-white/5">
        <p className="text-[9px] font-mono text-neutral-700 uppercase tracking-[1em]">Void_Form // Built_On_Next_JS // 2026</p>
      </footer>

    </div>
  );
};


// --- 5. TOOTH GEM DEMO (The Full-Scroll Clinical High-Gloss) ---
const ToothGem_Demo = () => {
  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans selection:bg-sky-200 selection:text-sky-900">
      
      {/* SECTION 1: THE LIQUID CHROME HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Soft Sky Aura */}
        <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[60%] bg-sky-200/50 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl w-full text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-sky-100 rounded-full shadow-sm mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Sparkles size={14} className="text-sky-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-600">Bespoke Oral Jewelry</span>
          </div>

          <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter mb-10 italic leading-[0.8] text-slate-950">
            SHINE<span className="text-sky-500">_ID</span>
          </h1>
          
          <div className="relative w-full aspect-[16/10] md:aspect-video rounded-[48px] overflow-hidden mb-12 shadow-[0_40px_100px_-20px_rgba(0,123,255,0.2)] border-[12px] border-white group">
            <Image 
              src="https://images.unsplash.com/photo-1606067339791-78438269aa56?q=80&w=1000" 
              alt="Tooth Gem Detail" fill className="object-cover group-hover:scale-105 transition-transform duration-[2s]" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-950/40 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white text-left">
              <div className="text-2xl font-black uppercase italic tracking-tight">Liquid Chrome Series</div>
              <p className="text-sm font-medium opacity-90">Swarovski® Authorized Technician</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <Button className="flex-1 h-20 bg-sky-500 hover:bg-sky-600 text-white text-lg font-black rounded-3xl shadow-xl shadow-sky-200 transition-all active:scale-95">
              BOOK SESSION
            </Button>
            <Button variant="outline" className="flex-1 h-20 border-sky-200 bg-white/50 backdrop-blur-md text-sky-500 text-lg font-black rounded-3xl hover:bg-sky-50 transition-all">
              VIEW FLASH
            </Button>
          </div>
        </div>

        {/* Scroll Callout */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-[8px] font-black uppercase tracking-[0.4em]">The Gallery</span>
          <div className="w-px h-10 bg-slate-900" />
        </div>
      </section>

      {/* SECTION 2: MACRO DETAIL (The Bento Shine) */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Main Card */}
          <div className="md:col-span-2 bg-white border border-sky-50 p-10 rounded-[40px] relative overflow-hidden group shadow-sm">
             <div className="relative z-10 space-y-4">
                <h3 className="text-4xl font-black italic tracking-tighter text-slate-950 uppercase">Clinical <br/> Precision.</h3>
                <p className="text-slate-500 max-w-xs text-sm leading-relaxed font-medium">
                  We use medical-grade, lead-free bonding agents. Non-invasive, semi-permanent, and 100% enamel safe.
                </p>
                <div className="pt-4 flex gap-4">
                   <div className="flex flex-col">
                      <span className="text-2xl font-black text-sky-500">0%</span>
                      <span className="text-[8px] font-bold uppercase text-slate-400">Drilling</span>
                   </div>
                   <div className="flex flex-col">
                      <span className="text-2xl font-black text-sky-500">12mo</span>
                      <span className="text-[8px] font-bold uppercase text-slate-400">Retention</span>
                   </div>
                </div>
             </div>
             <Gem className="absolute right-[-20px] bottom-[-20px] text-sky-500/5 w-64 h-64 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />
          </div>

          {/* Style Card */}
          <div className="bg-sky-500 p-10 rounded-[40px] text-white flex flex-col justify-between shadow-lg shadow-sky-200">
             <Sparkles size={40} strokeWidth={2.5} />
             <div>
                <h3 className="text-3xl font-black italic uppercase leading-none mb-2">Trend <br/> Archive</h3>
                <p className="text-sky-100 text-xs font-bold uppercase tracking-widest opacity-80">150+ Designs in Stock</p>
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: POP-UP RADAR (Locations) */}
      <section className="py-24 bg-white border-y border-sky-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,#f0f9ff_0%,transparent_50%)]" />
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none text-slate-900">
                Pop-up <br/> <span className="text-sky-500">Radar.</span>
              </h2>
              <p className="text-slate-500 font-medium max-w-sm">Catch us at our next city-residency. Slots fill within 48 hours of announcement.</p>
            </div>

            <div className="w-full md:w-[400px] space-y-3">
               {[
                 { city: "Mumbai // Bandra", date: "MAR 14-16", status: "Waitlist Only" },
                 { city: "Delhi // HKV", date: "MAR 22-25", status: "Booking Open" },
                 { city: "Bangalore // Indiranagar", date: "APR 02-05", status: "Coming Soon" }
               ].map((loc, i) => (
                 <div key={i} className="p-5 bg-slate-50 border border-slate-100 rounded-3xl flex justify-between items-center group hover:bg-sky-50 hover:border-sky-200 transition-all cursor-pointer">
                    <div>
                      <div className="text-xs font-black uppercase text-slate-900">{loc.city}</div>
                      <div className="text-[10px] font-bold text-slate-400 mt-1">{loc.date}</div>
                    </div>
                    <span className={cn("text-[9px] font-black uppercase px-2 py-1 rounded-lg", 
                      loc.status.includes('Open') ? "bg-green-100 text-green-600" : "bg-slate-200 text-slate-500")}>
                      {loc.status}
                    </span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE HYGIENE PROTOCOL */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-12">
           <div className="w-20 h-20 bg-sky-100 rounded-[28px] flex items-center justify-center mx-auto rotate-12">
              <ShieldCheck size={40} className="text-sky-500 -rotate-12" />
           </div>
           <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-slate-900">Shine Safe.</h2>
              <p className="text-slate-400 font-mono text-[10px] uppercase tracking-[0.4em] leading-relaxed">
                Sterilized Equipment // Lead-Free Crystals // Certified Techs
              </p>
           </div>
           
           <div className="pt-8">
              <Button className="w-full h-24 bg-slate-900 text-white hover:bg-sky-600 font-black text-2xl uppercase tracking-widest rounded-[32px] transition-all shadow-2xl">
                 GET ICED OUT
              </Button>
              <p className="mt-6 text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Accepting New Clients
              </p>
           </div>
        </div>
      </section>

      <footer className="pb-16 text-center opacity-40">
         <p className="text-[8px] font-black uppercase tracking-[0.6em] text-slate-500">Shine_ID // Aesthetics_Infrastructure // 2026</p>
      </footer>

    </div>
  );
};

/// --- 6. Y2K THRIFT DEMO (The Full-Scroll Cyber Archive) ---
const Y2K_Thrift_Demo = () => {
  return (
    <div className="min-h-screen bg-[#000000] text-lime-400 font-mono selection:bg-lime-400 selection:text-black overflow-x-hidden">
      
      {/* SECTION 1: THE CRT TERMINAL (Hero) */}
      <section className="min-h-screen flex flex-col items-center justify-center p-4 md:p-10 relative overflow-hidden">
        {/* Scanline & Static Overlays */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 pointer-events-none bg-[length:100%_4px,3px_100%]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay pointer-events-none z-20" />
        
        <div className="max-w-6xl w-full border-2 border-lime-400/30 p-6 md:p-16 relative z-10 bg-black/50 backdrop-blur-sm">
          <div className="absolute top-[-14px] left-10 bg-black px-4 text-[10px] font-black tracking-[0.3em] uppercase animate-pulse">
            Terminal_Connection: Established
          </div>

          <header className="flex flex-col md:flex-row justify-between items-center gap-10 mb-24 pt-6">
            <div className="space-y-4 text-center md:text-left">
              <h1 className="text-6xl md:text-[9rem] font-black italic tracking-tighter text-white leading-none drop-shadow-[0_0_20px_rgba(163,230,53,0.5)]">
                CYBER<br/>VAULT
              </h1>
              <p className="text-xs uppercase tracking-[0.5em] opacity-60">Authentication Batch_0.4 // No Templates</p>
            </div>
            
            <div className="flex flex-col gap-3 w-full md:w-auto">
              <Button className="bg-lime-400 text-black font-black rounded-none border-b-4 border-lime-700 active:translate-y-[2px] active:border-b-0 h-16 px-10 text-lg transition-all">
                SHOP ARCHIVE
              </Button>
              <Button variant="outline" className="border-lime-400 text-lime-400 rounded-none hover:bg-lime-400 hover:text-black h-14 font-black uppercase tracking-widest text-xs">
                EXPLORE 1-OF-1s
              </Button>
            </div>
          </header>

          {/* Stats HUD */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-lime-400/20 pt-8">
             {[
               { label: "Items_Logged", val: "1,240" },
               { label: "Rework_Level", val: "EXECUTIVE" },
               { label: "Status", val: "SYNCED" },
               { label: "Uptime", val: "99.9%" }
             ].map(stat => (
               <div key={stat.label}>
                  <div className="text-[8px] uppercase tracking-widest opacity-40 mb-1">{stat.label}</div>
                  <div className="text-sm font-black text-white">{stat.val}</div>
               </div>
             ))}
          </div>
        </div>

        {/* Floating Pixels FX */}
        <div className="absolute bottom-10 left-10 w-24 h-24 border-l-2 border-b-2 border-lime-400/20 animate-pulse" />
        <div className="absolute top-10 right-10 w-24 h-24 border-r-2 border-t-2 border-lime-400/20 animate-pulse" />
      </section>

      {/* SECTION 2: THE SCRAPER GRID (Archive) */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b-2 border-lime-400/10 pb-8">
           <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase leading-none">Scraped_Inventory</h2>
           <span className="text-[10px] uppercase tracking-[0.4em] opacity-40">Filters: [High_Res][Vintage][Nylon]</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="border border-lime-400/20 p-2 group cursor-crosshair hover:bg-lime-400/5 transition-all relative">
              <div className="aspect-[3/4] bg-neutral-950 mb-4 relative overflow-hidden border border-lime-400/10">
                 <Image 
                  src={`https://images.unsplash.com/photo-1523398003111-cd21c83b443a?q=80&w=600`} 
                  alt="vintage" fill className="object-cover opacity-50 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-lime-400/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="absolute top-2 left-2 bg-lime-400 text-black text-[8px] font-black px-2 py-0.5 italic">GRAIL_ID_{i}04</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-black uppercase text-white truncate group-hover:text-lime-400 transition-colors">Racing_Shell_Jacket_v2</div>
                <div className="flex justify-between items-center">
                  <span className="text-lime-400 text-xs">₹4,500</span>
                  <span className="text-[8px] opacity-40 uppercase">Size: XL</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: REWORK SPECS (1-of-1 Logic) */}
      <section className="py-24 bg-lime-400/5 border-y border-lime-400/10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square border-2 border-lime-400/30 p-4">
             <div className="absolute inset-0 border border-lime-400 animate-ping opacity-20" />
             <div className="relative w-full h-full bg-neutral-900 overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000" alt="rework" fill className="object-cover grayscale brightness-125" />
                <div className="absolute inset-0 bg-gradient-to-tr from-lime-400/20 to-transparent" />
             </div>
          </div>

          <div className="space-y-8">
             <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none text-white">The Rework <br/> <span className="text-lime-400">Protocol.</span></h2>
             <p className="text-sm leading-relaxed opacity-60 max-w-md font-medium">
               Each piece is individually sourced and reworked using industrial-grade heavy machinery. We don't follow trends; we archive them. Every drop is 1-of-1. Once the link breaks, it's gone.
             </p>
             <ul className="grid grid-cols-2 gap-4">
                {['Acid_Washed', 'Boxy_Fit', 'Destructured', 'Chrome_Hardware'].map(tag => (
                  <li key={tag} className="flex items-center gap-3 text-[9px] uppercase font-black tracking-widest text-lime-400">
                    <div className="w-1.5 h-1.5 bg-lime-400 shadow-[0_0_5px_#a3e635]" />
                    {tag}
                  </li>
                ))}
             </ul>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE DROP GATE (CTA) */}
      <section className="py-40 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-12">
           <div className="relative inline-block group">
              <div className="absolute -inset-4 bg-lime-400/20 blur-2xl group-hover:bg-lime-400/40 transition-all rounded-full" />
              <div className="relative bg-black border-2 border-lime-400 p-8">
                <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase text-white leading-none">Join the <br/> Network.</h2>
              </div>
           </div>
           
           <p className="text-xs uppercase tracking-[0.6em] opacity-40">New Drops Transmitted Bi-Weekly Via SMS</p>
           
           <div className="flex flex-col gap-4 max-w-md mx-auto pt-6">
              <input 
                placeholder="ENTER_PHONE_NUMBER" 
                className="bg-neutral-950 border border-lime-400/30 p-5 text-center font-black focus:border-lime-400 outline-none transition-all placeholder:opacity-20" 
              />
              <Button className="h-20 bg-lime-400 text-black font-black text-xl uppercase rounded-none hover:bg-white transition-all shadow-[0_20px_50px_rgba(163,230,53,0.15)]">
                AUTHENTICATE ACCESS
              </Button>
           </div>
        </div>
      </section>

      <footer className="pb-16 text-center opacity-20">
         <div className="h-px w-24 bg-lime-400 mx-auto mb-8" />
         <p className="text-[8px] font-black uppercase tracking-[1em]">Cyber_Vault // Built_for_the_Grid // 2026</p>
      </footer>

    </div>
  );
};

// --- 7. TATTOO DEMO (The Sigil Studio) ---
const Tattoo_Demo = () => (
  <div className="min-h-screen bg-black text-white font-serif p-8 md:p-20">
    <div className="max-w-4xl mx-auto text-center space-y-16">
      <div className="space-y-4">
        <h1 className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-none">SIGIL</h1>
        <p className="text-xs md:text-sm font-mono tracking-[0.6em] text-red-600 uppercase">Private Studio // Appointment Only</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left font-mono">
        <div className="border-l-2 border-white/10 pl-8 space-y-6">
          <h2 className="text-2xl font-black uppercase">The Ritual</h2>
          <p className="text-xs text-neutral-400 leading-relaxed">Cyber-traditionalism and sigil-work. Every design is a 1-of-1 transmission. Deposits are non-refundable.</p>
          <ul className="text-[10px] space-y-2 uppercase tracking-widest text-neutral-500">
            <li>● Fine-line Industrial</li>
            <li>● Bio-mechanical Flow</li>
            <li>● Chrome Blackwork</li>
          </ul>
        </div>
        <div className="space-y-6 flex flex-col justify-center">
          <Button className="h-20 bg-white text-black font-black text-lg rounded-none hover:bg-neutral-200">CLAIM FLASH DESIGN</Button>
          <Button variant="outline" className="h-20 border-white text-white font-black text-lg rounded-none hover:bg-white hover:text-black">BOOK CUSTOM CONCEPT</Button>
        </div>
      </div>

      <div className="pt-20 grid grid-cols-3 gap-2">
         {[1,2,3,4,5,6].map(i => (
           <div key={i} className="aspect-square bg-neutral-950 border border-white/5 relative group cursor-crosshair">
             <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-10 group-hover:opacity-30 group-hover:scale-125 transition-all">⚔️</div>
             {i === 2 && <div className="absolute inset-0 bg-red-950/20 backdrop-blur-sm flex items-center justify-center"><span className="bg-red-600 text-black font-black text-[8px] px-2 py-1 rotate-12">CLAIMED</span></div>}
           </div>
         ))}
      </div>
    </div>
  </div>
);


// --- 8. MUSICIAN DEMO (The Full-Scroll Artist Portal) ---
const Musician_Demo = () => {
  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* SECTION 1: THE SONIC IDENTITY (Hero) */}
      <section className="min-h-[100svh] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1514525253361-bee8718a74a7?q=80&w=2000" 
            alt="Artist Concept" fill className="object-cover scale-110 blur-sm opacity-40" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-[#020202]" />
        </div>
        
        <div className="relative z-10 w-full max-w-5xl text-center space-y-8">
          <div className="animate-in fade-in slide-in-from-top-4 duration-1000">
            <span className="text-[10px] font-mono tracking-[0.8em] text-indigo-500 uppercase bg-indigo-500/10 px-4 py-2 rounded-full border border-indigo-500/20">
              New Single "ECLIPSE" Out Now
            </span>
          </div>
          
          <h1 className="text-[18vw] md:text-[14rem] font-black tracking-tighter leading-none uppercase mix-blend-difference drop-shadow-[0_0_50px_rgba(99,102,241,0.2)]">
            VØID
          </h1>
          
          {/* Floating Player Preview */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-4 rounded-3xl flex items-center gap-6 max-w-sm mx-auto shadow-2xl transform hover:scale-105 transition-transform duration-500">
            <div className="relative w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/40 group overflow-hidden">
              <Music size={28} className="relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
            </div>
            <div className="text-left flex-1">
              <div className="text-sm font-black uppercase tracking-tight">Eclipse</div>
              <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest mt-1 italic">Vøid // 128 BPM</div>
            </div>
            <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-indigo-400 transition-colors">
              <Zap size={20} fill="currentColor" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <Button className="h-16 px-12 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-full shadow-[0_0_40px_rgba(79,70,229,0.3)] transition-all">
              PRE-SAVE ON SPOTIFY
            </Button>
            <Button variant="outline" className="h-16 px-12 border-white/20 text-white font-black rounded-full hover:bg-white hover:text-black transition-all">
              LATEST RELEASES
            </Button>
          </div>
        </div>

        {/* Scroll Visualizer Hook */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
          <div className="flex gap-1 items-end h-8">
            {[2, 4, 1, 3, 2].map((h, i) => (
              <div key={i} className={`w-1 bg-indigo-500 animate-pulse`} style={{ height: `${h * 20}%` }} />
            ))}
          </div>
          <span className="text-[8px] font-mono tracking-[0.5em] uppercase">Scroll_For_Live_Dates</span>
        </div>
      </section>

      {/* SECTION 2: THE TOUR CIRCUIT (Live Dates) */}
      <section className="py-24 px-6 max-w-4xl mx-auto space-y-12">
        <div className="flex items-end justify-between border-b border-white/10 pb-8">
           <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Tour_Circuit</h2>
           <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">[ Asia_Phase_01 ]</span>
        </div>

        <div className="space-y-4">
          {[
            { city: "Mumbai", venue: "The Warehouse", date: "MAR 24", status: "TICKETS" },
            { city: "Bangalore", venue: "Glow Garden", date: "MAR 28", status: "SOLD OUT" },
            { city: "Delhi", venue: "Neon Arena", date: "APR 02", status: "TICKETS" },
            { city: "Goa", venue: "Tidal Stage", date: "APR 10", status: "TICKETS" },
          ].map((show, i) => (
            <div key={i} className="group flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-indigo-900/10 hover:border-indigo-500/30 transition-all cursor-pointer">
              <div className="flex items-center gap-8">
                <div className="text-xs font-black text-indigo-500 w-12">{show.date}</div>
                <div>
                  <div className="text-xl font-black uppercase tracking-tight group-hover:text-indigo-400 transition-colors">{show.city}</div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-widest">{show.venue}</div>
                </div>
              </div>
              <Button 
                variant={show.status === "SOLD OUT" ? "ghost" : "outline"} 
                className={cn(
                  "h-10 px-6 rounded-full text-[10px] font-black uppercase tracking-widest",
                  show.status === "SOLD OUT" ? "opacity-30 cursor-not-allowed" : "border-indigo-500/50 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white"
                )}
              >
                {show.status}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE VAULT (Discography) */}
      <section className="py-24 bg-indigo-950/5 border-y border-white/5 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
           <div className="text-center md:text-left">
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">The<br/>Archive.</h2>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="group relative aspect-square bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-white/5">
                   <Image 
                    src={`https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=600`} 
                    alt="Album Art" fill className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                   <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                      <div className="text-[10px] font-black text-indigo-400 mb-1 uppercase tracking-widest">EP_Release</div>
                      <div className="text-sm font-black uppercase tracking-tight">Sonder_Mind</div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* SECTION 4: THE STORE (Merch Drop) */}
      <section className="py-40 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-10">
           <div className="w-20 h-20 bg-indigo-600 rounded-[32px] flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(79,70,229,0.4)] animate-pulse">
              <ShoppingCart size={32} className="text-white" />
           </div>
           <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">Void_Wear.</h2>
              <p className="text-xs font-mono uppercase tracking-[0.4em] text-neutral-500">Global shipping // Batch 01 available</p>
           </div>
           <Button className="w-full h-20 bg-white text-black hover:bg-indigo-500 hover:text-white font-black text-xl uppercase tracking-widest rounded-[32px] transition-all">
              SHOP COLLECTION
           </Button>
        </div>
      </section>

      <footer className="pb-20 text-center opacity-20">
         <div className="flex justify-center gap-10 mb-8 grayscale hover:grayscale-0 transition-all">
            <span className="text-xl font-black italic">SPOTIFY</span>
            <span className="text-xl font-black italic">APPLE</span>
            <span className="text-xl font-black italic">YOUTUBE</span>
         </div>
         <p className="text-[8px] font-mono uppercase tracking-[1em]">Void_Management_Protocol // 2026</p>
      </footer>

    </div>
  );
};

// --- 9. ESPORTS DEMO (The Full-Scroll Clan HQ) ---
const Esports_Demo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-black uppercase italic overflow-x-hidden selection:bg-red-600 selection:text-white">
      
      {/* SECTION 1: THE WAR ROOM (Hero) */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 relative overflow-hidden border-b-2 border-red-600/20">
        {/* Background Grid & Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-tr from-red-950/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-20 border-l-8 border-red-600 pl-8 md:pl-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600 text-black text-[10px] font-black tracking-widest not-italic">
                STATUS: IN_TOURNAMENT
              </div>
              <h1 className="text-7xl md:text-[12rem] tracking-tighter leading-[0.8]">
                VULKAN<br/><span className="text-red-600">ESPORTS</span>
              </h1>
              <p className="text-xs md:text-sm font-mono tracking-[0.4em] text-neutral-500 not-italic">
                Dominating the Asia-Pacific Circuit // Est. 2024
              </p>
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-10 text-right not-italic border-l border-white/10 pl-10">
              <div>
                <div className="text-neutral-500 text-[10px] mb-1 font-mono uppercase tracking-widest">Win Rate</div>
                <div className="text-6xl text-white">82.4%</div>
              </div>
              <div>
                <div className="text-neutral-500 text-[10px] mb-1 font-mono uppercase tracking-widest">Trophies</div>
                <div className="text-6xl text-red-600">14</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <Button className="h-16 px-12 bg-red-600 hover:bg-white hover:text-black text-white font-black text-lg italic transition-all rounded-none w-full md:w-auto shadow-[0_0_30px_rgba(220,38,38,0.3)]">
              JOIN THE ACADEMY
            </Button>
            <Button variant="outline" className="h-16 px-12 border-white/20 text-white font-black text-lg italic rounded-none hover:bg-white hover:text-black transition-all">
              VIEW SCHEDULE
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 2: LIVE MATCH TICKER (Horizontal Scroll) */}
      <section className="py-10 bg-red-600 text-black overflow-hidden whitespace-nowrap border-y-4 border-black">
        <div className="flex gap-12 items-center animate-marquee font-black italic">
          {[1, 2].map((g) => (
            <div key={g} className="flex gap-16 items-center">
              {['VULKAN 2 - 0 TEAM_X', 'UPCOMING: VULKAN VS GIANTS 18:00 IST', 'NEW MERCH DROP LIVE', 'VULKAN #1 IN VALORANT REGIONAL'].map((news, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-2xl">{news}</span>
                  <div className="w-3 h-3 bg-black rounded-full" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE ROSTER (Tactical Grid) */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
           <h2 className="text-4xl md:text-6xl tracking-tighter leading-none italic">Active_Roster</h2>
           <span className="text-[10px] font-mono text-red-600 not-italic uppercase tracking-[0.4em]">Valorant // Division 1</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {[
            { name: "Wraith", role: "Duelist", rank: "Radiant", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000" },
            { name: "Kage", role: "IGL", rank: "Immortal", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000" },
            { name: "Zen", role: "Support", rank: "Radiant", img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=1000" },
          ].map((player, i) => (
            <div key={i} className="relative group aspect-[3/4] bg-neutral-900 overflow-hidden cursor-pointer border border-white/5 hover:border-red-600 transition-all">
               <Image 
                src={player.img} 
                alt={player.name} fill className="object-cover opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
               <div className="absolute top-0 right-0 p-8 text-8xl opacity-10 group-hover:text-red-600 transition-colors">0{i+1}</div>
               
               <div className="absolute bottom-8 left-8 space-y-2">
                 <span className="text-red-600 text-xs font-mono tracking-tighter block not-italic uppercase font-bold">{player.role}</span>
                 <h3 className="text-5xl tracking-tighter italic leading-none">{player.name}</h3>
                 <div className="flex items-center gap-2 text-[10px] text-neutral-400 not-italic uppercase tracking-widest font-mono pt-2">
                   <ShieldCheck size={12} className="text-red-500" /> {player.rank} Verified
                 </div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: SPONSOR MARQUEE & CTA */}
      <section className="py-32 bg-neutral-950 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-16 relative z-10">
          <div className="space-y-4">
             <h2 className="text-5xl md:text-8xl tracking-tighter leading-none italic">Fueled_By_Best</h2>
             <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 grayscale hover:opacity-100 transition-all duration-500">
                {['RAZER', 'LOGITECH', 'MONSTER', 'INTEL', 'ASUS'].map(s => (
                  <span key={s} className="text-2xl font-black italic tracking-widest">{s}</span>
                ))}
             </div>
          </div>

          <div className="bg-red-600 p-12 space-y-8 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                <Target size={120} className="text-black" />
             </div>
             <div className="relative z-10">
                <h3 className="text-4xl md:text-6xl text-black leading-none mb-4">Want to Join?</h3>
                <p className="text-black/70 font-mono text-xs uppercase tracking-widest not-italic mb-8 max-w-md mx-auto">
                   Applications for the Vulkan Under-19 Academy are now open. Secure your path to the pro-circuit.
                </p>
                <Button className="h-16 px-12 bg-black text-white hover:bg-white hover:text-black font-black uppercase italic rounded-none transition-all">
                   APPLY_FOR_TRYOUTS
                </Button>
             </div>
          </div>
        </div>
      </section>

      <footer className="py-20 text-center border-t border-white/5 opacity-20">
         <p className="text-[9px] font-mono not-italic uppercase tracking-[1em]">Vulkan_Esports_Org // Data_Secured // 2026</p>
      </footer>

    </div>
  );
};

// --- 10. TAROT DEMO (The Full-Scroll Cosmic Oracle) ---
const Tarot_Demo = () => {
  const [active, setActive] = useState(false);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const readings = [
    { title: "The Star", msg: "A period of healing and renewed hope is entering your orbit." },
    { title: "The Moon", msg: "Trust your intuition; things are not as they appear on the surface." },
    { title: "The Sun", msg: "Absolute clarity and success are manifesting in your current path." }
  ];

  return (
    <div className="min-h-screen bg-[#050208] text-[#d4bfff] font-serif selection:bg-violet-500 selection:text-white overflow-x-hidden">
      
      {/* SECTION 1: THE VOID (Hero) */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative">
        {/* Animated Nebulas */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-violet-900/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[120px] rounded-full animate-pulse" />
        
        <div className="max-w-3xl w-full text-center relative z-10 space-y-12">
          <div className="space-y-4">
            <div className="flex justify-center gap-4 mb-4 opacity-50">
               <Moon size={20} className="animate-pulse" />
               <Star size={20} className="animate-spin-slow" />
               <Moon size={20} className="animate-pulse rotate-180" />
            </div>
            <h1 className="text-6xl md:text-[9rem] font-light tracking-[0.15em] uppercase leading-none italic">
              THE<br/>ORACLE
            </h1>
            <p className="text-xs font-mono tracking-[0.5em] text-violet-400 uppercase">Celestial Guidance // Batch_0.4</p>
          </div>

          {/* Interactive Card Draw Container */}
          <div 
            className={cn(
              "relative w-64 h-[400px] mx-auto transition-all duration-1000 cursor-pointer group",
              active ? "scale-105" : "hover:rotate-1"
            )}
            onClick={() => { setActive(true); setSelectedCard(Math.floor(Math.random() * 3)); }}
          >
            <div className={cn(
              "w-full h-full border-2 border-violet-400/20 rounded-[40px] p-2 transition-all duration-700",
              active ? "shadow-[0_0_80px_rgba(139,92,246,0.3)] border-violet-400/50" : "group-hover:border-violet-400/40"
            )}>
              <div className="w-full h-full bg-black/40 backdrop-blur-3xl border border-violet-400/10 rounded-[32px] flex flex-col items-center justify-center p-8 space-y-6">
                 {!active ? (
                   <>
                     <div className="text-6xl animate-bounce">✨</div>
                     <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-center leading-loose">
                       Tap to transmit <br/> your energy
                     </div>
                   </>
                 ) : (
                   <div className="animate-in fade-in zoom-in duration-700 text-center space-y-4">
                      <div className="text-5xl">🔮</div>
                      <h3 className="text-xl font-bold uppercase tracking-widest">{readings[selectedCard || 0].title}</h3>
                      <p className="text-[11px] leading-relaxed italic opacity-70">
                        "{readings[selectedCard || 0].msg}"
                      </p>
                      <button onClick={(e) => { e.stopPropagation(); setActive(false); }} className="text-[8px] font-mono uppercase tracking-widest pt-4 border-b border-violet-500/30">Draw Again</button>
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 animate-bounce">
           <div className="w-[1px] h-12 bg-gradient-to-b from-violet-400 to-transparent" />
        </div>
      </section>

      {/* SECTION 2: ALIGNMENT PROTOCOL (Services) */}
      <section className="py-32 px-6 max-w-6xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.5em] text-violet-400">/// Alignment_Protocol</h2>
          <p className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase">Divine Offerings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {[
            { title: "Shadow Work", price: "₹2,499", desc: "Identify and integrate the hidden aspects of your subconscious." },
            { title: "Yearly Path", price: "₹5,999", desc: "A 12-card spread mapping your trajectory for the next solar cycle." },
            { title: "Relational Sync", price: "₹1,899", desc: "Understand the karmic tether between you and another soul." }
          ].map((item, i) => (
            <div key={i} className="group bg-neutral-950 border border-white/5 p-12 hover:bg-violet-950/20 hover:border-violet-500/30 transition-all cursor-pointer text-center md:text-left">
               <div className="text-violet-500 mb-6 text-sm font-mono">MODALITY_0{i+1}</div>
               <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tight">{item.title}</h3>
               <div className="text-violet-400 font-bold mb-6 italic">{item.price}</div>
               <p className="text-xs text-neutral-500 leading-relaxed group-hover:text-neutral-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE SACRED SHOP (Bento) */}
      <section className="py-32 bg-black border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div className="space-y-8">
                <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-none">The<br/>Apothecary.</h2>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
                  Hand-sourced crystals and ritual tools, charged under the specific lunar phases they were acquired in. 
                </p>
                <div className="flex gap-4">
                   <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                      <div className="text-xl font-bold">120+</div>
                      <div className="text-[8px] uppercase tracking-widest opacity-40">Artifacts Sold</div>
                   </div>
                   <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                      <div className="text-xl font-bold">4.9/5</div>
                      <div className="text-[8px] uppercase tracking-widest opacity-40">Soul Feedback</div>
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4 h-[400px]">
                <div className="bg-neutral-900 rounded-[32px] overflow-hidden relative group">
                   <Image src="https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?q=80&w=600" alt="Crystal" fill className="object-cover opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                   <div className="absolute bottom-4 left-4 text-[10px] font-bold uppercase">Crystals</div>
                </div>
                <div className="bg-violet-600 rounded-[32px] flex items-center justify-center p-8 text-black text-center group">
                   <Moon size={40} className="group-hover:rotate-45 transition-transform duration-500" />
                </div>
                <div className="col-span-2 bg-neutral-900 rounded-[32px] overflow-hidden relative group">
                   <Image src="https://images.unsplash.com/photo-1633534522810-7080f4f913d8?q=80&w=1000" alt="Incense" fill className="object-cover opacity-30 group-hover:opacity-60 transition-all duration-1000" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <Button variant="outline" className="border-white/20 text-white rounded-full uppercase text-[10px] tracking-widest bg-black/40 backdrop-blur-md">Browse Essentials</Button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FINAL CTA */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-xl mx-auto space-y-12 relative z-10">
          <div className="space-y-4">
            <h2 className="text-6xl font-black italic tracking-tighter uppercase text-white">Trust the<br/>Cosmos.</h2>
            <p className="text-xs uppercase tracking-[0.4em] text-violet-400 font-bold">Next Ritual Opening: March 20</p>
          </div>
          
          <div className="flex flex-col gap-4">
            <Button className="h-20 bg-violet-600 hover:bg-violet-500 text-black font-black text-xl uppercase tracking-widest rounded-none shadow-[0_0_50px_rgba(139,92,246,0.3)]">
              BOOK A READING
            </Button>
            <p className="text-[9px] font-mono text-neutral-600 uppercase tracking-widest">
              Digital Delivery // Secure Ritual Spaces
            </p>
          </div>
        </div>
      </section>

      <footer className="pb-16 text-center opacity-20">
         <p className="text-[8px] font-black uppercase tracking-[1em]">The_Oracle // Synchronized_on_the_Grid // 2026</p>
      </footer>

    </div>
  );
};

// --- 11. BOBA POP-UP DEMO (The Full-Scroll Kawaii Brew) ---
const Boba_Demo = () => {
  return (
    <div className="min-h-screen bg-[#fdf6e3] text-[#3d4432] font-sans selection:bg-[#6b8e23] selection:text-white overflow-x-hidden">
      
      {/* SECTION 1: THE MATCHA HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Soft Organic Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#e2efda] blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#f0f4ea] blur-[100px] rounded-full animate-pulse" />
        
        <div className="max-w-4xl w-full text-center relative z-10 space-y-8">
          <div className="inline-block px-6 py-2 rounded-full bg-white border-2 border-[#d4e4bc] text-[#6b8e23] text-[10px] font-black uppercase tracking-[0.3em] shadow-sm animate-bounce">
            🧋 Freshly Brewed Today
          </div>

          <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter leading-[0.8] uppercase italic">
            MOCHI<br/><span className="text-[#6b8e23]">_SIP</span>
          </h1>
          
          <p className="text-lg md:text-2xl max-w-xl mx-auto text-neutral-500 font-medium leading-relaxed">
            Handcrafted ceremonial matcha and slow-cooked honey pearls. 
            Find our roaming truck or skip the line online.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button className="h-20 px-12 bg-[#3d4432] hover:bg-[#2d3326] text-white font-black text-lg rounded-[24px] shadow-2xl transition-all active:scale-95">
              ORDER ONLINE
            </Button>
            <Button variant="outline" className="h-20 px-12 border-2 border-[#3d4432] text-[#3d4432] hover:bg-[#3d4432] hover:text-white font-black text-lg rounded-[24px] transition-all">
              TRACK TRUCK
            </Button>
          </div>
        </div>

        {/* Floating Fruit/Pearls FX */}
        <div className="absolute top-20 right-20 text-4xl animate-bounce delay-75">🍵</div>
        <div className="absolute bottom-40 left-20 text-4xl animate-bounce delay-150">🍓</div>
      </section>

      {/* SECTION 2: THE MENU MATRIX */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-xs font-black uppercase tracking-[0.5em] text-[#6b8e23]">/// Current_Drafts</h2>
          <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Signature Blends.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Ceremonial Matcha', desc: 'Stone-ground Uji matcha + oat milk.', icon: '🍵', color: 'bg-[#e2efda]' },
            { name: 'Ube Cloud', desc: 'Purple yam swirl + salty cream cap.', icon: '☁️', color: 'bg-[#f3e8ff]' },
            { name: 'Brown Sugar', desc: 'Slow-cooked pearls + tiger syrup.', icon: '🐯', color: 'bg-[#ffedd5]' }
          ].map((drink, i) => (
            <div key={i} className="bg-white p-8 rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border-b-[12px] border-neutral-100 hover:border-[#d4e4bc] hover:translate-y-[-12px] transition-all duration-500 group">
               <div className={cn("w-full aspect-square rounded-[32px] mb-8 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform", drink.color)}>
                 {drink.icon}
               </div>
               <h3 className="font-black uppercase text-2xl mb-2">{drink.name}</h3>
               <p className="text-sm text-neutral-400 font-medium leading-relaxed">{drink.desc}</p>
               <div className="mt-8 flex justify-between items-center">
                  <span className="font-black text-xl">₹280</span>
                  <div className="w-10 h-10 bg-[#3d4432] rounded-full flex items-center justify-center text-white">+</div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: LIVE TRACKER (The GPS HUD) */}
      <section className="py-24 bg-[#3d4432] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">
                On the <br/> <span className="text-green-400">Move.</span>
              </h2>
              <p className="text-neutral-300 text-sm leading-relaxed max-w-sm">
                Our mobile unit changes location daily to serve the freshest batches. Turn on alerts to find us first.
              </p>
              
              <div className="space-y-4">
                <div className="p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-between">
                   <div>
                     <div className="text-[10px] font-mono text-green-400 uppercase tracking-widest mb-1">Current Base</div>
                     <div className="text-xl font-bold uppercase tracking-tight">District 7 // Park Ave</div>
                   </div>
                   <div className="w-3 h-3 bg-green-500 rounded-full animate-ping" />
                </div>
                <div className="p-6 bg-white/5 border border-white/10 rounded-3xl opacity-40">
                   <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Next Deployment</div>
                   <div className="text-xl font-bold uppercase tracking-tight">Tech Park // Gate 4</div>
                </div>
              </div>
            </div>

            <div className="aspect-square bg-black/40 rounded-[48px] border-8 border-white/5 relative overflow-hidden flex items-center justify-center">
               <div className="text-[10px] font-mono uppercase tracking-[0.5em] opacity-20 rotate-45">Map_Engine_V2</div>
               <div className="absolute w-24 h-24 bg-green-500/20 blur-3xl animate-pulse" />
               <Button className="relative z-10 bg-white text-black font-black px-8 h-14 rounded-full">OPEN LIVE MAP</Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE COMMUNITY DROP */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-12">
           <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-none">Stay <br/> Sweet.</h2>
           <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-white rounded-[32px] overflow-hidden rotate-[-2deg] shadow-xl">
                 <Image src="https://images.unsplash.com/photo-1558857563-b371f30bb673?q=80&w=600" alt="Boba" fill className="object-cover" />
              </div>
              <div className="aspect-square bg-white rounded-[32px] overflow-hidden rotate-[2deg] shadow-xl">
                 <Image src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600" alt="Matcha" fill className="object-cover" />
              </div>
           </div>
           
           <div className="space-y-6 pt-8">
              <p className="text-neutral-400 font-mono text-[10px] uppercase tracking-[0.4em]">Join 12K+ Boba Enthusiasts</p>
              <Button className="w-full h-20 bg-[#3d4432] text-white hover:bg-green-600 font-black text-xl uppercase tracking-widest rounded-[32px] transition-all">
                 JOIN THE CLUB
              </Button>
           </div>
        </div>
      </section>

      <footer className="pb-16 text-center opacity-30">
         <p className="text-[8px] font-black uppercase tracking-[0.6em]">Mochi_Sip // Global_Refreshment_Protocol // 2026</p>
      </footer>

    </div>
  );
};

// --- 12. MECHANICAL KEYBOARD DEMO (The Full-Scroll Hardware Hub) ---
const Keyboard_Demo = () => {
  return (
    <div className="min-h-screen bg-[#050507] text-teal-400 font-mono selection:bg-teal-500 selection:text-black overflow-x-hidden">
      
      {/* SECTION 1: THE SPEC HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden border-b border-teal-900/20">
        {/* Retro Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        
        <div className="max-w-6xl w-full bg-[#0a0a0f] border border-teal-500/20 p-8 md:p-20 relative z-10 shadow-[0_0_100px_rgba(20,184,166,0.05)]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent shadow-[0_0_20px_#14b8a6]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-teal-500/30 bg-teal-500/10 text-[10px] uppercase tracking-[0.4em] text-teal-300">
                Acoustic_Grade: Premium
              </div>
              <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase italic leading-[0.8]">
                SHIFT<br/><span className="text-teal-500 underline decoration-teal-500/30 underline-offset-8">LUXE</span>
              </h1>
              <p className="text-sm md:text-lg text-neutral-500 max-w-md leading-relaxed">
                Precision-machined aluminum assemblies for the elite typist. Optimized for the ultimate "thock."
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="h-14 px-10 bg-teal-500 hover:bg-white text-black font-black uppercase tracking-widest rounded-none transition-all shadow-[0_0_30px_rgba(20,184,166,0.2)]">
                  JOIN_GROUP_BUY
                </Button>
                <Button variant="outline" className="h-14 px-10 border-teal-500/40 text-teal-400 hover:bg-teal-500 hover:text-black font-black uppercase tracking-widest rounded-none transition-all">
                  VIEW_SPECS
                </Button>
              </div>
            </div>

            <div className="relative aspect-video bg-black/40 border border-teal-500/10 p-2 rounded-sm group overflow-hidden">
               <Image src="https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1000" alt="Keyboard" fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-[3s]" />
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
                  <div className="w-20 h-20 bg-teal-500/10 border border-teal-500/40 rounded-full flex items-center justify-center text-teal-500 cursor-pointer hover:bg-teal-500 hover:text-black transition-all">
                    <Volume2 size={40} className="animate-pulse" />
                  </div>
                  <span className="mt-4 text-[10px] font-black uppercase tracking-widest text-teal-500 bg-black/60 px-3 py-1">Listen: Creamy_Liners.wav</span>
               </div>
            </div>
          </div>
        </div>

        {/* Binary Scroll Ticker */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-20">
          <div className="text-[8px] flex gap-2"><span>01010</span><span>11001</span><span>00110</span></div>
          <div className="w-px h-16 bg-gradient-to-b from-teal-500 to-transparent" />
        </div>
      </section>

      {/* SECTION 2: EXPLODED VIEW (The Parts) */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20 border-b border-teal-500/10 pb-10">
           <div>
             <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-none">Anatomy_Of_Thock</h2>
             <p className="text-xs text-neutral-500 mt-4 uppercase tracking-[0.3em]">Component Breakdown // Ver_4.0</p>
           </div>
           <div className="flex gap-4">
              <div className="text-right">
                <div className="text-[10px] text-neutral-500 uppercase mb-1">Weight</div>
                <div className="text-2xl font-black text-white">2.4 KG</div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 bg-teal-500/10 border border-teal-500/10">
          {[
            { title: "Gasket Mount", desc: "Poron strips for a flexible, bouncy typing feel.", icon: Layers },
            { title: "FR4 Plate", desc: "Balanced flex and acoustics for everyday use.", icon: Box },
            { title: "Brass Internal", desc: "2.4kg total weight for zero desk slippage.", icon: Target },
            { title: "Hot-Swap PCB", desc: "Modify switches in seconds. No soldering.", icon: Cpu },
            { title: "RGB Underglow", desc: "16.8M color spectrum programmable via VIA.", icon: Zap },
            { title: "CNC Case", desc: "Solid 6061 aluminum milled to 0.01mm tolerance.", icon: ShieldCheck }
          ].map((part, i) => (
            <div key={i} className="bg-[#050507] p-10 group hover:bg-teal-950/20 transition-all cursor-help">
               <part.icon className="text-teal-500 mb-6 group-hover:scale-110 transition-transform" size={24} />
               <h3 className="text-xl font-bold text-white mb-2 uppercase italic">{part.title}</h3>
               <p className="text-xs text-neutral-500 leading-relaxed uppercase">{part.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: GROUP BUY STATUS (Urgency) */}
      <section className="py-32 bg-[#0a0a0f] border-y border-teal-500/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000')] bg-cover bg-center grayscale" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="bg-black/80 border-2 border-teal-500 p-10 md:p-16 space-y-12">
            <div className="flex justify-between items-start">
               <div>
                  <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase text-white leading-none">OBELISK_65</h2>
                  <p className="text-teal-500 font-mono text-xs uppercase tracking-[0.5em] mt-2">Active_Group_Buy // End_March_30</p>
               </div>
               <div className="text-right">
                  <div className="text-6xl font-black text-white italic">₹18,999</div>
                  <div className="text-[10px] text-neutral-500 uppercase mt-2">Base_Kit_Config</div>
               </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em]">
                <span>MOQ_Progress: 652 / 1000 Units</span>
                <span className="text-teal-500">Tier_1_Status: REACHED</span>
              </div>
              <div className="w-full h-4 bg-neutral-900 rounded-none overflow-hidden border border-white/5 p-1">
                 <div className="h-full bg-teal-500 shadow-[0_0_20px_#14b8a6] transition-all duration-1000" style={{ width: '65.2%' }} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Button className="h-20 bg-teal-500 hover:bg-white text-black font-black text-xl uppercase tracking-widest rounded-none shadow-[0_0_50px_rgba(20,184,166,0.3)]">
                  CLAIM_MY_UNIT
               </Button>
               <Button variant="outline" className="h-20 border-white/20 text-white font-black text-xl uppercase tracking-widest rounded-none hover:bg-white hover:text-black">
                  CONFIG_BUILDER
               </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE TYPING CLUB (Social) */}
      <section className="py-40 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-12">
           <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-none">Sync_The_Desk.</h2>
           <div className="flex justify-center gap-12 opacity-30 hover:opacity-100 transition-opacity">
              {['REDDIT', 'DISCORD', 'INSTAGRAM', 'GEEKHACK'].map(s => (
                <span key={s} className="text-[10px] font-black uppercase tracking-[0.4em] cursor-pointer hover:text-teal-500">{s}</span>
              ))}
           </div>
           <p className="text-[9px] font-mono uppercase tracking-[0.8em] text-neutral-700">Hardware_Deployment_Protocol // 2026</p>
        </div>
      </section>

    </div>
  );
};

// --- 13. VINTAGE FILM DEMO (The Full-Scroll Analog Boutique) ---
const Film_Demo = () => {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#2d2d2d] font-serif selection:bg-amber-100 selection:text-amber-900 overflow-x-hidden">
      
      {/* SECTION 1: THE GRAIN HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative">
        {/* Soft Analog Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none z-20" />
        
        <header className="fixed top-20 left-0 right-0 z-[50] px-6 py-4 flex justify-center pointer-events-none">
          <div className="max-w-6xl w-full flex justify-between items-center bg-white/40 backdrop-blur-xl border border-black/5 p-2 pl-6 rounded-full pointer-events-auto shadow-sm">
            <div className="flex items-center gap-2 text-[10px] font-mono font-black tracking-[0.3em] uppercase">
              Grain & Glass // v.26
            </div>
            <div className="hidden md:flex gap-8 text-[9px] font-bold text-neutral-500 uppercase tracking-widest">
              <span>Cameras</span><span>Film</span><span>Lab</span>
            </div>
            <Button className="bg-[#1a1a1a] text-white font-bold text-[9px] rounded-full px-6 h-9 uppercase tracking-widest">
              SHOP NOW
            </Button>
          </div>
        </header>

        <div className="max-w-5xl w-full text-center relative z-10 space-y-10">
          <span className="text-[10px] font-mono uppercase tracking-[0.6em] text-amber-800 animate-in fade-in duration-1000">
            [ ESTABLISHED 1994 ]
          </span>
          
          <h1 className="text-7xl md:text-[12rem] font-black tracking-tighter text-[#1a1a1a] leading-[0.8] uppercase">
            GRAIN <br/> <span className="italic font-light">&</span> GLASS.
          </h1>
          
          <p className="text-lg md:text-2xl max-w-xl mx-auto text-neutral-600 leading-relaxed italic">
            Refurbished optics, rare film stocks, and professional developing for the modern analog purist.
          </p>

          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="h-16 px-12 bg-[#1a1a1a] hover:bg-amber-900 text-white font-bold uppercase tracking-widest rounded-none transition-all">
              EXPLORE INVENTORY
            </Button>
            <Button variant="outline" className="h-16 px-12 border-black/10 text-black font-bold uppercase tracking-widest rounded-none hover:bg-black hover:text-white transition-all">
              LAB SERVICES
            </Button>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 flex flex-col items-center gap-4">
           <span className="text-[8px] font-mono uppercase tracking-[0.4em] rotate-90 translate-y-8">View_Catalogue</span>
           <div className="w-px h-12 bg-black" />
        </div>
      </section>

      {/* SECTION 2: THE CURATED GRID (Inventory) */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-black/10 pb-8">
           <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">The_Archive</h2>
           <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest">Sourced // Tested // Verified</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200 border border-neutral-200">
          {[
            { name: "Contax T2", price: "₹85,000", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000", tag: "MINT", spec: "Zeiss 38mm f/2.8" },
            { name: "Olympus Mju II", price: "₹24,500", img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1000", tag: "TESTED", spec: "35mm f/2.8 Fixed" },
            { name: "Leica M6", price: "₹4,20,000", img: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?q=80&w=1000", tag: "RARE", spec: "Rangefinder Body" },
            { name: "Kodak Portra 400", price: "₹1,850", img: "https://images.unsplash.com/photo-1590595906931-81f04f0ccebb?q=80&w=1000", tag: "FRESH", spec: "5 Roll Pro-Pack" }
          ].map((item, i) => (
            <div key={i} className="bg-[#faf9f6] p-8 md:p-12 group cursor-pointer transition-colors hover:bg-white">
               <div className="aspect-[4/3] relative overflow-hidden mb-8 border border-black/5">
                  <Image 
                    src={item.img} 
                    alt={item.name} fill className="object-cover sepia-[0.3] group-hover:sepia-0 group-hover:scale-105 transition-all duration-1000" 
                  />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 text-[8px] font-mono font-bold tracking-[0.2em]">{item.tag}</div>
               </div>
               <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-3xl font-bold tracking-tighter uppercase">{item.name}</h3>
                    <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-1">{item.spec}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black tracking-tight">{item.price}</div>
                    <div className="text-[10px] font-mono uppercase text-amber-700 font-bold mt-1">Ready to ship</div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: LAB SERVICES (Development) */}
      <section className="py-24 bg-[#1a1a1a] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="space-y-10">
                <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-[0.8]">
                  The <br/> <span className="text-amber-600">Darkroom.</span>
                </h2>
                <p className="text-neutral-400 text-sm md:text-lg leading-relaxed max-w-md">
                  Professional C-41, E-6, and B&W development. Scanned at 4000DPI on our Noritsu HS-1800 for the highest dynamic range possible.
                </p>
                <div className="grid grid-cols-2 gap-8">
                   <div className="border-l border-white/10 pl-6">
                      <div className="text-2xl font-black italic">24 HR</div>
                      <div className="text-[9px] uppercase tracking-widest text-neutral-500 mt-1">Turnaround</div>
                   </div>
                   <div className="border-l border-white/10 pl-6">
                      <div className="text-2xl font-black italic">4K</div>
                      <div className="text-[9px] uppercase tracking-widest text-neutral-500 mt-1">Res Scans</div>
                   </div>
                </div>
                <Button className="w-full h-16 bg-amber-600 hover:bg-amber-500 text-black font-black uppercase tracking-widest rounded-none">
                  ORDER DEVELOPING
                </Button>
             </div>
             
             <div className="relative aspect-square grayscale contrast-125 border-8 border-white/5">
                <Image src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000" alt="Film Portrait" fill className="object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE COMMUNITY (Footer) */}
      <section className="py-40 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-12">
           <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none text-[#1a1a1a]">Preserve <br/> the Moment.</h2>
           <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.4em]">Join our analog network for drop alerts.</p>
           
           <div className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="EMAIL_ADDRESS" 
                className="bg-transparent border-b-2 border-black/10 py-4 text-center font-mono focus:border-amber-700 outline-none transition-all" 
              />
              <Button className="h-16 bg-[#1a1a1a] text-white font-bold uppercase tracking-widest rounded-none hover:bg-amber-800 transition-all">
                SUBSCRIBE TO THE GRID
              </Button>
           </div>
        </div>
      </section>

      <footer className="pb-16 text-center opacity-40">
         <p className="text-[8px] font-mono font-bold uppercase tracking-[0.8em]">Grain_&_Glass // Analog_Infrastructure // 2026</p>
      </footer>

    </div>
  );
};

// --- 14. SNEAKER CUSTOMS DEMO (The Full-Scroll Hype Lab) ---
const Sneaker_Custom_Demo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-black overflow-x-hidden">
      
      {/* SECTION 1: THE ATELIER HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Glowing Industrial Aura */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[50%] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
        
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-orange-600 to-amber-400 rounded-[40px] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative aspect-square bg-neutral-900 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
               <Image 
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000" 
                alt="Custom Sneaker" fill className="object-cover group-hover:scale-110 transition-transform duration-[3s]" 
               />
               <div className="absolute top-6 left-6 bg-orange-600 text-black font-black px-4 py-1.5 text-[10px] uppercase italic tracking-[0.2em] shadow-xl">
                 Active_Commission_042
               </div>
            </div>
          </div>

          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-neutral-400">Status: Booking_April</span>
              </div>
              <h1 className="text-7xl md:text-[10rem] font-black italic tracking-tighter leading-[0.8] uppercase">
                ART<br/><span className="text-orange-500">WALK.</span>
              </h1>
              <p className="text-lg md:text-xl text-neutral-400 font-medium leading-relaxed max-w-md mx-auto lg:mx-0 border-l-4 border-orange-600 pl-6">
                We don't paint shoes. We re-engineer identity. Factory-grade finish. Museum-grade detail.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="h-20 px-12 bg-orange-600 hover:bg-orange-500 text-black font-black text-xl uppercase tracking-widest rounded-3xl shadow-[0_0_50px_rgba(234,88,12,0.3)] transition-all">
                REQUEST CUSTOM
              </Button>
              <Button variant="outline" className="h-20 px-12 border-white/10 text-white font-black text-xl uppercase tracking-widest rounded-3xl hover:bg-white hover:text-black transition-all">
                BROWSE VAULT
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll HUD */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
           <div className="w-px h-16 bg-gradient-to-b from-orange-500 to-transparent" />
           <span className="text-[8px] font-mono uppercase tracking-[0.8em] rotate-90 translate-y-10">Inspect_Detail</span>
        </div>
      </section>

      {/* SECTION 2: MACRO SHOWCASE (The Specs) */}
      <section className="py-32 px-6 max-w-7xl mx-auto space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-10">
           <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">The_Standard</h2>
           <span className="text-[10px] font-mono text-orange-500 uppercase tracking-[0.5em]">Architecture // Durability // Aesthetic</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Prep_Protocol", desc: "Industrial-grade deglazing to ensure permanent pigment bonding." },
            { title: "Chrome_Hardware", desc: "Customized eyelets and lace dubraes in liquid silver finish." },
            { title: "Kevlar_Stitching", desc: "Reinforced seams for high-wear areas using tactical thread." }
          ].map((item, i) => (
            <div key={i} className="group bg-neutral-900/50 border border-white/5 p-10 rounded-[40px] hover:bg-orange-600/5 hover:border-orange-600/30 transition-all duration-500">
               <div className="text-orange-500 font-mono text-xs mb-8">0{i+1} //</div>
               <h3 className="text-2xl font-black uppercase italic mb-4">{item.title}</h3>
               <p className="text-sm text-neutral-500 leading-relaxed group-hover:text-neutral-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE VAULT (Gallery Ticker) */}
      <section className="py-24 bg-neutral-950 border-y border-white/5 overflow-hidden">
        <div className="flex gap-4 items-center animate-marquee whitespace-nowrap">
           {[1, 2].map((g) => (
             <div key={g} className="flex gap-4 items-center">
               {[1, 2, 3, 4, 5].map((i) => (
                 <div key={i} className="w-[300px] md:w-[450px] aspect-[4/3] relative rounded-[32px] overflow-hidden group cursor-crosshair">
                    <Image 
                      src={`https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800`} 
                      alt="Work" fill className="object-cover opacity-50 group-hover:opacity-100 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all">
                       <span className="text-[10px] font-black uppercase text-orange-500 tracking-widest">Project: Cyber_Force</span>
                    </div>
                 </div>
               ))}
             </div>
           ))}
        </div>
      </section>

      {/* SECTION 4: COMMISSION GATE (CTA) */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-2xl mx-auto space-y-12 relative z-10">
          <div className="w-20 h-20 bg-orange-600 rounded-[28px] flex items-center justify-center mx-auto rotate-12 shadow-2xl shadow-orange-900/40">
             <Zap size={40} className="text-black -rotate-12" />
          </div>
          
          <div className="space-y-4">
             <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none">Step_Into<br/>Reality.</h2>
             <p className="text-xs uppercase tracking-[0.5em] text-neutral-500 font-bold italic">Global Shipping // Certified Authenticity</p>
          </div>

          <div className="flex flex-col gap-4 max-w-sm mx-auto pt-10">
            <Button className="h-24 bg-white text-black hover:bg-orange-500 font-black text-2xl uppercase tracking-widest rounded-none transition-all shadow-[0_0_80px_rgba(255,255,255,0.1)]">
              CLAIM SLOT
            </Button>
            <p className="text-[9px] font-mono uppercase text-neutral-600 tracking-widest">
              Base Service starts at ₹12,000 // Client Provides Footwear
            </p>
          </div>
        </div>
      </section>

      <footer className="pb-16 text-center opacity-20">
         <p className="text-[8px] font-black uppercase tracking-[1.5em]">Art_Walk_Lab // High_Fidelity_Wearables // 2026</p>
      </footer>

    </div>
  );
};

// --- 15. SNEAKER RESTORATION DEMO (The Surgery) ---
// --- 15. SNEAKER RESTORATION DEMO (The Full-Scroll Surgery Lab) ---
const Sneaker_Restore_Demo = () => {
  const [slider, setSlider] = useState(50);
  
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-cyan-100 selection:text-cyan-900 overflow-x-hidden">
      
      {/* SECTION 1: THE DIAGNOSTIC HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Sterile Glow FX */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-5xl w-full text-center relative z-10 space-y-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-cyan-100 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-cyan-600 font-black uppercase tracking-[0.3em]">Surgery_Unit_04 Active</span>
            </div>
            <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-[0.85] uppercase text-slate-950">
              BACK FROM <br/> <span className="text-cyan-600 italic">THE DEAD.</span>
            </h1>
            <p className="text-sm md:text-lg text-slate-500 font-medium max-w-xl mx-auto uppercase tracking-widest">
              Premium restoration for archived footwear. We treat every pair like a high-stakes surgery.
            </p>
          </div>

          {/* THE INTERACTIVE SURGERY SLIDER */}
          <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-[48px] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,186,211,0.15)] border-[12px] border-white group cursor-ew-resize">
            {/* After Image (The Result) */}
            <Image 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1400" 
              alt="After" fill className="object-cover" 
            />
            
            {/* Before Image (The Damage - Clipped) */}
            <div 
              className="absolute inset-0 overflow-hidden border-r-4 border-white/50 z-10" 
              style={{ width: `${slider}%` }}
            >
              <div className="relative w-[100vw] h-full"> {/* Maintain aspect ratio despite clipping */}
                <Image 
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1400" 
                  alt="Before" fill className="object-cover grayscale brightness-50 sepia-[0.2]" 
                />
              </div>
              <div className="absolute top-10 left-10 bg-black/80 backdrop-blur-md text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg">
                Condition: Critical
              </div>
            </div>

            <div className="absolute top-10 right-10 bg-cyan-600 text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg z-20 shadow-lg">
              Result: Factory_Fresh
            </div>

            {/* Hidden Input Range Slider */}
            <input 
              type="range" min="0" max="100" value={slider} 
              onChange={(e) => setSlider(parseInt(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 z-30 cursor-ew-resize"
            />
            
            {/* Visual Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none shadow-[0_0_20px_rgba(255,255,255,0.8)]"
              style={{ left: `${slider}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl">
                 <div className="flex gap-1">
                    <div className="w-1 h-3 bg-cyan-500 rounded-full" />
                    <div className="w-1 h-3 bg-cyan-500 rounded-full" />
                 </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="h-20 px-12 bg-slate-950 hover:bg-cyan-600 text-white font-black text-xl rounded-3xl transition-all shadow-2xl">
              BOOK A SURGERY
            </Button>
            <Button variant="outline" className="h-20 px-12 border-slate-200 bg-white text-slate-950 font-black text-xl rounded-3xl transition-all">
              VIEW CASE STUDIES
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 2: SERVICE TIERS (The Matrix) */}
      <section className="py-32 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-cyan-600">/// Treatment_Menu</h2>
          <p className="text-4xl md:text-7xl font-black uppercase tracking-tight text-slate-900">Lab Procedures.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Deep Clean", price: "₹1,499", desc: "Internal & external ozone sterilization + steam scrub." },
            { title: "Un-yellowing", price: "₹2,499", desc: "Chemical de-oxidation of oxidized midsoles and cages." },
            { title: "Sole Swap", price: "₹4,999", desc: "Complete structural transplant of donor outsoles." },
            { title: "Detail Repaint", price: "₹3,999", desc: "Precision pigment matching and airbrush factory finish." }
          ].map((s, i) => (
            <div key={i} className="bg-white border border-slate-200 p-8 rounded-[32px] hover:border-cyan-500 hover:shadow-xl hover:translate-y-[-8px] transition-all duration-500 group">
               <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                  <ShieldCheck size={24} />
               </div>
               <h3 className="text-xl font-black uppercase mb-1">{s.title}</h3>
               <div className="text-cyan-600 font-bold mb-4">{s.price}</div>
               <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE LOGISTICS (Global Routing) */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
           <div className="space-y-8">
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] italic">
                Ship to <br/> <span className="text-cyan-500">The Lab.</span>
              </h2>
              <p className="text-slate-400 text-sm md:text-lg leading-relaxed max-w-sm">
                We accept deliveries from all major metros. Secure transit, insurance coverage, and 24/7 internal tracking.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                    <div className="text-2xl font-black italic">5-7 DAYS</div>
                    <div className="text-[8px] uppercase tracking-widest text-neutral-500 mt-1">Lead Time</div>
                 </div>
                 <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                    <div className="text-2xl font-black italic">PAN_INDIA</div>
                    <div className="text-[8px] uppercase tracking-widest text-neutral-500 mt-1">Coverage</div>
                 </div>
              </div>
           </div>
           
           <div className="relative aspect-square bg-cyan-600 rounded-[48px] p-1 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-0 transition-opacity" />
              <Image 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000" 
                alt="Logistics" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <Button className="h-16 px-10 bg-white text-black font-black uppercase rounded-full">GENERATE SHIPPING LABEL</Button>
              </div>
           </div>
        </div>
      </section>

      {/* SECTION 4: THE CTA (Footer) */}
      <section className="py-40 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-12">
           <div className="w-24 h-24 bg-cyan-100 rounded-[32px] flex items-center justify-center mx-auto shadow-2xl shadow-cyan-200">
              <Droplets size={48} className="text-cyan-600" />
           </div>
           <div className="space-y-4">
              <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-none text-slate-950">Rescue_Mode.</h2>
              <p className="text-xs uppercase tracking-[0.5em] text-slate-400 font-bold italic">Preserving Culture // One Sole at a Time</p>
           </div>
           
           <div className="pt-8">
              <Button className="w-full h-24 bg-cyan-600 text-white hover:bg-slate-950 font-black text-2xl uppercase tracking-widest rounded-[32px] transition-all shadow-[0_20px_60px_rgba(6,182,212,0.3)]">
                 INITIALIZE SURGERY
              </Button>
           </div>
        </div>
      </section>

      <footer className="pb-16 text-center opacity-40">
         <p className="text-[8px] font-black uppercase tracking-[1em] text-slate-500">Surgery_Unit // Built_on_Next_JS // 2026</p>
      </footer>

    </div>
  );
};

// --- 16. K-POP DANCE DEMO (The Full-Scroll Performance Stage) ---
const Dance_Demo = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-hidden">
      
      {/* SECTION 1: THE MAIN STAGE (Hero) */}
      <section className="min-h-[100svh] flex flex-col justify-between p-6 md:p-12 relative overflow-hidden">
        {/* Dynamic Stage Lighting FX */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-900/40 via-black to-blue-900/40 opacity-60" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-pink-600/10 blur-[120px] rounded-full animate-pulse" />
        </div>

        <header className="relative z-10 flex justify-between items-start">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter italic leading-none">ECLIPSE<br/><span className="text-pink-500">_CREW</span></h1>
            <p className="text-[8px] font-mono uppercase tracking-[0.4em] text-neutral-500">Global_Identity_Confirmed</p>
          </div>
          <div className="flex gap-3">
            <div className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:bg-pink-600 hover:border-pink-500 transition-all cursor-pointer group">
              <Users size={20} className="group-hover:scale-110 transition-transform" />
            </div>
            <div className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:bg-pink-600 hover:border-pink-500 transition-all cursor-pointer group">
              <Camera size={20} className="group-hover:scale-110 transition-transform" />
            </div>
          </div>
        </header>

        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 bg-pink-600 text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(219,39,119,0.4)]">
              <span className="w-1.5 h-1.5 bg-black rounded-full animate-ping" /> New_Video_Out
            </div>
            <h2 className="text-[18vw] md:text-[12rem] font-black tracking-tighter leading-[0.8] uppercase italic">
              MOVE<br/>OR<span className="text-pink-600 not-italic">_</span>DIE.
            </h2>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6">
            <div className="group relative w-full md:w-[450px] aspect-video bg-neutral-900 rounded-[32px] overflow-hidden border border-white/10 shadow-2xl transition-all hover:border-pink-500/50">
               <Image 
                src="https://images.unsplash.com/photo-1535525153412-5a42439a210d?q=80&w=1000" 
                alt="Latest Performance" fill className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
               />
               <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-transparent transition-colors">
                  <div className="w-14 h-14 bg-pink-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Zap size={24} fill="white" className="text-white" />
                  </div>
               </div>
               <div className="absolute bottom-6 left-6 text-[10px] font-black uppercase tracking-widest bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg">
                 Venom // Choreography_Cover
               </div>
            </div>
            <Button className="h-auto md:flex-1 bg-pink-600 hover:bg-pink-500 text-white font-black text-2xl uppercase tracking-widest rounded-[32px] shadow-[0_20px_50px_rgba(219,39,119,0.2)] py-10 md:py-0 transition-all active:scale-95">
              BOOK THE CREW
            </Button>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3 opacity-30 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="w-px h-12 bg-gradient-to-b from-pink-500 to-transparent" />
          <span className="text-[8px] font-mono uppercase tracking-[0.5em]">Scroll_The_Feed</span>
        </div>
      </section>

      {/* SECTION 2: THE ROSTER (Member Focus) */}
      <section className="py-32 px-6 max-w-7xl mx-auto space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-10">
           <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none">The_Unit.</h2>
           <span className="text-[10px] font-mono text-pink-500 uppercase tracking-[0.5em]">Class_S // Performers</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "Minh", pos: "Leader", img: "https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=800" },
            { name: "Sora", pos: "Main Dancer", img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800" },
            { name: "Jax", pos: "Visual", img: "https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=800" },
            { name: "Luna", pos: "Center", img: "https://images.unsplash.com/photo-1516471841702-c1e52b80153c?q=80&w=800" },
          ].map((m, i) => (
            <div key={i} className="group relative aspect-[3/4] bg-neutral-900 rounded-[24px] overflow-hidden border border-white/5 hover:border-pink-500/50 transition-all">
               <Image src={m.img} alt={m.name} fill className="object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
               <div className="absolute bottom-6 left-6">
                  <div className="text-[10px] font-black text-pink-500 uppercase mb-1">{m.pos}</div>
                  <div className="text-2xl font-black uppercase italic tracking-tight">{m.name}</div>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE CIRCUIT (Workshops) */}
      <section className="py-24 bg-neutral-950 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
             <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">Workshop_Circuit</h2>
             <p className="text-xs font-mono text-neutral-500 uppercase tracking-[0.3em]">Master the movement // Limited Capacity</p>
          </div>

          <div className="space-y-3">
             {[
               { title: "Advanced_Dynamics", city: "Seoul", date: "MAR 22", slots: "4 LEFT" },
               { title: "Street_Fundamentals", city: "Tokyo", date: "APR 05", slots: "OPEN" },
               { title: "Eclipse_Masterclass", city: "Mumbai", date: "APR 18", slots: "SOLD OUT" }
             ].map((w, i) => (
               <div key={i} className="flex items-center justify-between p-8 bg-black border border-white/5 rounded-3xl group hover:bg-pink-600 hover:border-pink-500 transition-all cursor-pointer">
                  <div>
                    <div className="text-[10px] font-mono text-pink-500 group-hover:text-black uppercase mb-1">{w.date} // {w.city}</div>
                    <div className="text-2xl font-black uppercase tracking-tight group-hover:text-white transition-colors">{w.title}</div>
                  </div>
                  <span className={cn(
                    "text-[10px] font-black uppercase px-4 py-1.5 rounded-full border",
                    w.slots === "SOLD OUT" ? "opacity-20 border-white" : "border-pink-500 text-pink-500 group-hover:bg-white group-hover:text-black group-hover:border-white"
                  )}>
                    {w.slots}
                  </span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE BOOKING GATE (CTA) */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-2xl mx-auto space-y-12 relative z-10">
          <div className="space-y-4">
             <h2 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-none uppercase italic">JOIN_THE<br/><span className="text-pink-600">REVOLUTION.</span></h2>
             <p className="text-xs uppercase tracking-[0.4em] text-neutral-500 font-bold">Inquiries for Tours, Media, and Brand Deals</p>
          </div>

          <div className="flex flex-col gap-4 max-w-sm mx-auto pt-10">
            <Button className="h-24 bg-white text-black hover:bg-pink-600 hover:text-white font-black text-2xl uppercase tracking-widest rounded-none transition-all shadow-[0_0_80px_rgba(219,39,119,0.2)]">
              INITIALIZE BOOKING
            </Button>
            <p className="text-[9px] font-mono uppercase text-neutral-600 tracking-[0.5em]">
              Global Representation // Secure Channel Verified
            </p>
          </div>
        </div>
      </section>

      <footer className="pb-16 text-center border-t border-white/5 pt-10">
         <div className="flex justify-center gap-10 opacity-20 mb-8 grayscale hover:grayscale-0 transition-all">
            <span className="text-xl font-black italic">YOUTUBE</span>
            <span className="text-xl font-black italic">TIKTOK</span>
            <span className="text-xl font-black italic">INSTAGRAM</span>
         </div>
         <p className="text-[8px] font-mono uppercase tracking-[1em] opacity-30">Eclipse_Crew_System // Performance_Architecture // 2026</p>
      </footer>

    </div>
  );
};

// ==========================================================
// MAIN DEMO ROUTER
// ==========================================================
export default function LiveDemoPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const DemoView = useMemo(() => {
    switch (id) {
      // --- BATCH 1: TECH & AGENCY ---
      case "tech": 
        return <SaaS_Demo />;
      case "ai_agency": 
        return <AIAgency_Demo />;
      case "unreal_artist": 
        // Reusing AIAgency style with darker hues or specific 3D layout if preferred
        return <AIAgency_Demo />; 

      // --- BATCH 2: CREATOR ECONOMY ---
      case "ugc": 
        return <UGC_Demo />;
      case "vtuber": 
        return <VTuber_Demo />;
      case "notion_creator": 
        return <SaaS_Demo />; // Bento style fits Notion perfectly
      case "meme_merch": 
        return <Streetwear_Demo />; // Hype/Drop style

      // --- BATCH 3: AESTHETIC COMMERCE ---
      case "streetwear": 
        return <Streetwear_Demo />;
      case "y2k_thrift": 
        return <Y2K_Thrift_Demo />;
      case "sneaker_custom": 
        return <Sneaker_Custom_Demo />;
      case "sneaker_restore": 
        return <Sneaker_Restore_Demo />;

      // --- BATCH 4: SUBCULTURE & ART ---
      case "tattoo": 
        return <Tattoo_Demo />;
      case "tooth_gem": 
        return <ToothGem_Demo />;
      case "tarot": 
        return <Tarot_Demo />;

      // --- BATCH 5: LOCAL & HARDWARE ---
      case "boba": 
        return <Boba_Demo />;
      case "mech_keyboard": 
        return <Keyboard_Demo />;
      case "film_camera": 
        return <Film_Demo />;

      // --- BATCH 6: ENTERTAINMENT ---
      case "musician": 
        return <Musician_Demo />;
      case "esports": 
        return <Esports_Demo />;
      case "kpop_dance": 
        return <Dance_Demo />;

      // --- SYSTEM FALLBACK ---
      default:
        return (
          <div className="h-screen w-full flex flex-col items-center justify-center bg-black text-cyan-400 font-mono uppercase tracking-[0.4em]">
            <div className="w-16 h-16 border-4 border-t-cyan-500 border-cyan-900 rounded-full animate-spin mb-8" />
            <HackerText text="INITIALIZING_DEMO_PROTOCOL..." />
          </div>
        );
    }
  }, [id]);

  return (
    <div className="relative">
      {/* 🛠️ GLOBAL DEMO HUD (Remains fixed for all demos) */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[999] w-[90%] max-w-2xl">
        <div className="bg-black/80 backdrop-blur-3xl border border-white/10 p-2 rounded-2xl flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-4 pl-4">
             <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
             <span className="text-[10px] font-mono font-black text-white uppercase tracking-widest">Live Preview Node</span>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={() => router.back()} 
              variant="ghost" 
              className="h-10 text-[9px] font-black uppercase tracking-widest text-neutral-400 hover:text-white"
            >
              <ArrowLeft size={14} className="mr-2" /> Exit
            </Button>
            <Button 
              onClick={() => router.push('/dashboard')} 
              className="h-10 bg-white text-black hover:bg-neutral-200 font-black text-[9px] uppercase tracking-widest rounded-xl"
            >
              Claim Architecture <ArrowRight size={14} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* THE ACTUAL DEMO CONTENT */}
      <div className="animate-in fade-in duration-700">
        {DemoView}
      </div>

    </div>
  );
}