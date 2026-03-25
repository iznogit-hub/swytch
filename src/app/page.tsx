"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Terminal, ShieldCheck, CheckCircle2,
  Layout, Zap, Sparkles, Skull, Volume2, VolumeX,
  PlayCircle, Radar, Fingerprint, Globe, Database,
  Lock, Crosshair, Network,
  AlertTriangle,
  ChevronRight,
  Flame,
  Radio,
  Verified,
  Crown,
  Users,
  ArrowRight,
  ShoppingCart,
  Eye,
  Send,
  MessageSquareDashed,
  Gift,
  Megaphone,
  TrendingUp,
  BarChart3,
  Smartphone
} from "lucide-react";

import { cn } from "@/lib/utils";
import { HeroTicker, ClientLoginButton } from "@/components/landing-client";
import { HackerText } from "@/components/ui/hacker-text";
import { TransitionLink } from "@/components/ui/transition-link";

// Niche Data integrated directly for the Storefront
import { NICHE_DATA } from "@/lib/niche-data"; 

// Register GSAP Plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Helper to calculate the flat 50% discount on ALL items
const getDiscountedPrice = (price: number) => {
  return price * 0.5;
};

// ────────────────────────────────────────────────
// LIVE AVATAR VIDEO STATES
// ────────────────────────────────────────────────
const AVATAR_STATES = {
  IDLE: "/videos/avatar_idle.mp4",           
  LISTENING: "/videos/avatar_listening.mp4", 
  THINKING: "/videos/avatar_thinking.mp4",   
  TALKING: "/videos/avatar_talking.mp4",     
};

// ────────────────────────────────────────────────
// MAIN LANDING COMPONENT
// ────────────────────────────────────────────────
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isMounted, setIsMounted] = useState(false);
  const [glitch, setGlitch] = useState(false);

  const [avatarVideo, setAvatarVideo] = useState(AVATAR_STATES.IDLE);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: "Namaste! Main ek Business Growth Expert hoon. Aapke business ko online grow karne mein kaise madad karun?" }
  ]);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);

    // Kept the glitch logic but it won't trigger aggressively visually in this clean theme
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);

    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      
      gsap.fromTo(".hero-title span", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", delay: 0.1 }
      );

      gsap.utils.toArray(".chapter-reveal").forEach((elem: any) => {
        gsap.fromTo(elem, 
          { y: 40, autoAlpha: 0 }, 
          { 
            y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: {
              trigger: elem,
              start: "top 85%",
            }
          }
        );
      });

    }, containerRef);

    return () => {
        ctx.revert();
        clearInterval(glitchInterval);
    };
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: chatInput }]);
    setChatInput("");
    setAvatarVideo(AVATAR_STATES.THINKING);

    setTimeout(() => {
      setAvatarVideo(AVATAR_STATES.TALKING);
      setMessages(prev => [...prev, { role: 'ai', text: "Hamare marketing packages aapke business ko grow karenge, aur premium website humari taraf se 100% free rahegi!" }]);
      
      setTimeout(() => {
        setAvatarVideo(AVATAR_STATES.IDLE);
      }, 4000);

    }, 1500); 
  };

  if (!isMounted) return null;

  return (
    <main ref={containerRef} className={cn(
        "bg-slate-50 text-slate-900 selection:bg-orange-200 selection:text-orange-900 relative w-full overflow-x-hidden font-sans",
        glitch && "opacity-95" // Softened glitch effect for a professional site
    )}>
      
      {/* ─── CHAPTER 0: HERO (INFORMATIVE & CLEAN) ─── */}
      <section className="relative w-full pt-32 pb-20 lg:pt-40 lg:pb-32 px-4 md:px-8 xl:px-0 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* LEFT COLUMN: CLEAR VALUE PROP */}
        <div className="relative z-10 w-full lg:w-3/5 flex flex-col items-start">
          <div className="flex items-center justify-start gap-2 px-4 py-1.5 bg-orange-100 border border-orange-200 text-orange-700 rounded-full mb-6 shadow-sm">
            <Gift size={14} className="animate-pulse" />
            <span className="font-semibold text-xs tracking-wide uppercase">Limited Time Business Offer</span>
          </div>

          <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-slate-900 mb-6 tracking-tight">
            <span className="block">Marketing Package Lijiye.</span>
            <span className="block text-indigo-700 mt-2">Premium Website <span className="text-orange-600">FREE</span> Paiye.</span>
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl font-medium">
            Apne local business ya brand ko online grow karein. Hamare experts aapki marketing sambhalenge, aur hum aapko ek high-converting, custom website bilkul muft (FREE) banakar denge. Sirf website chahiye? <strong className="text-slate-900">Get it at flat 50% OFF.</strong>
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
            <ClientLoginButton label="PACKAGES DEKHO" className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold tracking-wide shadow-lg shadow-orange-600/20 transition-all rounded-xl w-full sm:w-auto" />
            <Link href="#store" className="h-14 px-8 flex items-center justify-center bg-white border border-slate-300 hover:border-indigo-600 text-slate-700 hover:text-indigo-700 text-sm font-bold tracking-wide rounded-xl transition-all w-full sm:w-auto shadow-sm">
              TEMPLATES DEKHO <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-6 mt-10 pt-6 border-t border-slate-200 w-full max-w-xl">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <CheckCircle2 size={16} className="text-emerald-500" /> UPI Accepted
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <CheckCircle2 size={16} className="text-emerald-500" /> No Hidden Fees
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <CheckCircle2 size={16} className="text-emerald-500" /> 100% Ownership
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CONSULTATION WIDGET */}
        <div className="relative z-10 w-full lg:w-2/5 max-w-md bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 mx-auto lg:mx-0 flex flex-col h-[500px]">
          {/* Header */}
          <div className="bg-indigo-600 p-5 flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden bg-indigo-900 shrink-0">
               <video 
                 key={avatarVideo} 
                 src={avatarVideo} 
                 autoPlay 
                 loop 
                 muted 
                 playsInline 
                 className="w-full h-full object-cover scale-110 mix-blend-screen opacity-90" 
               />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Business Advisor</h3>
              <div className="text-xs font-medium text-indigo-200 flex items-center gap-1.5 mt-0.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Online & Ready to Help
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div ref={chatScrollRef} className="flex-1 bg-slate-50 overflow-y-auto p-5 space-y-4 scroll-smooth">
            {messages.map((msg, i) => (
              <div key={i} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={cn(
                  "max-w-[85%] p-3.5 text-sm leading-relaxed rounded-2xl shadow-sm",
                  msg.role === 'user' 
                    ? "bg-indigo-600 text-white rounded-br-none" 
                    : "bg-white border border-slate-200 text-slate-700 rounded-bl-none"
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
            {/* Thinking Indicator */}
            {avatarVideo === AVATAR_STATES.THINKING && (
               <div className="flex w-full justify-start">
                  <div className="max-w-[80%] p-4 bg-white border border-slate-200 rounded-2xl rounded-bl-none flex items-center gap-1.5 shadow-sm">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150" />
                  </div>
               </div>
            )}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleChatSubmit} className="p-4 bg-white border-t border-slate-200 shrink-0 relative">
            <input 
              type="text" 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onFocus={() => { if(avatarVideo === AVATAR_STATES.IDLE) setAvatarVideo(AVATAR_STATES.LISTENING) }}
              onBlur={() => { if(avatarVideo === AVATAR_STATES.LISTENING) setAvatarVideo(AVATAR_STATES.IDLE) }}
              placeholder="Type your message here..."
              className="w-full h-12 bg-slate-100 border border-slate-200 text-slate-800 text-sm px-4 pr-12 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors placeholder:text-slate-400"
            />
            <button 
              type="submit" 
              disabled={!chatInput.trim() || avatarVideo === AVATAR_STATES.THINKING}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-indigo-600 hover:text-indigo-800 disabled:opacity-40 transition-colors bg-white p-1 rounded-md"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* ─── CHAPTER 1: THE OFFER EXPLAINED (INFORMATIVE GRID) ─── */}
      <section id="intel" className="relative py-24 bg-white border-y border-slate-200 px-4 md:px-8">
        <div className="max-w-7xl mx-auto chapter-reveal">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">Marketing + Website = <span className="text-indigo-600">Growth</span></h2>
            <p className="text-lg text-slate-600">Aaj ke time par sirf website hona kaafi nahi hai. Aapko traffic aur customers chahiye. Isliye humne ye special offer banaya hai.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <Megaphone size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">1. Select Marketing Plan</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">Choose from our expert marketing packages: Social Media Management, Google Ads, SEO, or Influencer Marketing. Hum aapki brand presence build karenge.</p>
              <ul className="space-y-2 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Targeted Audience Reach</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> ROI Focused Campaigns</li>
              </ul>
            </div>

            {/* Box 2 */}
            <div className="bg-orange-50 rounded-2xl p-8 border border-orange-200 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase">Core Offer</div>
              <div className="w-12 h-12 bg-orange-200 text-orange-700 rounded-xl flex items-center justify-center mb-6">
                <Layout size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">2. Get Website 100% FREE</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">Jaise hi aap marketing package lete hain, hum aapke niche ki premium website (Worth ₹19,999) bilkul muft banate hain.</p>
              <ul className="space-y-2 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Custom Domain Setup</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Secure Hosting Included</li>
              </ul>
            </div>

            {/* Box 3 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-slate-200 text-slate-700 rounded-xl flex items-center justify-center mb-6">
                <ShoppingCart size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">3. Or Buy Standalone (50% Off)</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">Agar aapki marketing pehle se sorted hai, toh koi problem nahi. Aap hamari premium websites direct 50% discount par khareed sakte hain.</p>
              <ul className="space-y-2 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Flat 50% Discount Applied</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Ready in 24 Hours</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* ─── CHAPTER 2: STOREFRONT (CLEAR PRICING CARDS) ─── */}
      <section id="store" className="relative w-full bg-slate-50 py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto chapter-reveal">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-slate-200 pb-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Website <span className="text-indigo-600">Templates</span></h2>
              <p className="text-slate-600 text-lg">Choose a template for your business. FREE with marketing, or 50% OFF standalone.</p>
            </div>
            <div className="bg-white border border-slate-200 px-5 py-3 rounded-lg flex items-center gap-3 shadow-sm">
              <ShieldCheck className="text-emerald-500" size={20} />
              <span className="text-sm font-bold text-slate-700">100% Secure Checkout</span>
            </div>
          </div>

          {/* Clean E-commerce Style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
            {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any], i) => {
              const Icon = niche.icon;
              const originalPrice = niche.basePrice;
              const currentPrice = getDiscountedPrice(originalPrice);

              return (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden hover:shadow-xl hover:border-indigo-300 transition-all duration-300 chapter-reveal">
                  
                  {/* Image Header */}
                  <div className="relative w-full h-64 bg-slate-100 border-b border-slate-100">
                    <img 
                      src={niche.imageSrc} 
                      alt={niche.label}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Dark gradient for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                    
                    {/* Free Badge */}
                    <div className="absolute top-4 right-4 bg-orange-500 text-white text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-wide shadow-md flex items-center gap-1.5">
                      <Gift size={14} /> FREE W/ MARKETING
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                       <div className="flex items-center gap-2">
                         <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white border border-white/30">
                           <Icon size={20} />
                         </div>
                         <span className="text-white font-bold text-xl">{niche.label}</span>
                       </div>
                    </div>
                  </div>

                  {/* Details Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-sm text-slate-600 leading-relaxed mb-6 h-10 line-clamp-2">{niche.description}</p>
                    
                    {/* Feature List (Informative addition) */}
                    <ul className="space-y-2 mb-8 text-sm text-slate-700 border-t border-b border-slate-100 py-4">
                       <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Mobile Responsive Design</li>
                       <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> UPI Payment Integration</li>
                       <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Lead Generation Forms</li>
                    </ul>

                    {/* Pricing Breakdown */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 flex justify-between items-center">
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase mb-1">Standalone Price</div>
                        <div className="text-sm text-slate-400 line-through">₹{originalPrice.toLocaleString()}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-emerald-600 uppercase mb-1">50% Discount Applied</div>
                        <div className="text-3xl font-extrabold text-slate-900">₹{currentPrice.toLocaleString()}</div>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="grid grid-cols-2 gap-3 mt-auto">
                      <Link 
                        href={`/niche/${nicheId}/demo`}
                        className="flex items-center justify-center gap-2 h-12 bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400 rounded-lg text-xs font-bold uppercase transition-all"
                      >
                        <Eye size={16} /> View Demo
                      </Link>
                      <ClientLoginButton 
                        label="SELECT PLAN" 
                        variant="outline" 
                        className="h-12 text-xs bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg font-bold uppercase transition-all border-none" 
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 3: CREATOR SUCCESS STORY ─── */}
      <section className="relative py-24 bg-white border-y border-slate-200 px-4 md:px-8">
        <div className="max-w-7xl mx-auto chapter-reveal">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Visual Side */}
              <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-xl bg-slate-100 border border-slate-200">
                  <video src="/videos/naina.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                      <div className="flex items-center gap-2 mb-1">
                          <Verified className="text-blue-400 fill-white" size={20} />
                          <span className="text-white font-bold text-lg">Naina Sharma</span>
                      </div>
                      <span className="text-slate-200 text-sm">Fitness Influencer & Business Owner</span>
                  </div>
              </div>

              {/* Content Side */}
              <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">
                    <TrendingUp size={14}/> Success Story
                  </div>
                  <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">"Marketing se leads aayi, aur free website ne unhe customers banaya."</h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                      Naina joined our network looking for social media management. She selected our marketing package and got a premium fitness template absolutely free. Today, she controls her audience without relying solely on Instagram algorithms.
                  </p>

                  <div className="grid grid-cols-2 gap-4 py-6">
                      <div className="border border-slate-200 p-4 rounded-xl bg-slate-50">
                          <div className="text-indigo-600 mb-2"><BarChart3 size={24} /></div>
                          <div className="text-2xl font-black text-slate-900">300%</div>
                          <div className="text-xs font-medium text-slate-500 uppercase mt-1">Growth in Leads</div>
                      </div>
                      <div className="border border-slate-200 p-4 rounded-xl bg-slate-50">
                          <div className="text-orange-500 mb-2"><Smartphone size={24} /></div>
                          <div className="text-2xl font-black text-slate-900">₹0</div>
                          <div className="text-xs font-medium text-slate-500 uppercase mt-1">Spent on Website</div>
                      </div>
                  </div>

                  <a href="https://www.famous-web.store" target="_blank" rel="noopener noreferrer" className="inline-flex h-14 px-8 items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all w-full sm:w-auto text-sm">
                      Unki Website Dekhein <ArrowRight size={16} className="ml-2" />
                  </a>
              </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 4: HOW IT WORKS (CLEAN TIMELINE) ─── */}
      <section className="relative py-24 bg-slate-50 px-4 md:px-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto chapter-reveal">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Simple Process, Fast Delivery</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">Bas kuch simple steps mein apne business ko online live karein.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-[2px] bg-indigo-100 z-0" />
            
            {[
              { step: "01", title: "Select Package", desc: "Apne business ke liye Marketing Package chuno (Jisme Website FREE hai) ya sirf 50% off pe Website select karo." },
              { step: "02", title: "Quick Payment", desc: "UPI ya secure payment gateway se payment karo aur order confirm karo." },
              { step: "03", title: "Upload Details", desc: "Dashboard mein login karke apne business ki details, photos aur logo upload karo." },
              { step: "04", title: "Go Live", desc: "Hum aapki website launch karenge aur aapki marketing start kar denge!" },
            ].map((s, i) => (
              <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl relative z-10 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-indigo-50 border-2 border-indigo-100 rounded-full flex items-center justify-center text-xl font-black text-indigo-600 mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="pt-24 pb-12 bg-white relative px-4 md:px-8 text-center border-t border-slate-200">
        <div className="max-w-4xl mx-auto space-y-10 chapter-reveal">
          <div className="w-20 h-20 bg-indigo-50 flex items-center justify-center mx-auto rounded-2xl text-indigo-600">
              <Megaphone size={32} />
          </div>
          
          <div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
              Aapka Business, <span className="text-indigo-600">Hamari Zimmedari</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-xl mx-auto mb-8">
              Aaj hi apna marketing package select karein aur ek premium website free mein claim karein.
            </p>
          </div>

          <ClientLoginButton label="VIEW MARKETING PACKAGES" className="h-16 px-10 text-sm bg-orange-600 hover:bg-orange-700 text-white font-bold tracking-wide rounded-xl transition-all shadow-lg w-full sm:w-auto" />
          
          <div className="pt-16 mt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>© 2026 Loyalties Network. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}