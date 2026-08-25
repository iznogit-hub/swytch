"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Globe, ArrowRight, LayoutGrid, CheckCircle2, 
  BookOpen, LayoutTemplate, TrendingUp, Zap, Sparkles,
  Phone, Instagram, MessagesSquare, Users, Verified,
  Database, ShieldCheck, ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- STATIC ASSET MAPPINGS ALIGNED WITH DEMO ROUTES ---
const SHOWCASE_ARCHITECTURES = [
  { id: "ai_agency", title: "AI Automation Agency", category: "Tech & B2B", image: "/images/sectors/saas.png", price: "14,999" },
  { id: "esports", title: "Esports Org", category: "Gaming", image: "/images/sectors/esports.png", price: "12,999" },
  { id: "meme_merch", title: "Streetwear & Merch", category: "E-Commerce", image: "/images/sectors/merch.png", price: "8,999" },
  { id: "mech_keyboard", title: "Custom Keyboards", category: "E-Commerce", image: "/images/sectors/keyboard.png", price: "9,999" },
  { id: "dance", title: "Dance Studio & Academy", category: "Entertainment", image: "/images/sectors/dance.png", price: "7,999" },
  { id: "musician", title: "Artist Portfolio", category: "Music", image: "/images/sectors/music.png", price: "5,999" },
  { id: "film_camera", title: "Wedding Photographers", category: "Photography", image: "/images/sectors/camera.png", price: "5,999" },
  { id: "tattoo", title: "Tattoo Studio", category: "Local Business", image: "/images/sectors/tattoo.png", price: "6,999" },
];

const SHOWCASE_MARKETING = [
  { id: "starter_pack", title: "Starter Pack", price: "₹4,999", image: "/images/marketing/social.jpg", desc: "Apni dukaan ya brand ko online le aao. Fast website, apna domain, aur direct UPI payments — sab ready." },
  { id: "growth_pack", title: "Growth Pack", price: "₹9,999", image: "/images/marketing/seo.jpg", desc: "Business badhao — Google Maps pe top rank, auto WhatsApp follow-ups, aur booking system sab included." },
  { id: "scale_pack", title: "Scale Pack", price: "₹19,999", image: "/images/marketing/scale.jpg", desc: "Full digital setup — custom design, Meta/Google ads, database, aur monthly management. Hum sab handle karenge." },
];

// Expanded Playbooks
const TOP_PLAYBOOKS = [
  { id: "app-review", title: "App Review Guide", category: "Affiliate Growth", price: "₹49", image: "/images/playbooks/thumb (1).jpg", desc: "Reels par app reviews banayein aur ₹30k-₹50k/month affiliate commission kamayein." },
  { id: "meme-agency", title: "Meme Marketing Strategy", category: "Social Reach", price: "₹49", image: "/images/playbooks/thumb (2).jpg", desc: "Memes se brand banayein. Cult audience banakar promotions ke liye ₹10k-50k charge karein." },
  { id: "cafe-loyalties", title: "Cafe Loyalty Setup", category: "Local Business", price: "₹49", image: "/images/playbooks/thumb (3).jpg", desc: "Local cafes ke liye WhatsApp loyalty program banayein aur recurring retainers close karein." },
  { id: "cold-dm", title: "Outbound Lead Generation", category: "Client Acquisition", price: "₹49", image: "/images/playbooks/thumb (4).jpg", desc: "Value-first DMs se foreign clients close karein. High-ticket editing aur design deals." },
  { id: "maps-dominator", title: "Google Maps Optimization", category: "Local SEO", price: "₹49", image: "/images/playbooks/thumb (5).jpg", desc: "Local shops ko Google Maps pe #1 rank karwayein aur ₹15k-₹25k per client charge karein." },
  { id: "ghostwriter", title: "Executive Ghostwriting", category: "Personal Branding", price: "₹49", image: "/images/playbooks/thumb (6).jpg", desc: "Startup founders ke liye content likhein. Unka time bachayein aur high-ticket retainers lein." },
  { id: "event-promo", title: "Event Promotion Strategy", category: "Events & Hospitality", price: "₹49", image: "/images/playbooks/thumb (7).jpg", desc: "Clubs aur events ke liye guaranteed footfall laayein. Entry fees aur VIP tables pe commission." },
  { id: "discord-launch", title: "Community Building Guide", category: "Audience Monetization", price: "₹49", image: "/images/playbooks/thumb (8).jpg", desc: "High-ticket Discord communities build karein aur setup plus management fees secure karein." },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-[#F7F7F8] text-[#1F1F23] font-sans overflow-x-hidden selection:bg-[#9146FF] selection:text-white relative">
      
      {/* ─── STICKY CALL INTENT ─── */}
      <a 
        href="tel:+919638812047" 
        className={cn(
          "fixed bottom-6 right-6 z-[100] bg-[#9146FF] text-white p-4 rounded-full shadow-lg hover:bg-[#772CE8] hover:scale-105 active:scale-95 transition-all duration-300 group flex items-center justify-center border border-purple-400/30",
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}
        title="Call Support"
      >
        <Phone size={22} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-full mr-3 bg-white text-[#1F1F23] text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Call Support
        </span>
      </a>

      {/* ─── TOP NAVBAR ─── */}
      <header className="sticky top-0 z-50 px-6 py-4 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="flex items-center gap-3 text-[#1F1F23] font-bold text-lg cursor-pointer">
          <div className="w-9 h-9 rounded-xl bg-[#F0E6FF] text-[#9146FF] flex items-center justify-center border border-purple-200">
            <LayoutGrid size={18} /> 
          </div>
          <span className="tracking-tight">Loyalties Network</span>
        </div>

        <div className="flex items-center gap-6 text-xs font-semibold text-[#6B6B76]">
          <a href="#frameworks" className="hover:text-[#9146FF] transition-colors hidden md:block">Frameworks</a>
          <a href="#growth" className="hover:text-[#9146FF] transition-colors hidden md:block">Services</a>
          <a href="#playbooks" className="hover:text-[#9146FF] transition-colors hidden md:block">Playbooks</a>
          <div className="h-4 w-px bg-slate-200 hidden md:block" />
          <Link href="/auth/login" className="hover:text-[#1F1F23] transition-colors hidden sm:block">Sign In</Link>
          <Link href="/auth/login" className="bg-[#9146FF] hover:bg-[#772CE8] text-white px-5 py-2.5 rounded-lg transition-all font-semibold shadow-sm hover:shadow-md">
            Get Started
          </Link>
        </div>
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="relative pt-20 sm:pt-28 pb-16 px-6 flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#F0E6FF] border border-purple-200 rounded-full text-xs font-semibold text-[#7C3AED]">
            <Sparkles size={14} className="text-[#9146FF]" />
            <span>MODERN DIGITAL WEBSITES & GROWTH FOR INDIAN SMBs</span>
          </div>
          
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#1F1F23] tracking-tight leading-[1.1]">
              Apna Business <span className="text-[#9146FF]">Online Lao.</span>
            </h1>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-700 tracking-tight">
              Customer Reach Badhao, Direct Sales Paao.
            </h2>
          </div>
          
          <p className="text-base sm:text-lg text-[#6B6B76] font-normal max-w-2xl mx-auto leading-relaxed pt-2">
            Local shop ho ya growing business — apna premium digital presence banao. High-speed custom websites, local SEO, aur automated WhatsApp leads. Everything ready <strong className="text-[#1F1F23]">starting at ₹4,999.</strong>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full sm:w-auto">
            <Link href="/auth/login" className="w-full sm:w-auto h-12 px-8 bg-[#9146FF] hover:bg-[#772CE8] text-white font-semibold text-sm rounded-lg transition-all shadow-md flex items-center justify-center gap-2 group">
              Start Your Website <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
            
            <a 
              href="https://instagram.com/loyalties.space" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-8 bg-white border border-slate-200 hover:border-purple-300 hover:bg-[#F0E6FF]/50 text-[#1F1F23] font-semibold text-sm rounded-lg transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              Contact Developer <Instagram size={16} className="text-pink-500" />
            </a>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-xs text-[#6B6B76]">
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-emerald-600" /> Direct UPI Gateway</span>
            <span className="flex items-center gap-1.5"><Zap size={16} className="text-[#9146FF]" /> 24hr Quick Delivery</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-blue-600" /> 100% Direct Orders</span>
          </div>
        </div>
      </section>

      {/* ─── PROOF MARQUEE ─── */}
      <div className="border-y border-slate-200 bg-white py-3.5 overflow-hidden flex whitespace-nowrap relative">
        <div className="animate-marquee flex items-center gap-12 text-xs font-semibold text-slate-600">
          <span className="flex items-center gap-2 text-emerald-700"><CheckCircle2 size={14}/> 14,200+ Businesses Online</span>
          <span className="flex items-center gap-2"><Globe size={14} className="text-[#9146FF]"/> High Performance Next.js Sites</span>
          <span className="flex items-center gap-2 text-purple-700"><TrendingUp size={14}/> Integrated Local Google SEO</span>
          <span className="flex items-center gap-2 text-emerald-700"><CheckCircle2 size={14}/> Zero Aggregator Commission</span>
        </div>
      </div>

      {/* ─── 3 SIMPLE STEPS ─── */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-[#9146FF] uppercase tracking-wider bg-[#F0E6FF] px-3 py-1 rounded-full">Simple Workflow</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F1F23] mt-2">How It Works</h2>
            <p className="text-[#6B6B76] text-sm mt-1 max-w-lg">Zero coding knowledge needed. Step-by-step setup tailored for local owners.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-xs hover:shadow-md transition-all border-l-4 border-l-[#9146FF]">
            <div className="text-xs font-bold text-[#9146FF] uppercase mb-4">Step 01</div>
            <h3 className="text-xl font-bold text-[#1F1F23] mb-2">Choose Design</h3>
            <p className="text-sm text-[#6B6B76] leading-relaxed">Apni industry ke according design framework pick karein. Dedicated conversion features included.</p>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-xs hover:shadow-md transition-all border-l-4 border-l-emerald-500">
            <div className="text-xs font-bold text-emerald-600 uppercase mb-4">Step 02</div>
            <h3 className="text-xl font-bold text-[#1F1F23] mb-2">Select Plan</h3>
            <p className="text-sm text-[#6B6B76] leading-relaxed">Starter (₹4,999), Growth (₹9,999) ya Scale (₹19,999) pack select karke GPay/PhonePe se secure checkout karein.</p>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-xs hover:shadow-md transition-all border-l-4 border-l-purple-500">
            <div className="text-xs font-bold text-purple-600 uppercase mb-4">Step 03</div>
            <h3 className="text-xl font-bold text-[#1F1F23] mb-2">Go Live</h3>
            <p className="text-sm text-[#6B6B76] leading-relaxed">Developer dashboard se apni brand details aur logo share karein. Site 24 hrs mein live ho jayegi.</p>
          </div>
        </div>
      </section>

      {/* ─── WEB FRAMEWORKS (ARCHITECTURES) ─── */}
      <section id="frameworks" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9146FF] uppercase tracking-wider mb-2">
              <Database size={14}/> Pre-Built Solutions
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F1F23]">Industry Frameworks</h2>
            <p className="text-[#6B6B76] text-sm mt-1 max-w-xl">High-converting designs tailored for top business niches in India.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHOWCASE_ARCHITECTURES.map((niche) => (
            <div key={niche.id} className="group bg-white rounded-2xl border border-slate-200 hover:border-[#9146FF]/40 transition-all overflow-hidden shadow-xs hover:shadow-md flex flex-col">
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img src={niche.image} alt={niche.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md text-[#1F1F23] border border-slate-200">
                  {niche.category}
                </div>
              </div>
              
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-[#1F1F23] text-lg mb-4">{niche.title}</h3>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                   <p className="text-xl font-bold text-[#1F1F23]">₹{niche.price}</p>
                   <Link href={`/niche/${niche.id}/demo`} className="bg-[#F0E6FF] hover:bg-[#9146FF] text-[#9146FF] hover:text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1">
                     Preview <ArrowRight size={14}/>
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CREATOR SPOTLIGHT ─── */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-200">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-950">
                  <video src="/videos/Master5.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover opacity-80" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                      <Verified className="text-[#9146FF]" size={16} />
                      <span className="text-[#1F1F23] font-bold text-sm">@nonaberrry</span>
                  </div>
              </div>

              <div className="space-y-6">
                  <div>
                      <span className="text-xs font-bold text-[#9146FF] uppercase tracking-wider bg-[#F0E6FF] px-3 py-1 rounded-full">Success Story</span>
                      <h3 className="text-3xl font-bold text-[#1F1F23] mt-3">Naina's Creator Network</h3>
                      <p className="text-sm text-[#6B6B76] leading-relaxed mt-2">
                          See how ambassadors use Loyalties Network to own their audience, direct website traffic, and monetize without social media algorithm dependencies.
                      </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#F7F7F8] border border-slate-200 p-4 rounded-xl">
                          <div className="text-2xl font-bold text-[#9146FF]">850K+</div>
                          <div className="text-xs font-semibold text-[#6B6B76] mt-0.5">Audience Reach</div>
                      </div>
                      <div className="bg-[#F7F7F8] border border-slate-200 p-4 rounded-xl">
                          <div className="text-2xl font-bold text-emerald-600">99.9%</div>
                          <div className="text-xs font-semibold text-[#6B6B76] mt-0.5">Uptime</div>
                      </div>
                  </div>

                  <Link href="/naina" className="inline-flex h-12 px-6 items-center justify-center bg-[#9146FF] hover:bg-[#772CE8] text-white font-semibold text-sm rounded-lg transition-all shadow-sm">
                      View Case Study <ArrowUpRight size={16} className="ml-2" />
                  </Link>
              </div>
          </div>
        </div>
      </section>

      {/* ─── GROWTH PACKAGES (3 TIERS) ─── */}
      <section id="growth" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-200">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9146FF] uppercase tracking-wider mb-2">
            <TrendingUp size={14}/> Transparent Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F1F23]">Growth Services</h2>
          <p className="text-[#6B6B76] text-sm mt-1 max-w-xl">Choose the right tier fitting your business scale. No hidden fees.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SHOWCASE_MARKETING.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl border border-slate-200 hover:border-[#9146FF]/50 transition-all p-8 flex flex-col justify-between shadow-xs hover:shadow-md relative">
              {pkg.id === 'growth_pack' && (
                <div className="absolute -top-3 right-6 bg-[#9146FF] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold text-[#1F1F23] mb-2">{pkg.title}</h3>
                <p className="text-sm text-[#6B6B76] leading-relaxed mb-6">{pkg.desc}</p>
              </div>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                 <p className="text-2xl font-bold text-[#9146FF]">{pkg.price}</p>
                 <Link href="/auth/login" className="bg-[#9146FF] hover:bg-[#772CE8] text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors shadow-xs">
                   Get Package
                 </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── STRATEGY PLAYBOOKS ─── */}
      <section id="playbooks" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-200">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9146FF] uppercase tracking-wider bg-[#F0E6FF] px-3 py-1 rounded-full mb-3">
            <BookOpen size={14} /> Knowledge Hub
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F1F23]">Business Playbooks</h2>
          <p className="text-[#6B6B76] text-sm mt-1 max-w-xl mx-auto">Step-by-step tactics, scripts, and growth formulas for modern entrepreneurs.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOP_PLAYBOOKS.map((pb) => (
             <div key={pb.id} className="bg-white rounded-2xl border border-slate-200 hover:border-purple-300 transition-all p-6 flex flex-col justify-between shadow-xs hover:shadow-md">
               <div>
                 <span className="text-[10px] font-bold text-[#9146FF] uppercase tracking-wider bg-[#F0E6FF] px-2.5 py-1 rounded-md">{pb.category}</span>
                 <h3 className="text-lg font-bold text-[#1F1F23] mt-3 mb-2">{pb.title}</h3>
                 <p className="text-xs text-[#6B6B76] leading-relaxed line-clamp-3 mb-4">{pb.desc}</p>
               </div>

               <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                  <span className="font-bold text-lg text-[#1F1F23]">{pb.price}</span>
                  <Link href="/auth/login" className="bg-slate-100 hover:bg-[#9146FF] text-[#1F1F23] hover:text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors">
                    Unlock
                  </Link>
               </div>
             </div>
          ))}
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <section className="py-20 px-6 bg-[#9146FF] text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready To Launch Your Business Online?
          </h2>
          <p className="text-purple-100 text-base max-w-xl mx-auto leading-relaxed">
            Get your fast, professional website live in under 24 hours. Full developer support included.
          </p>

          <div className="pt-4">
            <Link href="/auth/login" className="inline-flex h-12 px-8 bg-white hover:bg-slate-100 text-[#9146FF] font-bold text-sm rounded-lg transition-all shadow-md items-center gap-2">
               Get Started Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-10 px-6 border-t border-slate-200 bg-white text-center text-xs text-[#6B6B76]">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Globe size={18} className="text-[#9146FF]" />
          <span className="font-bold text-sm text-[#1F1F23]">Loyalties Network</span>
        </div>
        <p>
          EMPOWERING INDIAN LOCAL BUSINESSES & FOUNDERS. © {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  );
}