"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Globe, ArrowRight, LayoutGrid, CheckCircle2, 
  Component, BookOpen, ArrowUpRight,
  ShieldCheck, LayoutTemplate, Smartphone, TrendingUp,
  Eye, Zap, Play, Terminal, Crown, Flame, Star, Trophy, Sword, TargetIcon,
  Cpu, LockIcon, Plus, Phone, Activity, Instagram, MessagesSquare, Users, Verified,
  Database, Skull
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- STATIC ASSET MAPPINGS ALIGNED WITH DEMO ROUTES ---
const SHOWCASE_ARCHITECTURES = [
  { id: "ai_agency", title: "AI Automation Agency", category: "Tech & B2B", image: "/images/sectors/saas.png", price: "14,999" },
  { id: "esports", title: "Esports Org", category: "Gaming", image: "/images/sectors/esports.png", price: "12,999" },
  { id: "meme_merch", title: "Streetwear & Merch", category: "E-Commerce", image: "/images/sectors/merch.png", price: "8,999" },
  { id: "mech_keyboard", title: "Custom Keyboards", category: "E-Commerce", image: "/images/sectors/keyboard.png", price: "9,999" },
  { id: "dance", title: "Dance Crew / Studio", category: "Entertainment", image: "/images/sectors/dance.png", price: "7,999" },
  { id: "musician", title: "Artist Portfolio", category: "Music", image: "/images/sectors/music.png", price: "5,999" },
  { id: "film_camera", title: "Wedding Photographers", category: "Photography", image: "/images/sectors/camera.png", price: "5,999" },
  { id: "tattoo", title: "Tattoo Studio", category: "Local Business", image: "/images/sectors/tattoo.png", price: "6,999" },
];

const SHOWCASE_MARKETING = [
  { id: "starter_social", title: "Starter Social", price: "₹3,999", image: "/images/marketing/social.jpg", desc: "Apne brand ki online presence banayein. Instagram aur Facebook par daily viral growth." },
  { id: "local_seo", title: "Local Dominance", price: "₹9,999", image: "/images/marketing/seo.jpg", desc: "Google Maps pe #1 rank laayein. Local customers ko organically kheenchne ka proven tareeqa." },
  { id: "growth_ads", title: "Growth & Leads", price: "₹7,999", image: "/images/marketing/ads.jpg", desc: "Meta aur Google Ads se seedha sales aur high-quality leads. ROAS guarantee ke saath." },
  { id: "ultimate_scale", title: "Ultimate Scale", price: "₹14,999", image: "/images/marketing/scale.jpg", desc: "Pura agency experience. Social media, ads, aur SEO ka full-stack marketing takeover." },
];

// Expanded Playbooks from the newly uploaded data
const TOP_PLAYBOOKS = [
  { id: "app-review", title: "App Review Hacker", category: "Affiliate Income", price: "₹49", image: "/images/playbooks/thumb (1).jpg", desc: "Reels par app reviews banayein aur ₹30k-₹50k/month affiliate commission kamayein." },
  { id: "meme-agency", title: "Meme Marketing Agency", category: "Social Growth", price: "₹49", image: "/images/playbooks/thumb (2).jpg", desc: "Memes se brand banayein. Cult audience banakar promotions ke liye ₹10k-50k charge karein." },
  { id: "cafe-loyalties", title: "Cafe SaaS Setup", category: "Local Business", price: "₹49", image: "/images/playbooks/thumb (3).jpg", desc: "Local cafes ke liye WhatsApp loyalty program banayein aur recurring retainers close karein." },
  { id: "cold-dm", title: "Cold DM Mastery", category: "Outbound Sales", price: "₹49", image: "/images/playbooks/thumb (4).jpg", desc: "Value-first DMs se foreign clients close karein. High-ticket editing aur design deals." },
  { id: "maps-dominator", title: "Maps Dominator", category: "Local SEO", price: "₹49", image: "/images/playbooks/thumb (5).jpg", desc: "Local shops ko Google Maps pe #1 rank karwayein aur ₹15k-₹25k per client charge karein." },
  { id: "ghostwriter", title: "Ghostwriter For Founders", category: "Personal Branding", price: "₹49", image: "/images/playbooks/thumb (6).jpg", desc: "Startup founders ke liye content likhein. Unka time bachayein aur high-ticket retainers lein." },
  { id: "event-promo", title: "Event Promo Agent", category: "Nightlife & Events", price: "₹49", image: "/images/playbooks/thumb (7).jpg", desc: "Clubs aur events ke liye guaranteed footfall laayein. Entry fees aur VIP tables pe commission." },
  { id: "discord-launch", title: "Discord Launch Marketer", category: "Community Building", price: "₹49", image: "/images/playbooks/thumb (8).jpg", desc: "High-ticket Discord communities build karein aur setup plus management fees secure karein." },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-[#020202] text-zinc-400 font-sans overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200 relative">
      
      {/* ─── GLOBAL ATMOSPHERE ─── */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute top-0 left-0 w-full h-[800px] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.1)_0%,transparent_70%)]" />
      </div>

      {/* ─── STICKY CALL INTENT ─── */}
      <a 
        href="tel:+919638812047" 
        className={cn(
          "fixed bottom-6 right-6 z-[100] bg-cyan-500 text-black p-4 rounded-full shadow-[0_0_30px_rgba(34,211,238,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group border border-cyan-400",
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}
        title="Call for Setup Help"
      >
        <Phone size={24} className="group-hover:animate-bounce" />
        <span className="absolute right-full mr-4 bg-black/90 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Call The Dev
        </span>
      </a>

      {/* ─── TOP NAVBAR ─── */}
      <header className="sticky top-0 z-50 px-6 py-4 flex justify-between items-center bg-black/70 backdrop-blur-2xl border-b border-white/10 shadow-sm transition-all">
        <div className="flex items-center gap-4 text-white font-black tracking-[-1px] text-xl group cursor-pointer">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
            <LayoutGrid size={16} className="text-cyan-500" /> 
          </div>
          <span className="hidden sm:inline-block">LOYALTIES NETWORK</span>
        </div>

        <div className="flex items-center gap-6 text-[10px] font-black text-zinc-400 tracking-widest uppercase">
          <a href="#designs" className="hover:text-cyan-400 transition-all hidden md:block">Architectures</a>
          <a href="#playbooks" className="hover:text-purple-400 transition-all hidden md:block">Vault</a>
          <div className="h-4 w-px bg-white/10 hidden md:block" />
          <Link href="/auth/login" className="hover:text-white transition-all hidden sm:block">Login</Link>
          <Link href="/auth/login" className="bg-white text-black px-6 py-2.5 rounded-full hover:bg-cyan-400 hover:scale-105 transition-all font-black shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
            ENTER EMPIRE
          </Link>
        </div>
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="relative pt-24 sm:pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center min-h-[90vh]">
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black_20%,transparent_80%)]" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 fill-mode-both">
          <div className="inline-flex items-center gap-3 px-5 py-2 border border-cyan-500/30 bg-cyan-500/10 rounded-full shadow-[0_0_30px_-5px] shadow-cyan-500/30">
            <Flame size={14} className="text-amber-400" />
            <span className="text-[10px] font-black text-cyan-300 uppercase tracking-[0.2em]">STOP DREAMING. START EXECUTING.</span>
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          
          <div className="space-y-2 sm:space-y-4 relative">
            <div className="absolute -top-10 -left-20 w-32 h-32 bg-cyan-500/20 blur-[80px] rounded-full" />
            <div className="absolute -bottom-10 -right-20 w-32 h-32 bg-emerald-500/20 blur-[80px] rounded-full" />
            
            <h1 className="text-6xl sm:text-8xl lg:text-[8rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500 tracking-tighter uppercase leading-[0.85] drop-shadow-2xl">
              APNA BUSINESS <br className="hidden sm:block"/> ONLINE LAO.
            </h1>
            <h2 className="text-4xl sm:text-6xl lg:text-[5rem] font-black text-cyan-400 tracking-tight uppercase leading-none mt-4 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              PEHLA <span className="text-white border-b-4 border-cyan-500 pb-1">₹10K</span> KAMAO.
            </h2>
          </div>
          
          <p className="text-base md:text-xl text-zinc-300 font-medium max-w-3xl mx-auto leading-relaxed pt-6">
            Duniya aage badh rahi hai, aur aap abhi bhi soch rahe ho? Local shop ho ya freelance hustle, apna digital empire banao. Premium websites, proven playbooks, aur direct developer support. Sab kuch <strong className="text-white border-b border-white/30">sirf ₹2,999 se shuru.</strong>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 w-full sm:w-auto px-4">
            <Link href="/auth/login" className="w-full sm:w-auto h-16 px-12 bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm uppercase tracking-widest rounded-full transition-all shadow-[0_0_40px_rgba(34,211,238,0.4)] hover:shadow-[0_0_60px_rgba(34,211,238,0.6)] hover:scale-105 flex items-center justify-center gap-3 group relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
              <span className="relative z-10 flex items-center gap-2">BUILD YOUR EMPIRE <Sword size={18} className="group-hover:rotate-12 transition-transform"/></span>
            </Link>
            
            <a 
              href="https://instagram.com/loyalties.space" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-16 px-10 bg-white/5 border border-white/10 hover:border-pink-500/50 hover:bg-pink-500/10 text-white font-black text-sm uppercase tracking-widest rounded-full transition-all flex items-center justify-center gap-3 backdrop-blur-md group hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]"
            >
              SAY HI TO OUR DEV <Instagram size={18} className="group-hover:text-pink-400 transition-colors" />
            </a>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-12 text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-black">
            <span className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full border border-white/5 shadow-inner"><LockIcon size={14} className="text-emerald-500" /> Secure UPI</span>
            <span className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full border border-white/5 shadow-inner"><Cpu size={14} className="text-cyan-500" /> Direct Dev Connect</span>
            <span className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full border border-white/5 shadow-inner"><Zap size={14} className="text-purple-500" /> Live in 24hrs</span>
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF MARQUEE ─── */}
      <div className="border-y border-white/5 bg-[#0A0B0E] py-4 overflow-hidden flex whitespace-nowrap relative z-20 shadow-2xl">
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0A0B0E] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0A0B0E] to-transparent z-10" />
        
        <div className="animate-marquee flex items-center gap-10 text-[10px] font-mono font-black uppercase tracking-widest text-zinc-500">
          <span className="flex items-center gap-2 text-emerald-400"><CheckCircle2 size={14}/> Aman hit ₹12k selling thrift clothes</span>
          <span className="flex items-center gap-2"><Globe size={14} className="text-cyan-500"/> 14,202 Active Empires</span>
          <span className="flex items-center gap-2 text-purple-400"><Activity size={14}/> Priya locked 3 new clients today</span>
          <span className="flex items-center gap-2"><TrendingUp size={14} className="text-amber-500"/> Stop watching. Start building.</span>
          <span className="flex items-center gap-2 text-emerald-400"><CheckCircle2 size={14}/> Rahul scaled his SaaS to 10k MRR</span>
          <span className="flex items-center gap-2"><Globe size={14} className="text-cyan-500"/> 14,202 Active Empires</span>
        </div>
      </div>

      {/* ─── THE ESCAPE PLAN ─── */}
      <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6 relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white flex items-center gap-4">
              <TargetIcon className="text-cyan-500" size={40} /> THE ESCAPE PLAN
            </h2>
            <p className="text-zinc-400 mt-4 font-medium text-lg max-w-xl">Zero tech skills needed. Aapka rasta clear hai. Niche select karo, deploy karo, aur apna digital wealth banao.</p>
          </div>
          <div className="flex text-[10px] font-black font-mono bg-cyan-500/10 text-cyan-400 px-5 h-10 rounded-full items-center border border-cyan-500/20 w-fit tracking-widest uppercase">
            3 SIMPLE STEPS
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <div className="bg-[#0A0B0E] border border-white/5 p-8 md:p-10 rounded-[2.5rem] hover:border-cyan-500/40 transition-all duration-500 shadow-lg hover:shadow-[0_0_40px_rgba(34,211,238,0.15)] relative overflow-hidden group">
            <div className="text-[10px] font-black font-mono text-cyan-500 uppercase tracking-widest mb-6 bg-cyan-500/10 w-fit px-3 py-1 rounded-md">Step 01</div>
            <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tight leading-none">Pick Your <br/>Weapon</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-medium">Niche select karo aur premium architecture choose karo. Har website conversion ke liye pre-built hai.</p>
            <LayoutTemplate className="absolute -bottom-6 -right-6 text-white/5 group-hover:text-cyan-500/10 transition-colors duration-500 transform group-hover:scale-110 group-hover:-rotate-12" size={160} />
          </div>

          <div className="bg-[#0A0B0E] border border-white/5 p-8 md:p-10 rounded-[2.5rem] hover:border-emerald-500/40 transition-all duration-500 shadow-lg hover:shadow-[0_0_40px_rgba(16,185,129,0.15)] relative overflow-hidden group">
            <div className="text-[10px] font-black font-mono text-emerald-500 uppercase tracking-widest mb-6 bg-emerald-500/10 w-fit px-3 py-1 rounded-md">Step 02</div>
            <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tight leading-none">Secure The <br/>Node</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-medium">GPay ya PhonePe se secure checkout. Packages ₹2,999 se shuru. Koi hidden fees nahi, 100% transparent.</p>
            <ShieldCheck className="absolute -bottom-6 -right-6 text-white/5 group-hover:text-emerald-500/10 transition-colors duration-500 transform group-hover:scale-110 group-hover:-rotate-12" size={160} />
          </div>

          <div className="bg-[#0A0B0E] border border-white/5 p-8 md:p-10 rounded-[2.5rem] hover:border-purple-500/40 transition-all duration-500 shadow-lg hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] relative overflow-hidden group">
            <div className="text-[10px] font-black font-mono text-purple-400 uppercase tracking-widest mb-6 bg-purple-500/10 w-fit px-3 py-1 rounded-md">Step 03</div>
            <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tight leading-none">Command & <br/>Conquer</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-medium">Dashboard mein developer se direct chat karo. Apni brand details do, aur hum aapka empire live kar denge.</p>
            <MessagesSquare className="absolute -bottom-6 -right-6 text-white/5 group-hover:text-purple-500/10 transition-colors duration-500 transform group-hover:scale-110 group-hover:-rotate-12" size={160} />
          </div>
        </div>
      </section>

      {/* ─── TRENDING WEBSITES (ARCHITECTURES) - FULL IMMERSIVE CARDS ─── */}
      <section id="designs" className="py-24 md:py-32 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-900/30 border border-cyan-500/30 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4">
              <Database size={14}/> Core Frameworks
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">Architectures</h2>
            <p className="text-zinc-400 mt-4 font-medium text-lg max-w-xl">Bespoke Next.js frameworks ready for instant deployment. Apna battleground choose karein.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SHOWCASE_ARCHITECTURES.map((niche, index) => {
            const rarity = index % 3 === 0 ? "LEGENDARY" : index % 2 === 0 ? "EPIC" : "RARE";
            const rarityColor = rarity === "LEGENDARY" ? "text-amber-400 bg-amber-400/20 border-amber-400/30" : rarity === "EPIC" ? "text-purple-400 bg-purple-400/20 border-purple-400/30" : "text-cyan-400 bg-cyan-400/20 border-cyan-400/30";

            return (
              <div key={niche.id} className="group relative rounded-[2.5rem] border border-white/10 hover:border-cyan-500/50 transition-all duration-700 overflow-hidden shadow-lg hover:shadow-[0_0_40px_rgba(34,211,238,0.2)] flex flex-col min-h-[400px] sm:min-h-[450px]">
                <img src={niche.image} alt={niche.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-110 transition-all duration-1000 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent z-10 pointer-events-none" />
                
                <div className={cn("absolute top-5 right-5 text-[9px] font-black uppercase px-3 py-1.5 rounded-full backdrop-blur-md border shadow-lg z-20", rarityColor)}>
                  {rarity}
                </div>
                
                <div className="relative z-20 mt-auto p-6 md:p-8">
                  <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold mb-2">{niche.category}</p>
                  <h3 className="text-white font-black uppercase tracking-tight text-3xl mb-6 leading-tight drop-shadow-lg">{niche.title}</h3>
                  
                  <div className="flex items-center justify-between border-t border-white/20 pt-5 group-hover:border-cyan-500/50 transition-colors">
                     <p className="text-2xl font-black text-white drop-shadow-md">₹{niche.price}</p>
                     <Link href={`/niche/${niche.id}/demo`} className="bg-cyan-500 text-black font-black text-[10px] uppercase tracking-widest px-6 py-3 rounded-full hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                       INSPECT <ArrowRight size={14}/>
                     </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/auth/login" className="inline-flex h-14 px-10 items-center justify-center gap-3 bg-white/5 border border-white/10 hover:bg-white hover:text-black rounded-full text-xs font-black text-white uppercase tracking-widest transition-all shadow-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            VIEW ALL ARCHITECTURES <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ─── CREATOR SPOTLIGHT (ELITE NODE ROUTING TO NAINA) ─── */}
      <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-pink-900/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="text-center mb-16 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-pink-900/30 border border-pink-500/30 rounded-md text-[10px] font-mono text-pink-400 uppercase tracking-widest mb-4">
            <Crown size={14}/> Elite Syndicate Node
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">See It In Action</h2>
        </div>

        <div className="bg-black/60 backdrop-blur-xl border border-pink-500/30 rounded-[3rem] p-8 md:p-12 shadow-[0_0_50px_rgba(236,72,153,0.15)] relative overflow-hidden group">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-[2rem] overflow-hidden border-2 border-pink-500/30 shadow-[0_0_30px_rgba(236,72,153,0.2)] bg-neutral-950">
                  <video src="/videos/Master5.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 mix-blend-screen" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                      <div className="flex items-center gap-2 mb-2 drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">
                          <Verified className="text-pink-500" size={20} />
                          <span className="text-white font-black italic tracking-widest uppercase text-xl">@nonaberrry</span>
                      </div>
                      <span className="bg-pink-950/80 text-pink-400 border border-pink-500/50 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase shadow-[0_0_10px_rgba(236,72,153,0.3)]">Sector Warlord</span>
                  </div>
              </div>

              <div className="space-y-8">
                  <div>
                      <h3 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-4 tracking-tighter drop-shadow-md">Naina's Network Empire</h3>
                      <p className="text-sm font-medium text-neutral-400 leading-relaxed">
                          See how one of our top ambassadors utilizes the Loyalties Network architecture to bypass algorithm restrictions, own her audience, and secure exclusive syndicate access.
                      </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div className="bg-black/50 border border-white/10 p-5 rounded-2xl hover:border-pink-500/30 transition-colors">
                          <div className="text-pink-500 mb-2"><Users size={20} /></div>
                          <div className="text-2xl font-black text-white italic drop-shadow-md">850K</div>
                          <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Community</div>
                      </div>
                      <div className="bg-black/50 border border-white/10 p-5 rounded-2xl hover:border-pink-500/30 transition-colors">
                          <div className="text-pink-500 mb-2"><Zap size={20} /></div>
                          <div className="text-2xl font-black text-white italic drop-shadow-md">99.9%</div>
                          <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Node Uptime</div>
                      </div>
                  </div>

                  <Link href="/naina" className="inline-flex h-16 px-10 items-center justify-center bg-pink-600 hover:bg-pink-500 text-white font-black italic uppercase tracking-[0.2em] rounded-full transition-all shadow-[0_0_30px_rgba(236,72,153,0.4)] w-full sm:w-auto relative overflow-hidden group/btn">
                      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
                      <span className="relative z-10 flex items-center gap-3 drop-shadow-md">
                          Infiltrate Naina's Node <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                  </Link>
              </div>
          </div>
        </div>
      </section>

      {/* ─── GROWTH PROTOCOLS (MARKETING) - IMMERSIVE CARDS ─── */}
      <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="mb-16 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-900/30 border border-emerald-500/30 rounded-md text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4">
            <TrendingUp size={14}/> Retainer Models
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">Growth Protocols</h2>
          <p className="text-zinc-400 mt-4 font-medium text-lg max-w-2xl">Hum marketing sambhalenge, aap sirf sales sambhalo. Full-stack digital execution.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 relative z-10">
          {SHOWCASE_MARKETING.map((pkg) => (
            <div key={pkg.id} className="group relative rounded-[2.5rem] border border-white/10 hover:border-emerald-500/50 transition-all duration-700 overflow-hidden shadow-lg hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] flex flex-col min-h-[400px]">
              <img src={pkg.image} alt={pkg.title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-1000 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent z-10 pointer-events-none" />
              
              <div className="absolute top-5 right-5 text-[9px] font-black uppercase px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md shadow-lg z-20">
                LIVE PROTOCOL
              </div>
              
              <div className="relative z-20 mt-auto p-6 md:p-8">
                <h3 className="text-white font-black uppercase tracking-tight text-3xl mb-3 leading-tight drop-shadow-lg">{pkg.title}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed font-medium mb-6 max-w-md">{pkg.desc}</p>
                
                <div className="flex items-center justify-between border-t border-white/20 pt-5 group-hover:border-emerald-500/50 transition-colors">
                   <p className="text-2xl font-black text-emerald-400 drop-shadow-md">{pkg.price} <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">/ Month</span></p>
                   <Link href={`/niche/${pkg.id}/demo`} className="bg-emerald-500 text-black font-black text-[10px] uppercase tracking-widest px-6 py-3 rounded-full hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                     LIVE PREVIEW <ArrowRight size={14}/>
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── STRATEGY PLAYBOOKS (VAULT) - IMMERSIVE CARDS ─── */}
      <section id="playbooks" className="py-24 md:py-32 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="mb-16 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-900/30 border border-purple-500/30 rounded-md text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-6">
            <BookOpen size={14} /> The Knowledge Vault
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">Strategy Playbooks</h2>
          <p className="text-zinc-400 mt-6 font-medium text-lg max-w-2xl mx-auto">Knowledge is power. Exact viral scripts, hooks, aur growth hacks to conquer the digital space and build your wealth.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
          {TOP_PLAYBOOKS.map((pb) => (
             <div key={pb.id} className="group relative rounded-[2.5rem] border border-white/10 hover:border-purple-500/50 transition-all duration-700 overflow-hidden shadow-lg hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] flex flex-col min-h-[350px]">
               <img src={pb.image} alt={pb.title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-1000 ease-out" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-10 pointer-events-none" />
               
               <div className="relative z-20 mt-auto p-6">
                 <p className="text-[9px] font-black font-mono text-purple-400 uppercase tracking-widest mb-2">{pb.category}</p>
                 <h3 className="text-xl font-black text-white mb-2 uppercase leading-tight tracking-tight drop-shadow-lg">{pb.title}</h3>
                 <p className="text-xs text-zinc-400 line-clamp-3 mb-5 leading-relaxed font-medium">{pb.desc}</p>

                 <div className="flex items-center justify-between border-t border-white/20 pt-4 group-hover:border-purple-500/50 transition-colors">
                    <span className="font-black text-2xl text-white">{pb.price}</span>
                    <Link href="/auth/login" className="bg-purple-600 text-white font-black text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-white hover:text-black transition-all border border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                      UNLOCK
                    </Link>
                 </div>
               </div>
             </div>
          ))}
        </div>
      </section>

      {/* ─── MASSIVE BOTTOM CTA ─── */}
      <section className="py-32 px-6 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-cyan-950/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-cyan-500/20 blur-[150px] rounded-full pointer-events-none mix-blend-screen" />
        
        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-10">
          <div className="w-24 h-24 bg-black/80 backdrop-blur-xl border border-cyan-500/40 flex items-center justify-center mx-auto rounded-3xl shadow-[0_0_40px_rgba(34,211,238,0.4)]">
              <Flame size={40} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-pulse" />
          </div>
          
          <div>
            <h2 className="text-6xl sm:text-8xl md:text-[9rem] font-black italic uppercase text-white tracking-tighter leading-[0.85] mb-6 drop-shadow-2xl">
              YOUR EMPIRE <br/><span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-cyan-700">AWAITS.</span>
            </h2>
            <p className="text-cyan-100/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-mono uppercase tracking-[0.2em] border-y border-cyan-500/20 py-5">
              Stop watching others win. Take action today. Registrations are closing soon.
            </p>
          </div>

          <div className="flex justify-center pt-8">
            <Link href="/auth/login" className="relative group h-20 px-16 bg-cyan-500 text-black font-black text-lg uppercase tracking-[0.2em] rounded-full transition-all shadow-[0_0_50px_rgba(34,211,238,0.5)] hover:shadow-[0_0_80px_rgba(34,211,238,0.7)] hover:scale-105 flex items-center justify-center gap-4 overflow-hidden">
               <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
               <span className="relative z-10 flex items-center gap-3">ENTER THE GRID <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-12 border-t border-white/5 text-center bg-black relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Globe size={24} className="text-cyan-500" />
          <span className="font-black tracking-[-1px] text-xl uppercase text-white">LOYALTIES NETWORK</span>
        </div>
        <p className="text-[10px] font-black font-mono text-zinc-600 uppercase tracking-[0.4em]">
          EMPOWERING THE NEXT GENERATION OF BUILDERS. © {new Date().getFullYear()}
        </p>
      </footer>

      {/* FOOTER TICKER */}
      <div className="w-full bg-black/90 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-40 relative">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-sm font-black italic text-cyan-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                        LOYALTIES NETWORK DOMINATES THE GRID
                    </span>
                    <Flame size={16} className="text-blue-500" />
                    <span className="text-sm font-mono text-white/60 uppercase">
                        JOIN THE REVOLUTION
                    </span>
                    <Skull size={16} className="text-cyan-700" />
                    <span className="text-sm font-black italic text-white uppercase tracking-widest">
                        DEPLOYMENT READY
                    </span>
                    <Flame size={16} className="text-cyan-400" />
                </div>
            ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
      `}} />
    </main>
  );
}