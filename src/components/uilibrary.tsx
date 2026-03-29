"use client";

import React, { useState } from "react";
import { 
  Eye, Blocks, ArrowLeft, ArrowRight, Zap, 
  CloudLightning, ShieldCheck, Mail, ArrowUpRight, Component,
  CheckCircle2, Play, Users, Star, ChevronDown, Activity, 
  CreditCard, Smartphone, LayoutTemplate, Globe, Code2,
  Heart,
  Home,
  Search,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ============================================================================
// 1. DATA: 20 UI COMPONENTS
// ============================================================================
export const UI_COMPONENTS = [
  // Heroes
  { id: "ui_hero_cyber", name: "Cyberpunk Hero", category: "Hero", price: 199, imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400", desc: "High-conversion 3D hero section with glitch text effects." },
  { id: "ui_hero_video", name: "Cinematic Video Hero", category: "Hero", price: 249, imageSrc: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=400", desc: "Full-screen background video hero with audio toggle and sleek typography." },
  { id: "ui_hero_split", name: "Modern Split Hero", category: "Hero", price: 149, imageSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400", desc: "50/50 split layout with sticky imagery and scrolling content." },
  
  // Pricing & E-Commerce
  { id: "ui_price_web3", name: "Web3 Pricing Grid", category: "Pricing", price: 149, imageSrc: "https://images.unsplash.com/photo-1639762681485-074b7f4eccd4?q=80&w=400", desc: "Glassmorphic pricing tables with crypto payment toggles." },
  { id: "ui_price_toggle", name: "SaaS Toggle Pricing", category: "Pricing", price: 129, imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400", desc: "Monthly/Yearly pill toggle with animated price reductions." },
  { id: "ui_product_spin", name: "3D Product Showcase", category: "Commerce", price: 299, imageSrc: "https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?q=80&w=400", desc: "Interactive product viewer with floating spec annotations." },
  
  // Trust & Social Proof
  { id: "ui_social_proof", name: "Infinite Logo Marquee", category: "Trust", price: 99, imageSrc: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400", desc: "Smooth scrolling marquee for client logos and trust badges." },
  { id: "ui_testimonials", name: "Staggered Testimonials", category: "Trust", price: 149, imageSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400", desc: "Masonry grid of user reviews with verified purchase badges." },
  { id: "ui_stats_counter", name: "Live Stat Counters", category: "Trust", price: 99, imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400", desc: "Intersection-observer triggered animated number counters." },
  
  // Navigation & Footers
  { id: "ui_nav_glass", name: "Glassmorphic Navbar", category: "Navigation", price: 129, imageSrc: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=400", desc: "Floating header with severe backdrop blur and dropdown megamenus." },
  { id: "ui_footer_mega", name: "Mega Footer Pro", category: "Footer", price: 199, imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400", desc: "SEO-optimized mega footer with native newsletter capture." },
  { id: "ui_news_dock", name: "Floating Action Dock", category: "Navigation", price: 149, imageSrc: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400", desc: "iOS-style bottom floating dock for mobile-first web apps." },
  
  // Features & Layouts
  { id: "ui_bento_grid", name: "Apple-Style Bento Grid", category: "Feature", price: 249, imageSrc: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400", desc: "Asymmetric CSS grid layout for dense feature showcases." },
  { id: "ui_feature_tabs", name: "Interactive Spec Tabs", category: "Feature", price: 199, imageSrc: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400", desc: "Vertical menu that swaps out device mockups dynamically." },
  { id: "ui_roadmap", name: "Cyberpunk Roadmap", category: "Layout", price: 199, imageSrc: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400", desc: "Vertical timeline with glowing nodes and progressive reveal." },
  { id: "ui_team_roster", name: "Hologram Team Roster", category: "Layout", price: 149, imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400", desc: "Character-select style team grid with stat hover states." },
  
  // Media & Utility
  { id: "ui_gallery_masonry", name: "Masonry Image Gallery", category: "Media", price: 249, imageSrc: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400", desc: "Pinterest-style masonry layout for portfolios and merch." },
  { id: "ui_faq_accordion", name: "Smooth FAQ Accordion", category: "Utility", price: 99, imageSrc: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400", desc: "Framer Motion powered accordion with zero layout shift." },
  { id: "ui_cta_neon", name: "Neon Glow CTA", category: "CTA", price: 99, imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400", desc: "High-contrast call to action block with animated ambient glows." },
  { id: "ui_form_waitlist", name: "Minimalist Waitlist", category: "Forms", price: 129, imageSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400", desc: "Single-line input form with built-in validation styling and micro-interactions." }
];

// ============================================================================
// 2. LIVE DEMO COMPONENTS (20 Renderers)
// ============================================================================

// 1. Cyber Hero
const CyberHeroDemo = () => (
  <div className="min-h-[80vh] flex flex-col items-center justify-center relative bg-[#050505] overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.15)_0%,transparent_60%)]" />
    <div className="relative z-10 text-center space-y-8">
      <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-widest rounded-full animate-pulse">
        <Zap size={14} /> Neural Link Established
      </div>
      <h1 className="text-6xl md:text-8xl font-black text-white uppercase italic tracking-tighter drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]">
        Enter The <br/> <span className="text-cyan-500">Grid.</span>
      </h1>
      <div className="flex justify-center gap-4 pt-4">
        <Button className="h-14 px-8 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-widest rounded-none">Initialize</Button>
      </div>
    </div>
  </div>
);

// 2. Video Hero
const VideoHeroDemo = () => (
  <div className="min-h-[80vh] relative flex items-center justify-center bg-black overflow-hidden group">
    <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-1000" alt="" />
    <div className="absolute inset-0 bg-black/40" />
    <div className="relative z-10 text-center space-y-6">
      <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/20 hover:scale-110 hover:bg-white hover:text-black transition-all cursor-pointer">
        <Play className="ml-1" size={32} />
      </div>
      <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">Watch the Film</h1>
    </div>
  </div>
);

// 3. Split Hero
const SplitHeroDemo = () => (
  <div className="min-h-[80vh] flex flex-col md:flex-row bg-[#121212]">
    <div className="w-full md:w-1/2 flex items-center justify-center p-12 lg:p-24 border-r border-white/5">
      <div className="space-y-6 max-w-md">
        <h1 className="text-5xl font-black text-white leading-tight">Design.<br/>Build.<br/>Ship.</h1>
        <p className="text-zinc-400">The ultimate two-column architecture for narrative-driven products.</p>
        <Button className="bg-white text-black rounded-full h-12 px-8 font-bold">Get Started</Button>
      </div>
    </div>
    <div className="w-full md:w-1/2 relative bg-zinc-900 min-h-[40vh]">
      <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-80" alt="" />
    </div>
  </div>
);

// 4. Web3 Pricing
const Web3PricingDemo = () => (
  <div className="min-h-[80vh] flex items-center justify-center bg-[#0a0a0a] p-6 relative">
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 w-full max-w-4xl">
      <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-xl">
        <h3 className="text-2xl font-bold text-white mb-2">Base Protocol</h3>
        <div className="text-4xl font-black text-white mb-6">0.05 ETH</div>
        <Button className="w-full bg-white/10 hover:bg-white/20 text-white rounded-xl h-12">Select Base</Button>
      </div>
      <div className="bg-gradient-to-b from-indigo-600/20 to-purple-900/20 border border-indigo-500/50 p-10 rounded-3xl backdrop-blur-xl relative">
        <div className="absolute top-4 right-4 bg-indigo-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">Most Popular</div>
        <h3 className="text-2xl font-bold text-white mb-2">Omni Node</h3>
        <div className="text-4xl font-black text-white mb-6">0.15 ETH</div>
        <Button className="w-full bg-indigo-500 text-white font-bold rounded-xl h-12">Initialize Omni</Button>
      </div>
    </div>
  </div>
);

// 5. Pricing Toggle
const PricingToggleDemo = () => (
  <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white p-6">
    <div className="bg-zinc-100 p-1 rounded-full flex gap-1 mb-12">
      <button className="bg-white shadow-sm rounded-full px-6 py-2 text-sm font-bold text-black">Monthly</button>
      <button className="px-6 py-2 text-sm font-bold text-zinc-500 hover:text-black">Annually (-20%)</button>
    </div>
    <div className="bg-white border border-zinc-200 p-10 rounded-[2rem] shadow-xl text-center max-w-sm w-full">
      <h3 className="text-xl font-bold text-black mb-2">Pro Tier</h3>
      <div className="text-5xl font-black text-black mb-6">₹1,999 <span className="text-base text-zinc-400 font-normal">/mo</span></div>
      <Button className="w-full bg-black text-white rounded-full h-14 font-bold">Subscribe Now</Button>
    </div>
  </div>
);

// 6. 3D Product Spin
const ProductSpinDemo = () => (
  <div className="min-h-[80vh] bg-neutral-900 flex items-center justify-center relative overflow-hidden">
    <div className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-[100px] rounded-full" />
    <div className="relative z-10 w-full max-w-lg aspect-square">
      <img src="https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?q=80&w=800" className="w-full h-full object-contain drop-shadow-2xl hover:scale-110 hover:rotate-12 transition-all duration-700 cursor-ew-resize" alt="" />
      <div className="absolute top-1/4 -left-10 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg text-white text-xs font-mono">Carbon Fiber Chassis</div>
      <div className="absolute bottom-1/4 -right-10 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg text-white text-xs font-mono">Mechanical Switches</div>
    </div>
  </div>
);

// 7. Logo Marquee
const LogoMarqueeDemo = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center bg-black overflow-hidden py-20">
    <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-[0.4em] mb-10">Trusted by Global Entities</p>
    <div className="flex gap-16 items-center animate-marquee whitespace-nowrap opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
      {[1, 2, 3].map((g) => (
        <div key={g} className="flex gap-16 items-center">
          <span className="text-4xl font-black italic tracking-tighter text-white">SAMSUNG</span>
          <span className="text-4xl font-black italic tracking-tighter text-white">RED_BULL</span>
          <span className="text-4xl font-black italic tracking-tighter text-white">LOGITECH</span>
        </div>
      ))}
    </div>
  </div>
);

// 8. Testimonials
const TestimonialsDemo = () => (
  <div className="min-h-[80vh] bg-[#f8fafc] p-10 flex items-center justify-center">
    <div className="columns-1 md:columns-2 gap-6 max-w-4xl mx-auto space-y-6">
      {[1,2,3,4].map(i => (
        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 break-inside-avoid">
          <div className="flex text-amber-400 mb-4"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed">"This infrastructure completely changed how we deploy. The latency dropped to near zero instantly."</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-200 rounded-full" />
            <div><div className="text-sm font-bold text-slate-900">Sarah Jenkins</div><div className="text-[10px] text-slate-500 uppercase">CTO, TechCorp</div></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// 9. Stats Counter
const StatsCounterDemo = () => (
  <div className="min-h-[50vh] bg-indigo-950 flex flex-col items-center justify-center p-10">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl w-full text-center">
      <div><div className="text-5xl md:text-7xl font-black text-white mb-2">99.9%</div><div className="text-indigo-300 font-mono text-sm uppercase">Uptime SLA</div></div>
      <div><div className="text-5xl md:text-7xl font-black text-white mb-2">$40M+</div><div className="text-indigo-300 font-mono text-sm uppercase">Processed</div></div>
      <div><div className="text-5xl md:text-7xl font-black text-white mb-2">12ms</div><div className="text-indigo-300 font-mono text-sm uppercase">Avg Latency</div></div>
    </div>
  </div>
);

// 10. Glass Nav
const GlassNavDemo = () => (
  <div className="min-h-[80vh] bg-[url('https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1000')] bg-cover bg-center p-10 relative">
    <div className="absolute inset-0 bg-black/40" />
    <nav className="relative z-10 max-w-4xl mx-auto h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-between px-6 shadow-2xl">
      <div className="font-black text-white tracking-widest">NEXUS</div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-white/80">
        <span className="hover:text-white cursor-pointer">Products</span>
        <span className="hover:text-white cursor-pointer">Solutions</span>
        <span className="hover:text-white cursor-pointer">Pricing</span>
      </div>
      <Button className="bg-white text-black rounded-full text-xs font-bold px-6 h-10">Get Started</Button>
    </nav>
  </div>
);

// 11. Mega Footer
const MegaFooterDemo = () => (
  <div className="bg-[#050505] text-white pt-20 pb-10 border-t border-white/10 px-8 w-full min-h-[50vh] flex flex-col justify-end">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 w-full">
      <div className="md:col-span-2 space-y-6">
        <div className="text-2xl font-black uppercase tracking-tighter flex items-center gap-2"><CloudLightning className="text-emerald-500"/> SYSTEM_CORE</div>
        <div className="flex gap-2">
          <input placeholder="ENTER_EMAIL" className="bg-white/5 border border-white/10 px-4 py-3 text-sm font-mono rounded-lg outline-none focus:border-emerald-500 w-full max-w-xs" />
          <Button className="bg-emerald-500 text-black px-6 rounded-lg"><Mail size={18}/></Button>
        </div>
      </div>
      <div className="space-y-4">
        <h4 className="font-bold uppercase tracking-widest text-[10px] text-neutral-400">Company</h4>
        <ul className="space-y-3 text-sm text-neutral-300"><li>About Us</li><li>Careers</li></ul>
      </div>
    </div>
  </div>
);

// 12. Floating Dock
const ActionDockDemo = () => (
  <div className="min-h-[80vh] bg-neutral-100 relative overflow-hidden flex items-end justify-center pb-12">
    <div className="bg-white/80 backdrop-blur-2xl border border-white shadow-[0_20px_40px_rgba(0,0,0,0.1)] p-2 rounded-full flex gap-2">
      <div className="w-12 h-12 hover:w-16 hover:h-16 hover:-translate-y-4 transition-all bg-blue-500 rounded-full flex items-center justify-center text-white cursor-pointer"><Home size={20}/></div>
      <div className="w-12 h-12 hover:w-16 hover:h-16 hover:-translate-y-4 transition-all bg-rose-500 rounded-full flex items-center justify-center text-white cursor-pointer"><Search size={20}/></div>
      <div className="w-12 h-12 hover:w-16 hover:h-16 hover:-translate-y-4 transition-all bg-amber-500 rounded-full flex items-center justify-center text-white cursor-pointer"><Heart size={20}/></div>
      <div className="w-12 h-12 hover:w-16 hover:h-16 hover:-translate-y-4 transition-all bg-emerald-500 rounded-full flex items-center justify-center text-white cursor-pointer"><User size={20}/></div>
    </div>
  </div>
);

// 13. Bento Grid
const BentoGridDemo = () => (
  <div className="min-h-[80vh] bg-black p-6 md:p-12 flex items-center justify-center">
    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 max-w-5xl w-full h-[600px]">
      <div className="md:col-span-2 md:row-span-2 bg-neutral-900 rounded-3xl p-8 border border-white/10 relative overflow-hidden group">
         <h3 className="text-3xl font-black text-white mb-2 z-10 relative">Core Engine</h3>
         <Globe className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 group-hover:text-white/10 transition-colors" />
      </div>
      <div className="md:col-span-2 bg-emerald-900/40 rounded-3xl p-8 border border-emerald-500/20 text-emerald-400 font-mono flex flex-col justify-end">
         <div className="text-4xl font-black">100%</div>
         <div className="text-xs uppercase">Type Safe</div>
      </div>
      <div className="bg-neutral-900 rounded-3xl p-6 border border-white/10 flex items-center justify-center text-white"><Smartphone size={32}/></div>
      <div className="bg-neutral-900 rounded-3xl p-6 border border-white/10 flex items-center justify-center text-white"><ShieldCheck size={32}/></div>
    </div>
  </div>
);

// 14. Feature Tabs
const FeatureTabsDemo = () => (
  <div className="min-h-[80vh] bg-white p-10 flex items-center justify-center">
    <div className="flex flex-col md:flex-row gap-12 max-w-5xl w-full">
      <div className="w-full md:w-1/3 space-y-4">
        <div className="p-6 bg-slate-100 rounded-2xl border-l-4 border-blue-600 shadow-sm cursor-pointer">
          <h4 className="font-bold text-slate-900">Analytics</h4>
          <p className="text-xs text-slate-500 mt-1">Real-time charts and data.</p>
        </div>
        <div className="p-6 bg-white hover:bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer">
          <h4 className="font-bold text-slate-400">Security</h4>
        </div>
        <div className="p-6 bg-white hover:bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer">
          <h4 className="font-bold text-slate-400">Automations</h4>
        </div>
      </div>
      <div className="w-full md:w-2/3 bg-slate-100 rounded-3xl border border-slate-200 flex items-center justify-center p-10 shadow-inner">
        <div className="w-full h-full bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-slate-300 font-mono">Chart_UI_Rendered</div>
      </div>
    </div>
  </div>
);

// 15. Roadmap
const RoadmapDemo = () => (
  <div className="min-h-[80vh] bg-[#0a0a0f] p-12 flex justify-center">
    <div className="max-w-2xl w-full border-l-2 border-indigo-500/30 pl-8 space-y-16 py-10">
      {[1, 2, 3].map(i => (
        <div key={i} className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 bg-black border-2 border-indigo-500 rounded-full flex items-center justify-center">
            {i === 1 && <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />}
          </div>
          <h4 className="text-indigo-400 font-mono text-xs mb-2">Q{i} 2026</h4>
          <h3 className="text-2xl font-black text-white mb-3">Protocol Phase {i}</h3>
          <p className="text-neutral-500 text-sm">Deployment of new neural routing paths and cross-chain integrations.</p>
        </div>
      ))}
    </div>
  </div>
);

// 16. Team Roster
const TeamRosterDemo = () => (
  <div className="min-h-[80vh] bg-[#121212] p-10 flex flex-col items-center justify-center">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl">
      {[1,2,3,4].map(i => (
        <div key={i} className="aspect-[3/4] relative bg-black rounded-2xl overflow-hidden group border border-white/5">
          <img src={`https://images.unsplash.com/photo-${1500000000000 + i}?q=80&w=400`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <div className="text-white font-bold text-lg">Agent_0{i}</div>
            <div className="text-[10px] text-emerald-500 font-mono uppercase">Full_Stack</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// 17. Masonry Gallery
const MasonryGalleryDemo = () => (
  <div className="min-h-[80vh] bg-black p-8">
    <div className="columns-2 md:columns-4 gap-4 space-y-4">
      {[400, 300, 500, 250, 450, 350, 600, 300].map((h, i) => (
        <div key={i} className="relative w-full rounded-2xl overflow-hidden group break-inside-avoid border border-white/10" style={{ height: h }}>
          <img src={`https://images.unsplash.com/photo-${1550000000000 + i}?q=80&w=400`} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" alt="" />
        </div>
      ))}
    </div>
  </div>
);

// 18. FAQ Accordion
const FAQDemo = () => (
  <div className="min-h-[80vh] bg-white p-10 flex items-center justify-center">
    <div className="max-w-2xl w-full space-y-4">
      {[1,2,3].map(i => (
        <div key={i} className="border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex justify-between items-center text-slate-900 font-bold">
            What is the deployment process? <ChevronDown size={16} className="text-slate-400" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

// 19. Neon CTA
const NeonCTADemo = () => (
  <div className="min-h-[80vh] bg-[#050505] flex items-center justify-center p-10">
    <div className="text-center space-y-8 relative">
      <div className="absolute inset-0 bg-fuchsia-600/20 blur-[100px] rounded-full pointer-events-none" />
      <h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter relative z-10">Ignite the System.</h2>
      <Button className="relative z-10 h-16 px-12 bg-fuchsia-600 hover:bg-white text-black font-black text-xl uppercase tracking-widest rounded-none shadow-[0_0_50px_rgba(217,70,239,0.5)] transition-all">
        Initialize Deploy
      </Button>
    </div>
  </div>
);

// 20. Waitlist Form
const WaitlistDemo = () => (
  <div className="min-h-[80vh] bg-[#fafafa] flex items-center justify-center p-10 text-center">
    <div className="max-w-md w-full space-y-8">
      <h2 className="text-3xl font-black text-slate-900 tracking-tight">Join the Private Beta</h2>
      <div className="flex bg-white p-2 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-slate-100">
        <input type="email" placeholder="name@company.com" className="flex-1 bg-transparent px-4 outline-none text-sm" />
        <Button className="bg-black text-white rounded-xl h-12 px-6 font-bold">Request Access</Button>
      </div>
    </div>
  </div>
);


// ============================================================================
// 3. MAIN EXPORT: UILibrary Component
// ============================================================================
interface UILibraryProps {
  onInspect: (id: string) => void;
  selectedItemId?: string | null;
}

export default function UILibrary({ onInspect, selectedItemId }: UILibraryProps) {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const renderDemo = () => {
    switch(activeDemo) {
      case "ui_hero_cyber": return <CyberHeroDemo />;
      case "ui_hero_video": return <VideoHeroDemo />;
      case "ui_hero_split": return <SplitHeroDemo />;
      case "ui_price_web3": return <Web3PricingDemo />;
      case "ui_price_toggle": return <PricingToggleDemo />;
      case "ui_product_spin": return <ProductSpinDemo />;
      case "ui_social_proof": return <LogoMarqueeDemo />;
      case "ui_testimonials": return <TestimonialsDemo />;
      case "ui_stats_counter": return <StatsCounterDemo />;
      case "ui_nav_glass": return <GlassNavDemo />;
      case "ui_footer_mega": return <MegaFooterDemo />;
      case "ui_news_dock": return <ActionDockDemo />;
      case "ui_bento_grid": return <BentoGridDemo />;
      case "ui_feature_tabs": return <FeatureTabsDemo />;
      case "ui_roadmap": return <RoadmapDemo />;
      case "ui_team_roster": return <TeamRosterDemo />;
      case "ui_gallery_masonry": return <MasonryGalleryDemo />;
      case "ui_faq_accordion": return <FAQDemo />;
      case "ui_cta_neon": return <NeonCTADemo />;
      case "ui_form_waitlist": return <WaitlistDemo />;
      default: return null;
    }
  };

  // ─── FULL SCREEN LIVE DEMO OVERLAY ───
  if (activeDemo) {
    const compData = UI_COMPONENTS.find(c => c.id === activeDemo);
    return (
      <div className="fixed inset-0 z-[500] bg-black overflow-y-auto animate-in fade-in duration-300">
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[600] w-[90%] max-w-2xl">
          <div className="bg-black/80 backdrop-blur-3xl border border-white/10 p-2 rounded-2xl flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-4 pl-4">
               <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
               <span className="text-[10px] font-mono font-black text-white uppercase tracking-widest">{compData?.name}</span>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setActiveDemo(null)} variant="ghost" className="h-10 text-[9px] font-black uppercase tracking-widest text-neutral-400 hover:text-white">
                <ArrowLeft size={14} className="mr-2" /> Exit
              </Button>
              <Button onClick={() => { setActiveDemo(null); onInspect(activeDemo); }} className="h-10 bg-white text-black hover:bg-neutral-200 font-black text-[9px] uppercase tracking-widest rounded-xl">
                Inspect Logic — ₹{compData?.price} <ArrowRight size={14} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="min-h-screen pt-24 pb-20 pointer-events-auto">
          {renderDemo()}
        </div>
      </div>
    );
  }

  // ─── DEFAULT GRID VIEW ───
  return (
    <div className="animate-in fade-in duration-500 space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 border-b border-zinc-800/50 pb-8">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white flex items-center gap-3">
            UI Components <Component className="text-emerald-500" size={32} />
          </h1>
          <p className="text-sm font-medium text-zinc-400">Inject standalone interactive sections into your existing architectures. Source code provided.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {UI_COMPONENTS.map((comp) => (
          <div 
            key={comp.id} 
            onClick={(e) => { e.stopPropagation(); onInspect(comp.id); }} 
            className={cn(
              "bg-[#181818] p-4 rounded-xl cursor-pointer group border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl", 
              selectedItemId === comp.id ? "border-zinc-500 bg-[#222] shadow-[0_0_20px_rgba(255,255,255,0.05)]" : "border-transparent hover:bg-[#282828] hover:border-zinc-800"
            )}
          >
            <div className="relative aspect-video mb-4 shadow-lg rounded-md overflow-hidden bg-black border border-white/5">
              <img src={comp.imageSrc} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" alt="" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* DOCK WITH PREVIEW & PRICE BUTTON */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/80 backdrop-blur-md border border-white/10 p-1.5 rounded-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300 z-10 shadow-2xl">
                <button onClick={(e) => { e.stopPropagation(); setActiveDemo(comp.id); }} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/20 text-zinc-300 hover:text-white transition-colors" title="Live Preview">
                  <Eye size={18} />
                </button>
                <div className="w-px h-6 bg-white/10 mx-1" />
                <button onClick={(e) => { e.stopPropagation(); onInspect(comp.id); }} className="px-4 h-10 rounded-full flex items-center justify-center bg-zinc-200 text-black hover:bg-white transition-colors font-black text-[10px]">
                  + ₹{comp.price}
                </button>
              </div>
            </div>
            <h3 className="text-white font-bold truncate text-sm mb-1">{comp.name}</h3>
            <div className="flex items-center justify-between">
               <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest bg-zinc-900 px-2 py-0.5 rounded">{comp.category}</p>
               <p className="text-xs font-bold text-emerald-400">₹{comp.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}