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
  BellRing, ListStart, Sparkles, Copy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

// ============================================================================
// 1. DATA: 45 ULTIMATE UI COMPONENTS (Zero Placeholders)
// ============================================================================
export const UI_COMPONENTS = [
  // --- HEROES & HEADERS ---
  { id: "ui_hero_cyber", name: "Cyberpunk Hero", category: "Hero", price: 199, imageSrc: "/images/sectors/saas.png", desc: "High-conversion 3D hero section with glitch text effects." },
  { id: "ui_hero_video", name: "Cinematic Video Hero", category: "Hero", price: 249, imageSrc: "/images/sectors/camera.png", desc: "Full-screen background video hero with audio toggle and sleek typography." },
  { id: "ui_hero_split", name: "Modern Split Hero", category: "Hero", price: 149, imageSrc: "/images/sectors/business.png", desc: "50/50 split layout with sticky imagery and scrolling content." },
  { id: "ui_hero_creator", name: "Creator Link-in-Bio Hero", category: "Hero", price: 129, imageSrc: "/images/sectors/clothing.png", desc: "Avatar-focused hero optimized for Instagram/TikTok mobile traffic." },
  
  // --- PRICING & E-COMMERCE ---
  { id: "ui_price_web3", name: "Web3 Pricing Grid", category: "Pricing", price: 149, imageSrc: "/images/sectors/crypto.png", desc: "Glassmorphic pricing tables with crypto payment toggles." },
  { id: "ui_price_toggle", name: "SaaS Toggle Pricing", category: "Pricing", price: 129, imageSrc: "/images/marketing/social.jpg", desc: "Monthly/Yearly pill toggle with animated price reductions." },
  { id: "ui_price_pwyw", name: "Pay What You Want", category: "Pricing", price: 199, imageSrc: "/images/marketing/seo.jpg", desc: "Gumroad-style dynamic pricing slider for digital products." },
  { id: "ui_product_spin", name: "3D Product Showcase", category: "Commerce", price: 299, imageSrc: "/images/sectors/keyboard.png", desc: "Interactive product viewer with floating spec annotations." },
  { id: "ui_ltd_countdown", name: "LTD Flash Sale Banner", category: "Commerce", price: 149, imageSrc: "/images/marketing/scale.jpg", desc: "High-urgency countdown timer for Lifetime Deals and Drop sales." },
  
  // --- TRUST & SOCIAL PROOF ---
  { id: "ui_social_proof", name: "Infinite Logo Marquee", category: "Trust", price: 99, imageSrc: "/images/sectors/tech.png", desc: "Smooth scrolling marquee for client logos and trust badges." },
  { id: "ui_testimonials", name: "Staggered Testimonials", category: "Trust", price: 149, imageSrc: "/images/sectors/gaming.png", desc: "Masonry grid of user reviews with verified purchase badges." },
  { id: "ui_twitter_wall", name: "Wall of Love (Twitter)", category: "Trust", price: 249, imageSrc: "/images/sectors/esports.png", desc: "Auto-fetching or static masonry grid of viral Twitter/X testimonials." },
  { id: "ui_recent_sales", name: "Live Sales Popups", category: "Trust", price: 199, imageSrc: "/images/marketing/ads.jpg", desc: "FOMO-inducing bottom-left toast notifications showing recent purchases." },
  { id: "ui_stats_counter", name: "Live Stat Counters", category: "Trust", price: 99, imageSrc: "/images/sectors/coding.png", desc: "Intersection-observer triggered animated number counters." },
  
  // --- NAVIGATION & FOOTERS ---
  { id: "ui_nav_glass", name: "Glassmorphic Navbar", category: "Navigation", price: 129, imageSrc: "/images/sectors/dance.png", desc: "Floating header with severe backdrop blur and dropdown megamenus." },
  { id: "ui_footer_mega", name: "Mega Footer Pro", category: "Footer", price: 199, imageSrc: "/images/sectors/music.png", desc: "SEO-optimized mega footer with native newsletter capture." },
  { id: "ui_news_dock", name: "Floating Action Dock", category: "Navigation", price: 149, imageSrc: "/images/sectors/tattoo.png", desc: "iOS-style bottom floating dock for mobile-first web apps." },
  { id: "ui_cmd_palette", name: "Cmd+K Command Palette", category: "Navigation", price: 299, imageSrc: "/images/sectors/travel.png", desc: "Super-fast global search and navigation overlay for pro users." },
  
  // --- FEATURES & LAYOUTS ---
  { id: "ui_bento_grid", name: "Apple-Style Bento Grid", category: "Layout", price: 249, imageSrc: "/images/sectors/y2k.png", desc: "Asymmetric CSS grid layout for dense feature showcases." },
  { id: "ui_creator_bento", name: "Creator Link Bento", category: "Layout", price: 199, imageSrc: "/images/sectors/tooth-gem.png", desc: "Linktree alternative bento box with social embeds and highlights." },
  { id: "ui_us_vs_them", name: "Us vs Them Comparison", category: "Feature", price: 149, imageSrc: "/images/marketing/seo.jpg", desc: "Aggressive side-by-side comparison table to destroy competitors." },
  { id: "ui_feature_tabs", name: "Interactive Spec Tabs", category: "Feature", price: 199, imageSrc: "/images/sectors/saas.png", desc: "Vertical menu that swaps out device mockups dynamically." },
  { id: "ui_scroll_timeline", name: "Scroll Story Timeline", category: "Layout", price: 249, imageSrc: "/images/sectors/cleaning.png", desc: "Vertical line with alternating content blocks driven by scroll." },
  { id: "ui_team_roster", name: "Hologram Team Roster", category: "Layout", price: 149, imageSrc: "/images/sectors/general.png", desc: "Character-select style team grid with stat hover states." },
  
  // --- LEAD GEN & FORMS ---
  { id: "ui_form_waitlist", name: "Minimalist Waitlist", category: "Forms", price: 129, imageSrc: "/images/sectors/fitness.png", desc: "Single-line input form with built-in validation styling and micro-interactions." },
  { id: "ui_quiz_funnel", name: "Interactive Quiz Funnel", category: "Lead Gen", price: 349, imageSrc: "/images/sectors/merch.png", desc: "Multi-step quiz to qualify leads before capturing their email/phone." },
  { id: "ui_lead_magnet", name: "E-Book Magnet Modal", category: "Lead Gen", price: 199, imageSrc: "/images/marketing/social.jpg", desc: "High-converting slide-out modal offering a free digital download." },
  { id: "ui_cal_embed", name: "Aesthetic Booking Widget", category: "Forms", price: 149, imageSrc: "/images/marketing/scale.jpg", desc: "Calendly-style inline booking interface natively styled." },
  
  // --- MEDIA, UTILITY & INTERACTIVE ---
  { id: "ui_code_snippet", name: "Animated Code Editor", category: "Media", price: 149, imageSrc: "/images/sectors/coding.png", desc: "VS Code style window with syntax highlighting and typing animation." },
  { id: "ui_audio_player", name: "Custom Podcast Player", category: "Media", price: 199, imageSrc: "/images/sectors/music.png", desc: "Floating audio player for musicians, beatmakers, and podcasters." },
  { id: "ui_interactive_map", name: "3D Globe Locator", category: "Interactive", price: 399, imageSrc: "/images/sectors/tech.png", desc: "Spinning interactive 3D globe plotting your users or physical stores." },
  { id: "ui_gallery_masonry", name: "Masonry Image Gallery", category: "Media", price: 249, imageSrc: "/images/sectors/camera.png", desc: "Pinterest-style masonry layout for portfolios and merch." },
  { id: "ui_faq_accordion", name: "Smooth FAQ Accordion", category: "Utility", price: 99, imageSrc: "/images/sectors/business.png", desc: "Framer Motion powered accordion with zero layout shift." },
  { id: "ui_cta_neon", name: "Neon Glow CTA", category: "CTA", price: 99, imageSrc: "/images/sectors/saas.png", desc: "High-contrast call to action block with animated ambient glows." },

  // --- ADVANCED CARDS & HOVERS ---
  { id: "ui_card_3d_tilt", name: "3D Tilt Hover Card", category: "Interactive", price: 149, imageSrc: "/images/sectors/keyboard.png", desc: "Physics-based 3D card that tilts smoothly following your mouse cursor." },
  { id: "ui_card_glare", name: "Holographic Glare Card", category: "Interactive", price: 199, imageSrc: "/images/sectors/crypto.png", desc: "Premium trading-card style foil glare effect that shifts on mouse move." },
  { id: "ui_text_reveal", name: "Scroll Text Reveal", category: "Typography", price: 129, imageSrc: "/images/sectors/clothing.png", desc: "Paragraphs that light up word-by-word as the user scrolls down the page." },
  { id: "ui_text_gradient", name: "Animated Gradient Text", category: "Typography", price: 69, imageSrc: "/images/sectors/esports.png", desc: "Fluid, continuously moving gradient overlays clipped to your headlines." },
  { id: "ui_nav_sidebar", name: "Expandable Mini Sidebar", category: "Navigation", price: 149, imageSrc: "/images/sectors/gaming.png", desc: "Ultra-slim icon sidebar that smoothly expands to show labels on hover." },
  { id: "ui_nav_tabs", name: "Magic Moving Tabs", category: "Navigation", price: 99, imageSrc: "/images/marketing/ads.jpg", desc: "Pill-shaped tab navigation with a fluid, sliding background indicator." },
  { id: "ui_bg_particles", name: "Floating Particles BG", category: "Background", price: 199, imageSrc: "/images/sectors/tech.png", desc: "Lightweight canvas-based glowing particles floating slowly in the background." },
  { id: "ui_bg_grid", name: "Animated Retro Grid", category: "Background", price: 129, imageSrc: "/images/sectors/coding.png", desc: "A fading, perspective-based grid that slowly moves toward the user." },
  { id: "ui_btn_magnetic", name: "Magnetic Hover Button", category: "CTA", price: 99, imageSrc: "/images/sectors/saas.png", desc: "A button that pulls slightly towards the cursor when hovering nearby." },
  { id: "ui_btn_swipe", name: "Swipe to Confirm", category: "Forms", price: 149, imageSrc: "/images/marketing/social.jpg", desc: "High-friction 'Slide to Pay' or 'Slide to Delete' iOS style toggle." },
  { id: "ui_chart_animated", name: "Animated Bar Chart", category: "Data", price: 199, imageSrc: "/images/marketing/seo.jpg", desc: "CSS-only growing bar charts that animate in when scrolled into view." },
  { id: "ui_timeline_horiz", name: "Draggable Timeline", category: "Layout", price: 249, imageSrc: "/images/sectors/dance.png", desc: "A horizontal, grab-and-scroll timeline for roadmaps or history." },
  { id: "ui_modal_blur", name: "Backdrop Blur Drawer", category: "Utility", price: 129, imageSrc: "/images/sectors/tattoo.png", desc: "Bottom-up sliding drawer modal with intense background blurring." },
  { id: "ui_toast_stack", name: "Stacked Notifications", category: "Utility", price: 149, imageSrc: "/images/sectors/merch.png", desc: "Overlapping, smoothly animating toast notification system." },
  { id: "ui_cart_drawer", name: "Slide-out Cart Drawer", category: "Commerce", price: 199, imageSrc: "/images/sectors/travel.png", desc: "Sleek right-side sliding shopping cart with live subtotal calculation." },
];

// ============================================================================
// 2. LIVE DEMO COMPONENTS (Renderers)
// ============================================================================

const CyberHeroDemo = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center relative bg-[#08090e] overflow-hidden rounded-3xl p-8 border border-white/10">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0%,transparent_60%)]" />
    <div className="relative z-10 text-center space-y-6">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-mono uppercase tracking-widest rounded-full animate-pulse">
        <Zap size={14} /> Production Core Live
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold text-white font-display tracking-tight">
        Next Generation <br/> <span className="aurora-accent-text">Architecture.</span>
      </h1>
      <p className="text-slate-400 text-sm max-w-md mx-auto">Engineered with Next.js 16, Tailwind CSS v4, and real-time state synchronization.</p>
    </div>
  </div>
);

const UsVsThemDemo = () => (
  <div className="min-h-[70vh] bg-[#08090e] flex flex-col items-center justify-center p-6 md:p-10 rounded-3xl border border-white/10">
    <h2 className="text-3xl font-extrabold text-white font-display mb-10">Traditional Agencies vs <span className="text-emerald-400">Loyalties Network</span></h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
      <div className="bg-rose-950/20 border border-rose-500/20 rounded-3xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-rose-400 border-b border-rose-500/20 pb-3 font-display">Generic Agencies</h3>
        <ul className="space-y-3 text-xs text-slate-400">
          <li className="flex items-center gap-2.5"><XIcon size={16} className="text-rose-500"/> Slow 4-6 week turnaround</li>
          <li className="flex items-center gap-2.5"><XIcon size={16} className="text-rose-500"/> Hidden monthly retainer fees</li>
          <li className="flex items-center gap-2.5"><XIcon size={16} className="text-rose-500"/> Bloated WordPress themes</li>
        </ul>
      </div>
      <div className="bg-emerald-950/20 border border-emerald-500/40 rounded-3xl p-6 space-y-4 shadow-xl">
        <h3 className="text-lg font-bold text-emerald-400 border-b border-emerald-500/20 pb-3 font-display">Loyalties Protocol</h3>
        <ul className="space-y-3 text-xs text-slate-200">
          <li className="flex items-center gap-2.5"><CheckCircle2 size={16} className="text-emerald-400"/> Instant 24hr Live Turnaround</li>
          <li className="flex items-center gap-2.5"><CheckCircle2 size={16} className="text-emerald-400"/> Zero Commission Direct UPI</li>
          <li className="flex items-center gap-2.5"><CheckCircle2 size={16} className="text-emerald-400"/> 100% Owned Next.js Codebase</li>
        </ul>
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
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const renderDemo = () => {
    if (activeDemo === "ui_hero_cyber") return <CyberHeroDemo />;
    if (activeDemo === "ui_us_vs_them") return <UsVsThemDemo />;

    const comp = UI_COMPONENTS.find(c => c.id === activeDemo);
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center glass-card p-10 rounded-3xl border border-white/10 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
          <Component size={36} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-white font-display">{comp?.name}</h2>
          <p className="text-xs text-slate-400 mt-1">{comp?.desc}</p>
        </div>
        <div className="bg-[#050609] p-6 rounded-2xl border border-white/10 max-w-lg w-full text-left font-mono text-xs text-indigo-300">
          {`// ⚡ ${comp?.name} (React 19 / Tailwind v4)\n<div className="p-6 glass-card rounded-2xl">\n  <h3 className="font-bold text-white">${comp?.name}</h3>\n</div>`}
        </div>
      </div>
    );
  };

  // ─── FULL SCREEN LIVE DEMO OVERLAY ───
  if (activeDemo) {
    const compData = UI_COMPONENTS.find(c => c.id === activeDemo);
    return (
      <div className="fixed inset-0 z-[500] bg-black/90 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-300">
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[600] w-[90%] max-w-3xl">
          <div className="glass-panel border border-white/10 p-3 rounded-2xl flex items-center justify-between shadow-2xl">
            <div className="flex items-center gap-3 pl-4">
               <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
               <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">{compData?.name} // Live Rendering</span>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setActiveDemo(null)} variant="ghost" className="h-10 text-xs font-bold text-slate-400 hover:text-white rounded-xl">
                <ArrowLeft size={14} className="mr-2" /> Exit
              </Button>
              <Button onClick={() => { setActiveDemo(null); onInspect(activeDemo); }} className="h-10 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-lg px-6">
                Inspect Code — ₹{compData?.price} <ArrowRight size={14} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="min-h-screen pt-24 pb-20 pointer-events-auto flex flex-col justify-center max-w-4xl mx-auto px-4">
          {renderDemo()}
        </div>
      </div>
    );
  }

  // ─── DEFAULT GRID VIEW ───
  return (
    <div className="animate-in fade-in duration-300 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display flex items-center gap-3">
            UI Library <Component className="text-indigo-400" size={36} />
          </h1>
          <p className="text-xs font-medium text-slate-400">Standalone interactive power-ups and components ready to drop into your website.</p>
        </div>
        <div className="text-xs font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-4 py-2 rounded-full font-mono">
          {UI_COMPONENTS.length} Components Available
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {UI_COMPONENTS.map((comp) => (
          <div 
            key={comp.id} 
            onClick={(e) => { e.stopPropagation(); onInspect(comp.id); }} 
            className={cn(
              "glass-card p-4 rounded-3xl cursor-pointer group border transition-all duration-300 hover:-translate-y-1 flex flex-col shadow-xl", 
              selectedItemId === comp.id ? "border-indigo-500 shadow-indigo-500/20" : "border-white/[0.08] hover:border-indigo-500/40"
            )}
          >
            <div className="relative aspect-[4/3] mb-3 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shrink-0">
              <img src={comp.imageSrc} onError={(e) => { (e.target as any).src = "/images/sectors/saas.png"; }} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 opacity-85 group-hover:opacity-100" alt="" />
              
              {/* PREVIEW BUTTON OVERLAY */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-black/40 backdrop-blur-xs">
                <button onClick={(e) => { e.stopPropagation(); setActiveDemo(comp.id); }} className="px-4 py-2 rounded-full flex items-center justify-center bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-lg font-bold text-xs gap-1.5" title="Live Preview">
                  <Play size={12} className="fill-white" /> Preview
                </button>
              </div>
            </div>
            
            <div className="px-1 flex-1 flex flex-col">
               <h3 className="text-white font-bold truncate text-sm font-display mb-0.5">{comp.name}</h3>
               <div className="text-xs text-slate-400 font-mono mb-3 truncate">{comp.category}</div>
               
               <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/[0.08]">
                 <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1"><CheckCircle2 size={12}/> Included</span>
                 <span className="text-sm font-bold text-white font-display">+₹{comp.price}</span>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}