"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Globe, ArrowRight, LayoutGrid, CheckCircle2, 
  BookOpen, LayoutTemplate, TrendingUp, Zap, Sparkles,
  Phone, Instagram, Users, Verified,
  Database, ShieldCheck, ArrowUpRight, Cpu, Layers,
  Compass, Play, Star, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- STATIC ASSET MAPPINGS ALIGNED WITH VERIFIED LOCAL ASSETS ---
const SHOWCASE_ARCHITECTURES = [
  { id: "ai_agency", title: "AI Automation Agency", category: "Tech & B2B", image: "/images/sectors/saas.png", price: "14,999", badge: "AI Powered" },
  { id: "esports", title: "Esports Org & Gaming", category: "Gaming", image: "/images/sectors/esports.png", price: "12,999", badge: "High FPS" },
  { id: "meme_merch", title: "Streetwear & Merch", category: "E-Commerce", image: "/images/sectors/clothing.png", price: "8,999", badge: "Direct UPI" },
  { id: "mech_keyboard", title: "Custom Keyboards", category: "E-Commerce", image: "/images/sectors/keyboard.png", price: "9,999", badge: "3D Specs" },
  { id: "dance", title: "Dance Studio & Academy", category: "Entertainment", image: "/images/sectors/dance.png", price: "7,999", badge: "Auto Booking" },
  { id: "musician", title: "Artist & Music Portfolio", category: "Music", image: "/images/sectors/music.png", price: "5,999", badge: "Media Player" },
  { id: "film_camera", title: "Wedding Photographers", category: "Photography", image: "/images/sectors/camera.png", price: "5,999", badge: "4K Showcase" },
  { id: "tattoo", title: "Tattoo Studio & Ink", category: "Local Business", image: "/images/sectors/tattoo.png", price: "6,999", badge: "Local SEO" },
];

const SHOWCASE_MARKETING = [
  { 
    id: "starter_pack", 
    title: "Starter Pack", 
    price: "₹4,999", 
    image: "/images/marketing/social.jpg", 
    desc: "Apni dukaan ya brand ko online le aao. Fast website, apna domain, aur direct UPI payments — zero commission, 100% ready.",
    features: ["Custom Domain Setup", "Direct UPI Gateway", "Mobile Responsive UI", "24-Hour Live Deployment"]
  },
  { 
    id: "growth_pack", 
    title: "Growth Pack", 
    price: "₹9,999", 
    image: "/images/marketing/seo.jpg", 
    desc: "Business badhao — Google Maps pe top rank, auto WhatsApp follow-ups, aur multi-page booking catalog sab included.",
    popular: true,
    features: ["Multi-page Catalog", "Google Maps #1 SEO", "Auto WhatsApp Inquiries", "Dedicated Developer Channel"]
  },
  { 
    id: "scale_pack", 
    title: "Scale Pack", 
    price: "₹19,999", 
    image: "/images/marketing/scale.jpg", 
    desc: "Full digital setup — custom bespoke design, Meta/Google ads funnels, cloud database, aur continuous monthly management.",
    features: ["Custom 3D Animations", "Ad Funnel Integration", "Cloud Database Storage", "Full Monthly Retainer"]
  },
];

const TOP_PLAYBOOKS = [
  { id: "app-review", title: "App Review Guide", category: "Affiliate Growth", price: "₹49", image: "/images/playbooks/thumb (1).jpg", desc: "Reels par app reviews banayein aur ₹30k-₹50k/month affiliate commission kamayein." },
  { id: "meme-agency", title: "Meme Marketing Strategy", category: "Social Reach", price: "₹49", image: "/images/playbooks/thumb (2).jpg", desc: "Memes se brand banayein. Cult audience banakar promotions ke liye ₹10k-50k charge karein." },
  { id: "cafe-loyalties", title: "Cafe Loyalty Setup", category: "Local Business", price: "₹49", image: "/images/playbooks/thumb (3).jpg", desc: "Local cafes ke liye WhatsApp loyalty program banayein aur recurring retainers close karein." },
  { id: "cold-dm", title: "Outbound Lead Gen", category: "Client Acquisition", price: "₹49", image: "/images/playbooks/thumb (4).jpg", desc: "Value-first DMs se foreign clients close karein. High-ticket editing aur design deals." },
  { id: "maps-dominator", title: "Google Maps Domination", category: "Local SEO", price: "₹49", image: "/images/playbooks/thumb (5).jpg", desc: "Local shops ko Google Maps pe #1 rank karwayein aur ₹15k-₹25k per client charge karein." },
  { id: "ghostwriter", title: "Executive Ghostwriting", category: "Personal Branding", price: "₹49", image: "/images/playbooks/thumb (6).jpg", desc: "Startup founders ke liye content likhein. Unka time bachayein aur high-ticket retainers lein." },
  { id: "event-promo", title: "Event Promotion Tactics", category: "Events & Hospitality", price: "₹49", image: "/images/playbooks/thumb (7).jpg", desc: "Clubs aur events ke liye guaranteed footfall laayein. Entry fees aur VIP tables pe commission." },
  { id: "discord-launch", title: "Community Monetization", category: "Audience Growth", price: "₹49", image: "/images/playbooks/thumb (8).jpg", desc: "High-ticket Discord communities build karein aur setup plus management fees secure karein." },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-[#08090e] text-slate-100 font-sans overflow-x-hidden selection:bg-indigo-600 selection:text-white relative">
      
      {/* ─── AMBIENT BACKGROUND GLOWS ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-indigo-600/15 via-purple-600/5 to-transparent blur-[120px]" />
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/8 blur-[140px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 blur-[140px]" />
      </div>

      {/* ─── STICKY CALL INTENT ─── */}
      <a 
        href="tel:+919638812047" 
        className={cn(
          "fixed bottom-6 right-6 z-[100] bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300 group flex items-center justify-center border border-indigo-400/30",
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}
        title="Call Direct Support"
      >
        <Phone size={22} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-full mr-3 bg-slate-900/95 backdrop-blur-md text-slate-100 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Call Developer Line
        </span>
      </a>

      {/* ─── TOP NAVBAR ─── */}
      <header className="sticky top-0 z-50 px-6 py-4 flex justify-between items-center bg-[#08090e]/80 backdrop-blur-xl border-b border-white/[0.08]">
        <Link href="/" className="flex items-center gap-3 text-white font-bold text-lg cursor-pointer group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-inner group-hover:scale-105 transition-transform">
            <LayoutGrid size={20} /> 
          </div>
          <div className="flex flex-col">
            <span className="font-display tracking-tight font-extrabold text-base leading-none text-white">Loyalties Network</span>
            <span className="text-[10px] text-indigo-400 font-mono font-medium tracking-widest mt-1">EMPIRE OS v3.2</span>
          </div>
        </Link>

        <nav className="flex items-center gap-6 text-xs font-semibold text-slate-400">
          <a href="#frameworks" className="hover:text-indigo-400 transition-colors hidden md:block">Frameworks</a>
          <a href="#services" className="hover:text-indigo-400 transition-colors hidden md:block">Services</a>
          <a href="#playbooks" className="hover:text-indigo-400 transition-colors hidden md:block">Playbooks</a>
          <div className="h-4 w-px bg-white/10 hidden md:block" />
          <Link href="/auth/login" className="hover:text-white transition-colors hidden sm:block">Sign In</Link>
          <Link href="/auth/login" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl transition-all font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98]">
            Get Started
          </Link>
        </nav>
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="relative pt-20 sm:pt-28 pb-20 px-6 flex flex-col items-center justify-center text-center z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-xs font-semibold text-indigo-300 backdrop-blur-md">
            <Sparkles size={14} className="text-indigo-400 animate-pulse" />
            <span>MODERN DIGITAL ARCHITECTURES & GROWTH ENGINES FOR FOUNDERS</span>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display leading-[1.1]">
              Apna Business <span className="aurora-accent-text">Online Lao.</span>
            </h1>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-300 tracking-tight font-display">
              Customer Reach Badhao, Direct Sales Paao.
            </h2>
          </div>
          
          <p className="text-base sm:text-lg text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed pt-2">
            Local shop ho ya growing brand — apna custom digital footprint deploy karo. High-speed websites, local SEO dominance, aur automated WhatsApp leads. Everything live <strong className="text-emerald-400 font-bold">starting at ₹4,999.</strong>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full sm:w-auto">
            <Link href="/auth/login" className="w-full sm:w-auto h-13 px-8 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm rounded-xl transition-all shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 group hover:scale-105 active:scale-95">
              Launch Your Website <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
            
            <a 
              href="https://instagram.com/loyalties.space" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-13 px-8 glass-card hover:border-indigo-500/40 text-slate-200 hover:text-white font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              Contact Developer <Instagram size={16} className="text-pink-400" />
            </a>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 pt-10 text-xs text-slate-400">
            <span className="flex items-center gap-2 bg-white/[0.03] px-3.5 py-1.5 rounded-full border border-white/[0.06]">
              <ShieldCheck size={16} className="text-emerald-400" /> Direct UPI Gateway (0% Fee)
            </span>
            <span className="flex items-center gap-2 bg-white/[0.03] px-3.5 py-1.5 rounded-full border border-white/[0.06]">
              <Zap size={16} className="text-indigo-400" /> 24hr Live Turnaround
            </span>
            <span className="flex items-center gap-2 bg-white/[0.03] px-3.5 py-1.5 rounded-full border border-white/[0.06]">
              <CheckCircle2 size={16} className="text-cyan-400" /> 100% Owned Source Code
            </span>
          </div>
        </div>
      </section>

      {/* ─── PROOF MARQUEE ─── */}
      <div className="border-y border-white/[0.08] bg-[#0c101a]/80 backdrop-blur-md py-4 overflow-hidden flex whitespace-nowrap relative z-10">
        <div className="animate-marquee flex items-center gap-12 text-xs font-semibold text-slate-300">
          <span className="flex items-center gap-2 text-emerald-400"><CheckCircle2 size={14}/> 14,200+ Businesses Online</span>
          <span className="flex items-center gap-2 text-indigo-300"><Globe size={14} className="text-indigo-400"/> Next.js 16 Ultra-Fast Load Speeds</span>
          <span className="flex items-center gap-2 text-purple-400"><TrendingUp size={14}/> Integrated Local Google SEO #1</span>
          <span className="flex items-center gap-2 text-amber-400"><Star size={14}/> 4.9/5 Rating from Indian Founders</span>
          <span className="flex items-center gap-2 text-cyan-400"><Zap size={14}/> Zero Aggregator Commission</span>
        </div>
      </div>

      {/* ─── 3 SIMPLE STEPS ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="mb-14 text-center sm:text-left">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full">Streamlined Protocol</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-3 font-display">How It Works</h2>
          <p className="text-slate-400 text-sm mt-2 max-w-lg">Zero coding knowledge needed. Step-by-step setup tailored for Indian entrepreneurs.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card-hover p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
            <div className="text-xs font-mono font-bold text-indigo-400 uppercase mb-4 tracking-wider">Step 01</div>
            <h3 className="text-2xl font-bold text-white mb-2 font-display">Choose Architecture</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Apni industry ke according design framework select karein. Built-in direct booking, inquiry and product catalog.</p>
          </div>

          <div className="glass-card-hover p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />
            <div className="text-xs font-mono font-bold text-emerald-400 uppercase mb-4 tracking-wider">Step 02</div>
            <h3 className="text-2xl font-bold text-white mb-2 font-display">Select Plan & Checkout</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Starter (₹4,999), Growth (₹9,999) ya Scale (₹19,999) pack select karke GPay/PhonePe se instant secure payment karein.</p>
          </div>

          <div className="glass-card-hover p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
            <div className="text-xs font-mono font-bold text-purple-400 uppercase mb-4 tracking-wider">Step 03</div>
            <h3 className="text-2xl font-bold text-white mb-2 font-display">Configure & Go Live</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Dashboard se apna brand name, logo aur colors set karein. Developer team 24 hrs me site live deploy kar degi.</p>
          </div>
        </div>
      </section>

      {/* ─── WEB FRAMEWORKS (ARCHITECTURES) ─── */}
      <section id="frameworks" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-14 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">
              <Database size={14}/> Pre-Built Deployments
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display">Industry Frameworks</h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">High-converting designs tailored for top business niches in India.</p>
          </div>
          <Link href="/auth/login" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            Explore All Frameworks <ChevronRight size={14}/>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHOWCASE_ARCHITECTURES.map((niche) => (
            <div key={niche.id} className="glass-card-hover rounded-3xl overflow-hidden flex flex-col group border border-white/[0.08]">
              <div className="relative h-48 overflow-hidden bg-slate-900/50">
                <img src={niche.image} alt={niche.title} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                <div className="absolute top-3 left-3 text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-indigo-300 border border-indigo-500/30">
                  {niche.badge}
                </div>
                <div className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-slate-300 border border-white/10">
                  {niche.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-white text-lg mb-4 font-display group-hover:text-indigo-400 transition-colors">{niche.title}</h3>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/[0.08]">
                   <div>
                     <span className="text-[10px] text-slate-400 uppercase font-mono block">Setup Price</span>
                     <p className="text-xl font-bold text-white font-display">₹{niche.price}</p>
                   </div>
                   <Link href={`/niche/${niche.id}/demo`} className="bg-indigo-500/10 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-semibold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5">
                     <Play size={12} className="fill-current" /> Preview
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CREATOR SPOTLIGHT ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="glass-card rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden border border-white/10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-slate-950 shadow-2xl">
                  <video src="/videos/Master5.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover opacity-85" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 shadow-lg">
                      <Verified className="text-indigo-400" size={16} />
                      <span className="text-white font-bold text-sm">@nonaberrry</span>
                  </div>
              </div>

              <div className="space-y-6">
                  <div>
                      <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full">Success Story</span>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-4 font-display">Naina's Creator Network</h3>
                      <p className="text-sm text-slate-400 leading-relaxed mt-2">
                          Learn how creators and agencies use Loyalties Network to eliminate aggregator platform fees, direct high-intent traffic, and automate high-ticket sales.
                      </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/[0.03] border border-white/[0.06] p-5 rounded-2xl">
                          <div className="text-3xl font-extrabold text-indigo-400 font-display">850K+</div>
                          <div className="text-xs font-semibold text-slate-400 mt-1">Audience Reach</div>
                      </div>
                      <div className="bg-white/[0.03] border border-white/[0.06] p-5 rounded-2xl">
                          <div className="text-3xl font-extrabold text-emerald-400 font-display">99.9%</div>
                          <div className="text-xs font-semibold text-slate-400 mt-1">System Uptime</div>
                      </div>
                  </div>

                  <Link href="/naina" className="inline-flex h-13 px-8 items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-indigo-500/25">
                      Explore Case Study <ArrowUpRight size={16} className="ml-2" />
                  </Link>
              </div>
          </div>
        </div>
      </section>

      {/* ─── GROWTH PACKAGES (3 TIERS) ─── */}
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="mb-14 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2">
            <TrendingUp size={14}/> Transparent Pricing
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display">Growth Services</h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xl">Choose the right tier fitting your business scale. No hidden fees or recurring lock-in.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SHOWCASE_MARKETING.map((pkg) => (
            <div key={pkg.id} className={cn(
              "glass-card rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300",
              pkg.popular ? "border-indigo-500/50 shadow-2xl shadow-indigo-500/10 bg-[#0f1422]/90" : "border-white/[0.08] hover:border-white/20"
            )}>
              {pkg.popular && (
                <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 font-display">{pkg.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">{pkg.desc}</p>

                <div className="space-y-3 pt-4 border-t border-white/[0.06] mb-8">
                  {pkg.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                      <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between mt-auto">
                 <div>
                   <span className="text-[10px] text-slate-400 uppercase font-mono block">One-time Investment</span>
                   <p className="text-2xl font-extrabold text-white font-display">{pkg.price}</p>
                 </div>
                 <Link href="/auth/login" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-lg shadow-indigo-500/20">
                   Get Package
                 </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── STRATEGY PLAYBOOKS ─── */}
      <section id="playbooks" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full mb-3">
            <BookOpen size={14} /> Knowledge Hub
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display">Business Playbooks</h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto">Tactical blueprints, direct WhatsApp sales scripts, and viral growth formulas.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOP_PLAYBOOKS.map((pb) => (
             <div key={pb.id} className="glass-card-hover rounded-3xl p-6 flex flex-col justify-between border border-white/[0.08] group">
               <div>
                 <div className="flex items-center justify-between mb-3">
                   <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg font-mono">
                     {pb.category}
                   </span>
                 </div>
                 <h3 className="text-lg font-bold text-white mb-2 font-display group-hover:text-indigo-400 transition-colors">{pb.title}</h3>
                 <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4">{pb.desc}</p>
               </div>

               <div className="flex items-center justify-between pt-4 border-t border-white/[0.08] mt-auto">
                  <span className="font-bold text-lg text-emerald-400 font-display">{pb.price}</span>
                  <Link href="/auth/login" className="bg-white/[0.06] hover:bg-indigo-600 text-slate-200 hover:text-white font-semibold text-xs px-4 py-2 rounded-xl transition-all border border-white/10">
                    Unlock Guide
                  </Link>
               </div>
             </div>
          ))}
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <section className="py-24 px-6 relative z-10 border-t border-white/[0.08] bg-gradient-to-b from-[#08090e] to-[#0c101a]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-white">
            Ready To Launch Your Digital Presence?
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            Get your fast, custom website live in under 24 hours. Full developer support included.
          </p>

          <div className="pt-4">
            <Link href="/auth/login" className="inline-flex h-13 px-10 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm rounded-xl transition-all shadow-xl shadow-indigo-500/25 items-center gap-2 hover:scale-105 active:scale-95">
               Get Started Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-12 px-6 border-t border-white/[0.08] bg-[#06080d] text-center text-xs text-slate-500 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Globe size={18} className="text-indigo-400" />
          <span className="font-bold text-sm text-white font-display">Loyalties Network</span>
        </div>
        <p>
          EMPOWERING INDIAN ENTREPRENEURS & FOUNDERS. © {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  );
}