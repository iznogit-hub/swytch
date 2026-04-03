"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Eye, ArrowLeft, ArrowRight, Zap, 
  CloudLightning, ShieldCheck, Mail, Component,
  CheckCircle2, Play, Users, Star, Activity, 
  Smartphone, Globe, Code2, Plus, Terminal as TermIcon,
  Search, Check, Clock, Fingerprint, MousePointer2,
  Twitter, X as XIcon, Calendar, Music, MapPin, 
  Download, MessageCircle, Heart, ChevronDown,
  Instagram, ShoppingCart, BarChart2, LayoutDashboard,
  BellRing, ListStart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ============================================================================
// 1. DATA: 45 ULTIMATE UI COMPONENTS (Expanded)
// ============================================================================
export const UI_COMPONENTS = [
  // --- HEROES & HEADERS ---
  { id: "ui_hero_cyber", name: "Cyberpunk Hero", category: "Hero", price: 199, imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400", desc: "High-conversion 3D hero section with glitch text effects." },
  { id: "ui_hero_video", name: "Cinematic Video Hero", category: "Hero", price: 249, imageSrc: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=400", desc: "Full-screen background video hero with audio toggle and sleek typography." },
  { id: "ui_hero_split", name: "Modern Split Hero", category: "Hero", price: 149, imageSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400", desc: "50/50 split layout with sticky imagery and scrolling content." },
  { id: "ui_hero_creator", name: "Creator Link-in-Bio Hero", category: "Hero", price: 129, imageSrc: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=400", desc: "Avatar-focused hero optimized for Instagram/TikTok mobile traffic." },
  
  // --- PRICING & E-COMMERCE ---
  { id: "ui_price_web3", name: "Web3 Pricing Grid", category: "Pricing", price: 149, imageSrc: "https://images.unsplash.com/photo-1639762681485-074b7f4eccd4?q=80&w=400", desc: "Glassmorphic pricing tables with crypto payment toggles." },
  { id: "ui_price_toggle", name: "SaaS Toggle Pricing", category: "Pricing", price: 129, imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400", desc: "Monthly/Yearly pill toggle with animated price reductions." },
  { id: "ui_price_pwyw", name: "Pay What You Want", category: "Pricing", price: 199, imageSrc: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400", desc: "Gumroad-style dynamic pricing slider for digital products." },
  { id: "ui_product_spin", name: "3D Product Showcase", category: "Commerce", price: 299, imageSrc: "https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?q=80&w=400", desc: "Interactive product viewer with floating spec annotations." },
  { id: "ui_ltd_countdown", name: "LTD Flash Sale Banner", category: "Commerce", price: 149, imageSrc: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400", desc: "High-urgency countdown timer for Lifetime Deals and Drop sales." },
  
  // --- TRUST & SOCIAL PROOF ---
  { id: "ui_social_proof", name: "Infinite Logo Marquee", category: "Trust", price: 99, imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400", desc: "Smooth scrolling marquee for client logos and trust badges." },
  { id: "ui_testimonials", name: "Staggered Testimonials", category: "Trust", price: 149, imageSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400", desc: "Masonry grid of user reviews with verified purchase badges." },
  { id: "ui_twitter_wall", name: "Wall of Love (Twitter)", category: "Trust", price: 249, imageSrc: "https://images.unsplash.com/photo-1611042553365-9b101441c135?q=80&w=400", desc: "Auto-fetching or static masonry grid of viral Twitter/X testimonials." },
  { id: "ui_recent_sales", name: "Live Sales Popups", category: "Trust", price: 199, imageSrc: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400", desc: "FOMO-inducing bottom-left toast notifications showing recent purchases." },
  { id: "ui_stats_counter", name: "Live Stat Counters", category: "Trust", price: 99, imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400", desc: "Intersection-observer triggered animated number counters." },
  
  // --- NAVIGATION & FOOTERS ---
  { id: "ui_nav_glass", name: "Glassmorphic Navbar", category: "Navigation", price: 129, imageSrc: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=400", desc: "Floating header with severe backdrop blur and dropdown megamenus." },
  { id: "ui_footer_mega", name: "Mega Footer Pro", category: "Footer", price: 199, imageSrc: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400", desc: "SEO-optimized mega footer with native newsletter capture." },
  { id: "ui_news_dock", name: "Floating Action Dock", category: "Navigation", price: 149, imageSrc: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400", desc: "iOS-style bottom floating dock for mobile-first web apps." },
  { id: "ui_cmd_palette", name: "Cmd+K Command Palette", category: "Navigation", price: 299, imageSrc: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400", desc: "Super-fast global search and navigation overlay for pro users." },
  
  // --- FEATURES & LAYOUTS ---
  { id: "ui_bento_grid", name: "Apple-Style Bento Grid", category: "Layout", price: 249, imageSrc: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400", desc: "Asymmetric CSS grid layout for dense feature showcases." },
  { id: "ui_creator_bento", name: "Creator Link Bento", category: "Layout", price: 199, imageSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400", desc: "Linktree alternative bento box with social embeds and highlights." },
  { id: "ui_us_vs_them", name: "Us vs Them Comparison", category: "Feature", price: 149, imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400", desc: "Aggressive side-by-side comparison table to destroy competitors." },
  { id: "ui_feature_tabs", name: "Interactive Spec Tabs", category: "Feature", price: 199, imageSrc: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400", desc: "Vertical menu that swaps out device mockups dynamically." },
  { id: "ui_scroll_timeline", name: "Scroll Story Timeline", category: "Layout", price: 249, imageSrc: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400", desc: "Vertical line with alternating content blocks driven by scroll." },
  { id: "ui_team_roster", name: "Hologram Team Roster", category: "Layout", price: 149, imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400", desc: "Character-select style team grid with stat hover states." },
  
  // --- LEAD GEN & FORMS ---
  { id: "ui_form_waitlist", name: "Minimalist Waitlist", category: "Forms", price: 129, imageSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400", desc: "Single-line input form with built-in validation styling and micro-interactions." },
  { id: "ui_quiz_funnel", name: "Interactive Quiz Funnel", category: "Lead Gen", price: 349, imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400", desc: "Multi-step quiz to qualify leads before capturing their email/phone." },
  { id: "ui_lead_magnet", name: "E-Book Magnet Modal", category: "Lead Gen", price: 199, imageSrc: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400", desc: "High-converting slide-out modal offering a free digital download." },
  { id: "ui_cal_embed", name: "Aesthetic Booking Widget", category: "Forms", price: 149, imageSrc: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400", desc: "Calendly-style inline booking interface natively styled." },
  
  // --- MEDIA, UTILITY & INTERACTIVE ---
  { id: "ui_code_snippet", name: "Animated Code Editor", category: "Media", price: 149, imageSrc: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400", desc: "VS Code style window with syntax highlighting and typing animation." },
  { id: "ui_audio_player", name: "Custom Podcast Player", category: "Media", price: 199, imageSrc: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=400", desc: "Floating audio player for musicians, beatmakers, and podcasters." },
  { id: "ui_interactive_map", name: "3D Globe Locator", category: "Interactive", price: 399, imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400", desc: "Spinning interactive 3D globe plotting your users or physical stores." },
  { id: "ui_gallery_masonry", name: "Masonry Image Gallery", category: "Media", price: 249, imageSrc: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400", desc: "Pinterest-style masonry layout for portfolios and merch." },
  { id: "ui_faq_accordion", name: "Smooth FAQ Accordion", category: "Utility", price: 99, imageSrc: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400", desc: "Framer Motion powered accordion with zero layout shift." },
  { id: "ui_cta_neon", name: "Neon Glow CTA", category: "CTA", price: 99, imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400", desc: "High-contrast call to action block with animated ambient glows." },

  // ==========================================================================
  // --- NEW: 15 ADVANCED UI POWER-UPS ---
  // ==========================================================================
  
  // --- CARDS & HOVERS ---
  { id: "ui_card_3d_tilt", name: "3D Tilt Hover Card", category: "Interactive", price: 149, imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=400", desc: "Physics-based 3D card that tilts smoothly following your mouse cursor." },
  { id: "ui_card_glare", name: "Holographic Glare Card", category: "Interactive", price: 199, imageSrc: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=400", desc: "Premium trading-card style foil glare effect that shifts on mouse move." },
  
  // --- TYPOGRAPHY & TEXT ---
  { id: "ui_text_reveal", name: "Scroll Text Reveal", category: "Typography", price: 129, imageSrc: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?q=80&w=400", desc: "Paragraphs that light up word-by-word as the user scrolls down the page." },
  { id: "ui_text_gradient", name: "Animated Gradient Text", category: "Typography", price: 69, imageSrc: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400", desc: "Fluid, continuously moving gradient overlays clipped to your headlines." },
  
  // --- ADVANCED NAVIGATION ---
  { id: "ui_nav_sidebar", name: "Expandable Mini Sidebar", category: "Navigation", price: 149, imageSrc: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=400", desc: "Ultra-slim icon sidebar that smoothly expands to show labels on hover." },
  { id: "ui_nav_tabs", name: "Magic Moving Tabs", category: "Navigation", price: 99, imageSrc: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400", desc: "Pill-shaped tab navigation with a fluid, sliding background indicator." },
  
  // --- BACKGROUNDS & AMBIENCE ---
  { id: "ui_bg_particles", name: "Floating Particles BG", category: "Background", price: 199, imageSrc: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400", desc: "Lightweight canvas-based glowing particles floating slowly in the background." },
  { id: "ui_bg_grid", name: "Animated Retro Grid", category: "Background", price: 129, imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400", desc: "A fading, perspective-based grid that slowly moves toward the user." },
  
  // --- BUTTONS & ACTIONS ---
  { id: "ui_btn_magnetic", name: "Magnetic Hover Button", category: "CTA", price: 99, imageSrc: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=400", desc: "A button that pulls slightly towards the cursor when hovering nearby." },
  { id: "ui_btn_swipe", name: "Swipe to Confirm", category: "Forms", price: 149, imageSrc: "https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?q=80&w=400", desc: "High-friction 'Slide to Pay' or 'Slide to Delete' iOS style toggle." },
  
  // --- DATA & DASHBOARDS ---
  { id: "ui_chart_animated", name: "Animated Bar Chart", category: "Data", price: 199, imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400", desc: "CSS-only growing bar charts that animate in when scrolled into view." },
  { id: "ui_timeline_horiz", name: "Draggable Timeline", category: "Layout", price: 249, imageSrc: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400", desc: "A horizontal, grab-and-scroll timeline for roadmaps or history." },
  
  // --- OVERLAYS & UTILITIES ---
  { id: "ui_modal_blur", name: "Backdrop Blur Drawer", category: "Utility", price: 129, imageSrc: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400", desc: "Bottom-up sliding drawer modal with intense background blurring." },
  { id: "ui_toast_stack", name: "Stacked Notifications", category: "Utility", price: 149, imageSrc: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400", desc: "Overlapping, smoothly animating toast notification system." },
  
  // --- E-COMMERCE ---
  { id: "ui_cart_drawer", name: "Slide-out Cart Drawer", category: "Commerce", price: 199, imageSrc: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400", desc: "Sleek right-side sliding shopping cart with live subtotal calculation." },
];

// ============================================================================
// 2. LIVE DEMO COMPONENTS (Renderers)
// ============================================================================

const CyberHeroDemo = () => (
  <div className="min-h-[80vh] flex flex-col items-center justify-center relative bg-[#050505] overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.15)_0%,transparent_60%)]" />
    <div className="relative z-10 text-center space-y-8">
      <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-widest rounded-full animate-pulse">
        <Zap size={14} /> Neural Link Established
      </div>
      <h1 className="text-6xl md:text-8xl font-black text-white uppercase italic tracking-tighter drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]">Enter The <br/> <span className="text-cyan-500">Grid.</span></h1>
    </div>
  </div>
);

const VideoHeroDemo = () => (
  <div className="min-h-[80vh] relative flex items-center justify-center bg-black overflow-hidden group">
    <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-1000" alt="" />
    <div className="relative z-10 text-center space-y-6">
      <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/20 hover:scale-110 hover:bg-white hover:text-black transition-all cursor-pointer"><Play className="ml-1" size={32} /></div>
      <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">Watch the Film</h1>
    </div>
  </div>
);

const UsVsThemDemo = () => (
  <div className="min-h-[80vh] bg-[#0A0B0E] flex flex-col items-center justify-center p-6 md:p-12">
    <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-12">The Old Way vs <span className="text-emerald-400">Our Way</span></h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
      <div className="bg-red-950/20 border border-red-500/20 rounded-3xl p-8 space-y-6">
        <h3 className="text-xl font-bold text-red-400 border-b border-red-500/20 pb-4">Other Agencies</h3>
        <ul className="space-y-4 text-zinc-400">
          <li className="flex items-center gap-3"><XIcon size={18} className="text-red-500"/> Slow 4-week delivery</li>
          <li className="flex items-center gap-3"><XIcon size={18} className="text-red-500"/> Hidden monthly retainers</li>
          <li className="flex items-center gap-3"><XIcon size={18} className="text-red-500"/> Zero marketing advice</li>
        </ul>
      </div>
      <div className="bg-emerald-950/20 border border-emerald-500/40 rounded-3xl p-8 space-y-6 shadow-[0_0_30px_rgba(16,185,129,0.1)] transform md:-translate-y-4">
        <h3 className="text-xl font-bold text-emerald-400 border-b border-emerald-500/20 pb-4">Our Protocol</h3>
        <ul className="space-y-4 text-white">
          <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-emerald-500"/> Instant 24hr Deployment</li>
          <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-emerald-500"/> One-time flat fee</li>
          <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-emerald-500"/> Full viral playbooks included</li>
        </ul>
      </div>
    </div>
  </div>
);

const TwitterWallDemo = () => (
  <div className="min-h-[80vh] bg-[#f8fafc] p-10 flex flex-col items-center justify-center overflow-hidden">
    <h2 className="text-3xl font-black text-slate-900 mb-12">Loved by 10,000+ Founders</h2>
    <div className="columns-1 md:columns-3 gap-6 max-w-6xl mx-auto space-y-6">
      {[1,2,3,4,5,6].map(i => (
        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 break-inside-avoid hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-200 rounded-full" />
              <div><div className="text-sm font-bold text-slate-900">User_{i}</div><div className="text-[10px] text-slate-500">@founder_{i}</div></div>
            </div>
            <Twitter size={16} className="text-blue-400" fill="currentColor" />
          </div>
          <p className="text-slate-700 text-sm leading-relaxed">"Just deployed my site using their architecture. The conversions are absolutely insane. Best investment this year! 🚀"</p>
        </div>
      ))}
    </div>
  </div>
);

const RecentSalesDemo = () => (
  <div className="min-h-[80vh] bg-[#121212] flex items-center justify-center relative overflow-hidden">
    <div className="text-zinc-500 font-mono text-sm">Background Content Here...</div>
    <div className="absolute bottom-10 left-10 bg-[#181818] border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-500">
      <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center relative">
        <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
        <Globe size={20} className="text-emerald-400" />
      </div>
      <div>
        <p className="text-white text-sm font-bold">Someone from Mumbai</p>
        <p className="text-zinc-400 text-xs">Just bought the <span className="text-cyan-400">SaaS Protocol</span></p>
        <p className="text-[10px] text-zinc-500 font-mono mt-1">2 minutes ago</p>
      </div>
    </div>
  </div>
);

const PWYWDemo = () => (
  <div className="min-h-[80vh] bg-white flex flex-col items-center justify-center p-6">
    <div className="bg-white border border-zinc-200 p-10 rounded-[2rem] shadow-xl max-w-md w-full">
      <h3 className="text-2xl font-black text-black mb-2">Creator OS Playbook</h3>
      <p className="text-sm text-zinc-500 mb-8">Pay what you think is fair for this 50-page guide.</p>
      <div className="space-y-4 mb-8">
        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Name a fair price</label>
        <div className="flex items-center gap-4 bg-zinc-50 p-4 rounded-xl border border-zinc-200">
          <span className="text-2xl font-black text-zinc-400">₹</span>
          <input type="number" defaultValue="499" className="bg-transparent text-4xl font-black text-black w-full outline-none" />
        </div>
      </div>
      <Button className="w-full bg-black hover:bg-emerald-500 hover:text-black transition-colors text-white rounded-xl h-16 font-black uppercase tracking-widest flex items-center gap-2">
        <Download size={18} /> I Want This!
      </Button>
    </div>
  </div>
);

const CodeSnippetDemo = () => (
  <div className="min-h-[80vh] bg-black flex items-center justify-center p-6">
    <div className="w-full max-w-2xl bg-[#0d0d0d] border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#121212]">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500"/><div className="w-3 h-3 rounded-full bg-yellow-500"/><div className="w-3 h-3 rounded-full bg-green-500"/></div>
        <div className="text-[10px] font-mono text-zinc-500 ml-4">deploy.ts</div>
      </div>
      <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
        <div className="text-emerald-400">import <span className="text-white">{`{ ignite }`}</span> from <span className="text-amber-300">'@empire/core'</span>;</div>
        <br/>
        <div className="text-zinc-500">// Initialize infrastructure</div>
        <div className="text-cyan-400">const <span className="text-white">app</span> = <span className="text-purple-400">await</span> <span className="text-yellow-200">ignite</span>({`{`}</div>
        <div className="text-white pl-4">niche: <span className="text-amber-300">'saas_b2b'</span>,</div>
        <div className="text-white pl-4">scaling: <span className="text-purple-400">true</span>,</div>
        <div className="text-white pl-4">theme: <span className="text-amber-300">'cyber_dark'</span></div>
        <div className="text-white">{`});`}</div>
        <br/>
        <div className="text-purple-400">app.<span className="text-yellow-200">launch</span>(); <span className="w-2 h-4 inline-block bg-white animate-pulse align-middle ml-1"/></div>
      </div>
    </div>
  </div>
);

const AudioPlayerDemo = () => (
  <div className="min-h-[80vh] bg-[#0a0a0f] flex items-center justify-center p-6">
    <div className="bg-[#121212] border border-white/10 p-4 rounded-[2rem] flex items-center gap-6 max-w-md w-full shadow-2xl">
      <div className="w-20 h-20 bg-purple-900 rounded-2xl overflow-hidden relative shrink-0">
        <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400" className="w-full h-full object-cover scale-110" alt="Album Art"/>
      </div>
      <div className="text-left flex-1 overflow-hidden">
        <div className="text-xs text-purple-400 font-mono uppercase tracking-widest mb-1">Latest Podcast</div>
        <div className="text-lg font-black text-white uppercase tracking-tight truncate">Navigating Web3</div>
      </div>
      <button className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:bg-purple-500 hover:text-white transition-all shrink-0 shadow-lg">
        <Play size={20} className="fill-current ml-1" />
      </button>
    </div>
  </div>
);

const QuizFunnelDemo = () => (
  <div className="min-h-[80vh] bg-[#0A0B0E] flex flex-col items-center justify-center p-6 text-center">
    <div className="max-w-xl w-full">
      <p className="text-cyan-500 font-mono text-xs uppercase tracking-widest mb-6">Question 1 of 4</p>
      <h2 className="text-3xl md:text-5xl font-black text-white mb-10">What's your biggest business bottleneck right now?</h2>
      <div className="space-y-4">
        {["Not enough leads", "Low conversion rates", "Tech infrastructure is slow", "Hiring the right talent"].map((opt, i) => (
          <div key={i} className="p-6 bg-[#121212] border border-white/10 rounded-2xl hover:border-cyan-500 hover:bg-cyan-500/10 cursor-pointer transition-all text-white font-bold text-lg flex items-center justify-between group">
            {opt} <ArrowRight size={20} className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-4 group-hover:translate-x-0" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ScrollTimelineDemo = () => (
  <div className="min-h-[80vh] bg-black p-12 flex justify-center">
    <div className="max-w-2xl w-full border-l-4 border-emerald-500/30 pl-8 space-y-16 py-10">
      {[1, 2, 3].map(i => (
        <div key={i} className="relative">
          <div className="absolute -left-[44px] top-1 w-6 h-6 bg-black border-4 border-emerald-500 rounded-full" />
          <h4 className="text-emerald-400 font-mono text-xs mb-2">Step 0{i}</h4>
          <h3 className="text-2xl font-black text-white mb-3">Initialize Connection</h3>
          <p className="text-neutral-500 text-sm bg-white/5 p-6 rounded-2xl border border-white/5">System connects to the primary database and verifies cryptographic signatures before allowing entry.</p>
        </div>
      ))}
    </div>
  </div>
);

const CalEmbedDemo = () => (
  <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center p-6">
    <div className="bg-white border border-slate-200 rounded-[2rem] shadow-xl max-w-3xl w-full flex flex-col md:flex-row overflow-hidden">
      <div className="w-full md:w-1/3 bg-slate-900 p-8 text-white">
        <div className="w-16 h-16 bg-blue-500 rounded-full mb-6 flex items-center justify-center"><Calendar size={24}/></div>
        <h3 className="text-2xl font-black mb-2">Strategy Call</h3>
        <p className="text-sm text-slate-400 mb-6">30 min • Zoom</p>
        <p className="text-sm">Let's discuss how we can scale your business to 10k MRR.</p>
      </div>
      <div className="w-full md:w-2/3 p-8 flex flex-col items-center justify-center">
        <h4 className="font-bold text-slate-800 mb-6 w-full text-left">Select a Date & Time</h4>
        <div className="grid grid-cols-4 gap-2 mb-6 w-full">
          {[12, 13, 14, 15, 16, 17, 18, 19].map(d => (
            <div key={d} className={cn("p-4 rounded-xl text-center cursor-pointer text-sm font-bold border", d===14 ? "bg-blue-600 text-white border-blue-600" : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100")}>{d}</div>
          ))}
        </div>
        <Button className="w-full bg-slate-900 text-white h-12 rounded-xl">Confirm Time</Button>
      </div>
    </div>
  </div>
);

const Web3PricingDemo = () => <div className="min-h-[80vh] flex items-center justify-center bg-[#0a0a0a] p-6 relative"><div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 w-full max-w-4xl"><div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-xl"><h3 className="text-2xl font-bold text-white mb-2">Base Protocol</h3><div className="text-4xl font-black text-white mb-6">0.05 ETH</div><Button className="w-full bg-white/10 hover:bg-white/20 text-white rounded-xl h-12">Select Base</Button></div><div className="bg-gradient-to-b from-indigo-600/20 to-purple-900/20 border border-indigo-500/50 p-10 rounded-3xl backdrop-blur-xl relative"><div className="absolute top-4 right-4 bg-indigo-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">Popular</div><h3 className="text-2xl font-bold text-white mb-2">Omni Node</h3><div className="text-4xl font-black text-white mb-6">0.15 ETH</div><Button className="w-full bg-indigo-500 text-white font-bold rounded-xl h-12">Initialize Omni</Button></div></div></div>;
const PricingToggleDemo = () => <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white p-6"><div className="bg-zinc-100 p-1 rounded-full flex gap-1 mb-12"><button className="bg-white shadow-sm rounded-full px-6 py-2 text-sm font-bold text-black">Monthly</button><button className="px-6 py-2 text-sm font-bold text-zinc-500 hover:text-black">Annually (-20%)</button></div><div className="bg-white border border-zinc-200 p-10 rounded-[2rem] shadow-xl text-center max-w-sm w-full"><h3 className="text-xl font-bold text-black mb-2">Pro Tier</h3><div className="text-5xl font-black text-black mb-6">₹1,999 <span className="text-base text-zinc-400 font-normal">/mo</span></div><Button className="w-full bg-black text-white rounded-full h-14 font-bold">Subscribe Now</Button></div></div>;
const LogoMarqueeDemo = () => <div className="min-h-[50vh] flex flex-col items-center justify-center bg-black overflow-hidden py-20"><p className="text-[10px] font-mono text-neutral-500 uppercase tracking-[0.4em] mb-10">Trusted by Global Entities</p><div className="flex gap-16 items-center animate-marquee whitespace-nowrap opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">{[1, 2, 3].map((g) => (<div key={g} className="flex gap-16 items-center"><span className="text-4xl font-black italic tracking-tighter text-white">SAMSUNG</span><span className="text-4xl font-black italic tracking-tighter text-white">RED_BULL</span><span className="text-4xl font-black italic tracking-tighter text-white">LOGITECH</span></div>))}</div></div>;
const TickerTapeDemo = () => <div className="min-h-[80vh] bg-white flex flex-col items-center justify-center relative overflow-hidden"><div className="w-full bg-red-600 text-black py-4 font-black uppercase tracking-[0.2em] text-2xl overflow-hidden border-y-8 border-black transform -rotate-3 scale-110"><div className="flex whitespace-nowrap animate-marquee">{[...Array(10)].map((_, i) => (<span key={i} className="mx-6 flex items-center gap-4"><Zap size={24}/> DROP IS LIVE // NO RESTOCKS</span>))}</div></div></div>;
const GlassWaitlistDemo = () => <div className="min-h-[80vh] bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/30 blur-[100px] rounded-full animate-pulse" /><div className="relative z-10 max-w-md w-full bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[2rem] shadow-2xl text-center space-y-8"><div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto text-purple-400"><Fingerprint size={32}/></div><div><h2 className="text-3xl font-black text-white mb-2 tracking-tight">Private Beta</h2><p className="text-zinc-400 text-sm font-medium">Join 12,400+ creators.</p></div><div className="flex flex-col gap-3"><input type="email" placeholder="name@company.com" className="bg-black/50 border border-white/10 px-5 py-4 rounded-xl outline-none text-white focus:border-purple-500 transition-colors text-sm" /><Button className="bg-purple-600 hover:bg-white text-white hover:text-black rounded-xl h-14 font-black uppercase tracking-widest text-xs transition-colors">Request Access</Button></div></div></div>;
const NeonCTADemo = () => <div className="min-h-[80vh] bg-[#050505] flex items-center justify-center p-10"><div className="text-center space-y-8 relative"><div className="absolute inset-0 bg-fuchsia-600/20 blur-[100px] rounded-full pointer-events-none" /><h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter relative z-10">Ignite the System.</h2><Button className="relative z-10 h-16 px-12 bg-fuchsia-600 hover:bg-white text-black font-black text-xl uppercase tracking-widest rounded-none shadow-[0_0_50px_rgba(217,70,239,0.5)] transition-all">Initialize Deploy</Button></div></div>;
const SplitHeroDemo = () => <div className="min-h-[80vh] flex flex-col md:flex-row bg-[#121212]"><div className="w-full md:w-1/2 flex items-center justify-center p-12 lg:p-24 border-r border-white/5"><div className="space-y-6 max-w-md"><h1 className="text-5xl font-black text-white leading-tight">Design.<br/>Build.<br/>Ship.</h1><p className="text-zinc-400">The ultimate two-column architecture.</p><Button className="bg-white text-black rounded-full h-12 px-8 font-bold">Get Started</Button></div></div><div className="w-full md:w-1/2 relative bg-zinc-900 min-h-[40vh]"><img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-80" alt="" /></div></div>;
const CreatorBentoDemo = () => <div className="min-h-[80vh] bg-[#0f0f12] flex items-center justify-center p-6"><div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl w-full"><div className="col-span-2 row-span-2 bg-[#18181b] rounded-3xl p-8 border border-white/5 relative overflow-hidden"><div className="w-20 h-20 bg-cyan-500 rounded-full mb-6 overflow-hidden border-2 border-white"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" className="w-full h-full object-cover"/></div><h3 className="text-3xl font-black text-white">I design interfaces.</h3><p className="text-zinc-400 mt-2">Freelance designer & creator.</p></div><div className="bg-[#18181b] rounded-3xl p-6 border border-white/5 flex items-center justify-center text-white"><Twitter size={32}/></div><div className="bg-[#18181b] rounded-3xl p-6 border border-white/5 flex items-center justify-center text-white"><Instagram size={32}/></div><div className="col-span-2 bg-emerald-900/20 rounded-3xl p-6 border border-emerald-500/20 flex items-center justify-between"><div className="flex items-center gap-4"><Music className="text-emerald-400"/><span className="text-white font-bold">Latest Spotify Playlist</span></div><Play className="text-emerald-400"/></div></div></div>;

// --- NEW 15 DEMO COMPONENTS ---
const CardTiltDemo = () => (
  <div className="min-h-[80vh] bg-[#050505] flex items-center justify-center p-6">
    <div className="w-72 h-96 bg-gradient-to-br from-zinc-800 to-[#0A0B0E] rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center transform perspective-1000 rotate-y-12 rotate-x-12 hover:rotate-y-0 hover:rotate-x-0 transition-transform duration-500">
       <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mb-6"><MousePointer2 className="text-cyan-400" size={32} /></div>
       <div className="text-white font-black text-2xl tracking-widest uppercase text-center px-4">Interactive<br/><span className="text-cyan-400">3D Tilt</span></div>
    </div>
  </div>
);

const CardGlareDemo = () => (
  <div className="min-h-[80vh] bg-[#0A0B0E] flex items-center justify-center p-6">
    <div className="w-72 h-96 relative rounded-3xl border border-white/20 overflow-hidden group cursor-pointer shadow-2xl bg-[#121212]">
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-1000 ease-in-out transform -translate-x-full -skew-x-12" />
      <div className="p-8 flex flex-col justify-end h-full">
        <Star className="text-amber-400 mb-2" size={32} />
        <h3 className="text-2xl font-black text-white uppercase">Holographic Foil</h3>
        <p className="text-xs text-zinc-500 font-mono mt-2">RARE EDITION</p>
      </div>
    </div>
  </div>
);

const TextRevealDemo = () => (
  <div className="min-h-[80vh] bg-black flex items-center justify-center p-12 text-center">
    <h2 className="text-4xl md:text-6xl font-black text-white uppercase leading-tight tracking-tighter">
      <span className="opacity-100">Scroll down.</span> <br/>
      <span className="opacity-50">Watch the text</span> <br/>
      <span className="opacity-10">illuminate dynamically.</span>
    </h2>
  </div>
);

const TextGradientDemo = () => (
  <div className="min-h-[80vh] bg-[#050505] flex items-center justify-center p-6 text-center">
    <h2 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 uppercase tracking-tighter animate-pulse">
      Fluid Gradient
    </h2>
  </div>
);

const NavSidebarDemo = () => (
  <div className="min-h-[80vh] bg-[#121212] flex p-6">
    <div className="w-20 hover:w-64 bg-black border border-white/10 rounded-3xl transition-all duration-300 overflow-hidden flex flex-col py-8 px-4 shadow-2xl">
      <div className="flex items-center gap-4 text-white px-2 mb-12 cursor-pointer whitespace-nowrap"><Globe size={24} className="shrink-0 text-cyan-400"/> <span className="font-black tracking-widest uppercase">Empire</span></div>
      <div className="space-y-6">
        <div className="flex items-center gap-4 text-zinc-500 hover:text-white px-2 cursor-pointer whitespace-nowrap"><LayoutDashboard size={24} className="shrink-0"/> <span className="font-bold">Dashboard</span></div>
        <div className="flex items-center gap-4 text-zinc-500 hover:text-white px-2 cursor-pointer whitespace-nowrap"><BarChart2 size={24} className="shrink-0"/> <span className="font-bold">Analytics</span></div>
        <div className="flex items-center gap-4 text-zinc-500 hover:text-white px-2 cursor-pointer whitespace-nowrap"><Users size={24} className="shrink-0"/> <span className="font-bold">Customers</span></div>
      </div>
    </div>
    <div className="flex-1 flex items-center justify-center text-zinc-600 font-mono text-sm uppercase tracking-widest">Hover sidebar to expand</div>
  </div>
);

const NavTabsDemo = () => (
  <div className="min-h-[80vh] bg-[#0A0B0E] flex items-center justify-center p-6">
    <div className="bg-black border border-white/10 p-2 rounded-full flex gap-2 relative shadow-inner">
      <div className="absolute top-2 bottom-2 left-2 w-32 bg-white/10 rounded-full transition-all" />
      <button className="relative z-10 w-32 py-3 text-sm font-black uppercase tracking-widest text-white text-center">Overview</button>
      <button className="relative z-10 w-32 py-3 text-sm font-black uppercase tracking-widest text-zinc-500 hover:text-zinc-300 text-center">Settings</button>
      <button className="relative z-10 w-32 py-3 text-sm font-black uppercase tracking-widest text-zinc-500 hover:text-zinc-300 text-center">Billing</button>
    </div>
  </div>
);

const BgParticlesDemo = () => (
  <div className="min-h-[80vh] bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
    <div className="absolute w-2 h-2 bg-cyan-400 rounded-full top-1/4 left-1/4 blur-sm animate-pulse" />
    <div className="absolute w-3 h-3 bg-purple-500 rounded-full top-3/4 left-1/2 blur-sm animate-bounce" />
    <div className="absolute w-1 h-1 bg-white rounded-full top-1/3 right-1/4 blur-sm animate-ping" />
    <h2 className="text-5xl font-black text-white relative z-10 uppercase tracking-tighter">Particle Field</h2>
  </div>
);

const BgGridDemo = () => (
  <div className="min-h-[80vh] bg-black flex flex-col items-center justify-center relative overflow-hidden">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom" />
    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black" />
    <h2 className="text-6xl font-black text-cyan-400 relative z-10 uppercase tracking-[-2px] italic drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">Retro Grid</h2>
  </div>
);

const BtnMagneticDemo = () => (
  <div className="min-h-[80vh] bg-[#121212] flex items-center justify-center p-6">
    <button className="w-48 h-48 bg-emerald-500 rounded-full font-black text-black uppercase tracking-widest text-lg hover:scale-110 transition-transform shadow-[0_0_40px_rgba(16,185,129,0.3)]">
      Hover Me
    </button>
  </div>
);

const BtnSwipeDemo = () => (
  <div className="min-h-[80vh] bg-[#0A0B0E] flex items-center justify-center p-6">
    <div className="w-full max-w-sm bg-black border border-white/10 rounded-full h-20 p-2 flex items-center relative overflow-hidden shadow-inner cursor-pointer group">
      <div className="text-zinc-500 font-black uppercase tracking-widest w-full text-center absolute z-0 group-hover:text-emerald-500 transition-colors">Swipe to Pay</div>
      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center relative z-10 shadow-md group-hover:translate-x-[calc(100%+14rem)] transition-transform duration-500">
        <ArrowRight size={24} className="text-black" />
      </div>
    </div>
  </div>
);

const ChartAnimatedDemo = () => (
  <div className="min-h-[80vh] bg-[#050505] flex items-end justify-center p-12 gap-4">
    <div className="w-16 bg-purple-500/20 border border-purple-500/50 rounded-t-xl h-32 hover:bg-purple-500 transition-colors" />
    <div className="w-16 bg-cyan-500/20 border border-cyan-500/50 rounded-t-xl h-64 hover:bg-cyan-500 transition-colors" />
    <div className="w-16 bg-emerald-500/20 border border-emerald-500/50 rounded-t-xl h-48 hover:bg-emerald-500 transition-colors" />
    <div className="w-16 bg-pink-500/20 border border-pink-500/50 rounded-t-xl h-80 hover:bg-pink-500 transition-colors" />
  </div>
);

const TimelineHorizDemo = () => (
  <div className="min-h-[80vh] bg-[#121212] flex items-center justify-center p-6 overflow-hidden">
    <div className="w-full max-w-4xl relative flex items-center">
      <div className="absolute left-0 right-0 h-1 bg-white/10" />
      <div className="flex justify-between w-full relative z-10">
        {[2023, 2024, 2025, 2026].map((yr, i) => (
          <div key={yr} className="flex flex-col items-center cursor-pointer group">
            <div className={cn("w-6 h-6 rounded-full border-4 mb-4 transition-colors", i===3 ? "bg-black border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]" : "bg-black border-zinc-600 group-hover:border-zinc-400")} />
            <div className={cn("font-mono font-black text-sm", i===3 ? "text-cyan-400" : "text-zinc-500")}>{yr}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ModalBlurDemo = () => (
  <div className="min-h-[80vh] bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800')] bg-cover bg-center flex items-end justify-center p-6">
    <div className="w-full max-w-xl bg-black/60 backdrop-blur-2xl border border-white/20 p-8 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="w-16 h-1 bg-white/20 rounded-full mx-auto mb-8" />
      <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-4">Blur Drawer</h3>
      <p className="text-zinc-400 font-medium">Perfect for mobile-first bottom sheets and menus.</p>
    </div>
  </div>
);

const ToastStackDemo = () => (
  <div className="min-h-[80vh] bg-[#0A0B0E] flex flex-col items-center justify-end p-6 pb-20 relative overflow-hidden">
    <div className="absolute flex flex-col gap-3 bottom-12 right-12 w-80">
      <div className="bg-[#121212] border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-4 scale-95 translate-y-4 opacity-50"><BellRing className="text-zinc-500" size={20}/> <div className="text-zinc-400 text-sm font-bold">New subscriber</div></div>
      <div className="bg-[#121212] border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-4 scale-100 translate-y-2 opacity-80"><BellRing className="text-cyan-500" size={20}/> <div className="text-white text-sm font-bold">Payment received</div></div>
      <div className="bg-[#181818] border border-emerald-500/50 p-4 rounded-2xl shadow-[0_10px_30px_rgba(16,185,129,0.2)] flex items-center gap-4"><CheckCircle2 className="text-emerald-400" size={20}/> <div className="text-emerald-50 text-sm font-bold">Empire Node Deployed</div></div>
    </div>
  </div>
);

const CartDrawerDemo = () => (
  <div className="min-h-[80vh] bg-black flex justify-end">
    <div className="w-full max-w-sm bg-[#121212] border-l border-white/10 h-full p-8 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex flex-col">
      <div className="flex justify-between items-center mb-12 border-b border-white/5 pb-6">
        <h3 className="text-2xl font-black text-white uppercase flex items-center gap-3"><ShoppingCart size={24}/> Cart</h3>
        <XIcon className="text-zinc-500" size={24}/>
      </div>
      <div className="flex-1 space-y-6">
        <div className="flex gap-4 items-center">
          <div className="w-16 h-16 bg-black border border-white/10 rounded-xl" />
          <div><div className="text-white font-bold uppercase">SaaS Protocol</div><div className="text-cyan-400 font-mono text-sm mt-1">₹499</div></div>
        </div>
      </div>
      <div className="pt-6 border-t border-white/5 mt-auto space-y-6">
        <div className="flex justify-between text-white font-black text-xl uppercase"><span>Total</span><span>₹499</span></div>
        <Button className="w-full bg-white text-black h-14 rounded-xl font-black uppercase tracking-widest text-xs">Checkout</Button>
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
      case "ui_us_vs_them": return <UsVsThemDemo />;
      case "ui_twitter_wall": return <TwitterWallDemo />;
      case "ui_recent_sales": return <RecentSalesDemo />;
      case "ui_price_pwyw": return <PWYWDemo />;
      case "ui_code_snippet": return <CodeSnippetDemo />;
      case "ui_audio_player": return <AudioPlayerDemo />;
      case "ui_quiz_funnel": return <QuizFunnelDemo />;
      case "ui_scroll_timeline": return <ScrollTimelineDemo />;
      case "ui_cal_embed": return <CalEmbedDemo />;
      case "ui_price_web3": return <Web3PricingDemo />;
      case "ui_price_toggle": return <PricingToggleDemo />;
      case "ui_social_proof": return <LogoMarqueeDemo />;
      case "ui_ticker_tape": return <TickerTapeDemo />;
      case "ui_glass_waitlist": return <GlassWaitlistDemo />;
      case "ui_cta_neon": return <NeonCTADemo />;
      case "ui_hero_split": return <SplitHeroDemo />;
      case "ui_creator_bento": return <CreatorBentoDemo />;
      
      // --- NEW 15 DEMOS ---
      case "ui_card_3d_tilt": return <CardTiltDemo />;
      case "ui_card_glare": return <CardGlareDemo />;
      case "ui_text_reveal": return <TextRevealDemo />;
      case "ui_text_gradient": return <TextGradientDemo />;
      case "ui_nav_sidebar": return <NavSidebarDemo />;
      case "ui_nav_tabs": return <NavTabsDemo />;
      case "ui_bg_particles": return <BgParticlesDemo />;
      case "ui_bg_grid": return <BgGridDemo />;
      case "ui_btn_magnetic": return <BtnMagneticDemo />;
      case "ui_btn_swipe": return <BtnSwipeDemo />;
      case "ui_chart_animated": return <ChartAnimatedDemo />;
      case "ui_timeline_horiz": return <TimelineHorizDemo />;
      case "ui_modal_blur": return <ModalBlurDemo />;
      case "ui_toast_stack": return <ToastStackDemo />;
      case "ui_cart_drawer": return <CartDrawerDemo />;

      // Mapping placeholders for others to ensure it runs
      default: return <div className="h-[80vh] flex flex-col items-center justify-center bg-black text-zinc-500 font-mono text-sm border-2 border-dashed border-white/10 rounded-3xl"><Component size={48} className="mb-4 opacity-50"/><div>Preview Loading Component ID: {activeDemo}</div></div>;
    }
  };

  // ─── FULL SCREEN LIVE DEMO OVERLAY ───
  if (activeDemo) {
    const compData = UI_COMPONENTS.find(c => c.id === activeDemo);
    return (
      <div className="fixed inset-0 z-[500] bg-black overflow-y-auto animate-in fade-in duration-300">
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[600] w-[90%] max-w-3xl">
          <div className="bg-[#0A0B0E]/90 backdrop-blur-2xl border border-white/10 p-3 rounded-2xl flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-4 pl-4">
               <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
               <span className="text-[10px] font-mono font-bold text-white uppercase tracking-widest">{compData?.name} // Live Rendering</span>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setActiveDemo(null)} variant="ghost" className="h-10 text-[9px] font-bold uppercase tracking-widest text-neutral-400 hover:text-white">
                <ArrowLeft size={14} className="mr-2" /> Exit
              </Button>
              <Button onClick={() => { setActiveDemo(null); onInspect(activeDemo); }} className="h-10 bg-cyan-500 text-black hover:bg-cyan-400 font-black text-[9px] uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.3)] px-6">
                Inspect Code — ₹{compData?.price} <ArrowRight size={14} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="min-h-screen pt-24 pb-20 pointer-events-auto flex flex-col justify-center">
          {renderDemo()}
        </div>
      </div>
    );
  }

  // ─── DEFAULT GRID VIEW ───
  return (
    <div className="animate-in fade-in duration-500 space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white flex items-center gap-3 italic">
            UI Power-Ups <Component className="text-cyan-400" size={32} />
          </h1>
          <p className="text-sm font-medium text-zinc-400">Inject standalone interactive sections into your existing architectures. <span className="text-cyan-400 ml-1">Source code provided.</span></p>
        </div>
        <div className="text-[10px] font-black font-mono bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-4 h-8 rounded-full flex items-center tracking-widest uppercase">
          {UI_COMPONENTS.length} Modules Available
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {UI_COMPONENTS.map((comp) => (
          <div 
            key={comp.id} 
            onClick={(e) => { e.stopPropagation(); onInspect(comp.id); }} 
            className={cn(
              "bg-[#0A0B0E] p-4 rounded-3xl cursor-pointer group border transition-all duration-300 hover:-translate-y-1 flex flex-col shadow-lg", 
              selectedItemId === comp.id ? "border-cyan-500 shadow-[0_0_30px_-10px_rgba(34,211,238,0.4)]" : "border-white/5 hover:border-cyan-500/50 hover:shadow-[0_0_30px_-10px_rgba(34,211,238,0.2)]"
            )}
          >
            <div className="relative aspect-[4/3] mb-4 rounded-2xl overflow-hidden bg-black border border-white/5 shrink-0">
              <img src={comp.imageSrc} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* DOCK WITH PREVIEW BUTTON */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-black/40 backdrop-blur-sm">
                <button onClick={(e) => { e.stopPropagation(); setActiveDemo(comp.id); }} className="px-6 py-3 rounded-full flex items-center justify-center bg-cyan-500 text-black hover:bg-white transition-colors shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 font-black text-[10px] uppercase tracking-widest gap-2" title="Live Preview">
                  <Play size={14} className="fill-black" /> PREVIEW
                </button>
              </div>
            </div>
            
            <div className="px-2 flex-1 flex flex-col">
               <h3 className="text-white font-black truncate text-sm mb-1 uppercase tracking-tight">{comp.name}</h3>
               <div className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest mb-4 truncate">{comp.category}</div>
               
               <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                 <span className="text-[10px] font-black text-cyan-400 flex items-center gap-1.5"><CheckCircle2 size={12}/> Injectable</span>
                 <span className="text-sm font-black text-white">+₹{comp.price}</span>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}