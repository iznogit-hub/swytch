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
  MessageSquareDashed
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

// Helper to calculate the 20% discount on ₹19,999 items
const getDiscountedPrice = (price: number) => {
  if (price === 19999) return 15999; 
  return price;
};

// ────────────────────────────────────────────────
// ENHANCED CINEMATIC VIDEO COMPONENT
// ────────────────────────────────────────────────
function CinematicVideo({ src, className }: { src: string, className?: string }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className={cn("relative group overflow-hidden bg-black w-full h-full", className)}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        className="w-full h-full object-cover object-center scale-105"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      
      <button 
        onClick={toggleMute}
        className="absolute bottom-4 right-4 z-20 bg-black/70 backdrop-blur-lg border border-cyan-500/30 p-2 md:p-3 rounded-xl hover:bg-cyan-950/50 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
      >
        {isMuted ? <VolumeX size={16} className="text-white md:w-5 md:h-5" /> : <Volume2 size={16} className="text-cyan-400 animate-pulse md:w-5 md:h-5" />}
      </button>
    </div>
  );
}

// ────────────────────────────────────────────────
// LIVE AVATAR VIDEO STATES
// ────────────────────────────────────────────────
const AVATAR_STATES = {
  IDLE: "/videos/avatar_idle.mp4",           // Default sitting/breathing state
  LISTENING: "/videos/avatar_listening.mp4", // When user clicks on the chat input
  THINKING: "/videos/avatar_thinking.mp4",   // Right after user hits send
  TALKING: "/videos/avatar_talking.mp4",     // When AI is replying
};

// ────────────────────────────────────────────────
// MAIN LANDING COMPONENT
// ────────────────────────────────────────────────
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Hydration state to prevent mismatch errors
  const [isMounted, setIsMounted] = useState(false);
  const [glitch, setGlitch] = useState(false);

  // Live Avatar & Chat State
  const [avatarVideo, setAvatarVideo] = useState(AVATAR_STATES.IDLE);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: "Hello! Main AI Operator hoon. Kaise help karun aapki?" }
  ]);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);

    // Random Glitch Effect
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);

    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      
      // Hero Text Entrance
      gsap.fromTo(".hero-title span", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );

      // Standard Vertical Chapter Reveals
      gsap.utils.toArray(".chapter-reveal").forEach((elem: any) => {
        gsap.fromTo(elem, 
          { y: 50, autoAlpha: 0, scale: 0.98 }, 
          { 
            y: 0, autoAlpha: 1, scale: 1, duration: 1, ease: "power3.out",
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

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Handle Chat Submission and Video Expression Triggers
  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    // 1. User sends message
    setMessages(prev => [...prev, { role: 'user', text: chatInput }]);
    setChatInput("");
    
    // 2. Avatar starts "Thinking"
    setAvatarVideo(AVATAR_STATES.THINKING);

    // 3. Simulate AI delay, then "Talking"
    setTimeout(() => {
      setAvatarVideo(AVATAR_STATES.TALKING);
      setMessages(prev => [...prev, { role: 'ai', text: "Main system scan kar raha hoon. Yeh ek demo response hai aapke message ke liye." }]);
      
      // 4. Return to "Idle" after talking
      setTimeout(() => {
        setAvatarVideo(AVATAR_STATES.IDLE);
      }, 4000); // 4 seconds of talking animation

    }, 1500); // 1.5 seconds of thinking animation
  };

  // Prevent hydration mismatch
  if (!isMounted) return null;

  return (
    <main ref={containerRef} className={cn(
        "bg-black text-white selection:bg-cyan-500 selection:text-black relative w-full overflow-x-hidden font-sans",
        glitch && "invert hue-rotate-180"
    )}>
      
      {/* 🌐 GLOBAL OVERLAYS */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>
      
      {/* ─── CHAPTER 0: HERO ─── */}
      <section className="relative w-full min-h-[100svh] flex flex-col lg:flex-row items-center justify-between overflow-hidden border-b border-cyan-500/20 py-24 lg:py-0 px-4 md:px-12 gap-12 lg:gap-8">
        
        {/* 🔥 HERO BACKGROUND */}
        <div className="absolute inset-0 z-0">
          <CinematicVideo src="/videos/Master5.mp4" className="w-full h-full opacity-60 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-black/90 pointer-events-none" />
        </div>

        {/* 🔴 LIVE INDICATOR */}
        <div className="absolute top-6 left-6 z-50 flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-cyan-600 rounded-md shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-pulse">
              <Radio size={16} className="text-black" />
              <span className="text-xs font-black tracking-widest text-black">SYSTEM LIVE</span>
          </div>
        </div>

        {/* LEFT COLUMN: HERO TEXT */}
        <div className="relative z-10 w-full max-w-2xl mt-12 lg:mt-0 flex flex-col items-start lg:pr-8">
          <div className="flex items-center justify-start gap-3 px-5 py-1.5 border border-cyan-500/50 bg-cyan-950/30 w-fit mb-6 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-cyan-300 uppercase font-black">AI Operator Online</span>
          </div>

          <h1 className="hero-title text-5xl sm:text-7xl md:text-[6rem] font-black italic leading-[0.8] tracking-tighter uppercase font-orbitron relative mb-6">
            <span className="text-white block drop-shadow-2xl">APNI PEHCHAAN</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-500 drop-shadow-[0_0_60px_rgba(6,182,212,0.4)] block">BANAO</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base font-mono text-cyan-100/60 uppercase tracking-widest leading-relaxed border-l-2 border-cyan-500/50 pl-6 bg-gradient-to-r from-cyan-950/40 to-transparent py-4 text-left backdrop-blur-sm mb-8">
            Hum creators aur brands ke liye premium, custom websites banate hain. Chat mein mujhse baat karo ya seedha start karo.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
            <ClientLoginButton label="START KARO (LINK)" className="relative group h-14 px-10 text-xs bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] shadow-[0_0_40px_rgba(6,182,212,0.5)] transition-all uppercase rounded-xl w-full sm:w-auto overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
            </ClientLoginButton>
            <Link href="#intel" className="h-14 px-8 flex items-center justify-center border border-cyan-500/30 hover:border-cyan-400 bg-black/60 backdrop-blur-xl text-cyan-400 hover:text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all w-full sm:w-auto group shadow-[0_0_20px_rgba(6,182,212,0.1)]">
              KAISE_KAAM_KARTA_HAI <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: CYBER CHAT UI */}
        <div className="relative z-10 w-full max-w-md h-[450px] lg:h-[550px] flex flex-col bg-black/50 backdrop-blur-xl border border-cyan-500/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] mx-auto lg:mx-0">
          {/* Chat Header */}
          <div className="bg-cyan-950/40 border-b border-cyan-500/20 p-4 flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full border border-cyan-400 overflow-hidden bg-black shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.5)]">
               {/* 🤖 USING RAW VIDEO TAG FOR AVATAR */}
               <video 
                 key={avatarVideo} 
                 src={avatarVideo} 
                 autoPlay 
                 loop 
                 muted 
                 playsInline 
                 className="w-full h-full object-cover scale-125" 
               />
            </div>
            <div>
              <h3 className="font-black italic uppercase text-white tracking-widest text-sm flex items-center gap-2">Cyber Chat <Verified size={14} className="text-cyan-400"/></h3>
              <div className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> Operator Ready</div>
            </div>
          </div>

          {/* Chat Messages */}
          <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
            {messages.map((msg, i) => (
              <div key={i} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={cn(
                  "max-w-[85%] p-3 text-xs font-mono uppercase tracking-wider rounded-2xl",
                  msg.role === 'user' 
                    ? "bg-cyan-600 text-black rounded-tr-sm shadow-[0_0_15px_rgba(6,182,212,0.3)]" 
                    : "bg-black/70 border border-cyan-500/30 text-white rounded-tl-sm"
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
            {/* Thinking Indicator */}
            {avatarVideo === AVATAR_STATES.THINKING && (
               <div className="flex w-full justify-start">
                  <div className="max-w-[80%] p-3 bg-black/70 border border-cyan-500/30 text-cyan-400 rounded-2xl rounded-tl-sm flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-75" />
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-150" />
                  </div>
               </div>
            )}
          </div>

          {/* Chat Input Area */}
          <form onSubmit={handleChatSubmit} className="p-4 border-t border-cyan-500/20 bg-black/60 relative shrink-0">
            <MessageSquareDashed size={20} className="absolute left-7 top-1/2 -translate-y-1/2 text-cyan-500/50 pointer-events-none" />
            <input 
              type="text" 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onFocus={() => { if(avatarVideo === AVATAR_STATES.IDLE) setAvatarVideo(AVATAR_STATES.LISTENING) }}
              onBlur={() => { if(avatarVideo === AVATAR_STATES.LISTENING) setAvatarVideo(AVATAR_STATES.IDLE) }}
              placeholder="Mujhe message likho..."
              className="w-full h-14 bg-black/50 border border-cyan-500/30 text-white font-mono text-xs pl-12 pr-14 rounded-xl focus:outline-none focus:border-cyan-400 transition-colors"
            />
            <button 
              type="submit" 
              disabled={!chatInput.trim() || avatarVideo === AVATAR_STATES.THINKING}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-cyan-500 hover:text-cyan-300 disabled:opacity-50 transition-colors"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* ─── CHAPTER 1: THE MANIFESTO ─── */}
      <section id="intel" className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 chapter-reveal relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest backdrop-blur-md">
              <Terminal size={12}/> Step 01
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black italic uppercase text-white font-orbitron leading-[0.85] tracking-tighter">Pura <span className="text-cyan-500">Control</span>. <br/> Koi Limits Nahi.</h2>
            
            <div className="space-y-4 font-mono">
              <div className="bg-black/60 backdrop-blur-xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded-2xl group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3 relative z-10">
                  <ShieldCheck size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 01. Sab Kuch Aapka Hoga
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">Hum fast Next.js websites banate hain jo puri tarah aapki hoti hain. Koi monthly fees nahi, koi hidden limits nahi. Aapka brand, aapke rules.</p>
              </div>
              <div className="bg-black/60 backdrop-blur-xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded-2xl group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3 relative z-10">
                  <Layout size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 02. Custom Design
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">Ek creator ke page ka vibe ek software tool se alag hona chahiye. Har website aapki audience ke hisaab se design hoti hai, jisse trust banta hai.</p>
              </div>
              <div className="bg-black/60 backdrop-blur-xl p-6 border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded-2xl group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2 flex items-center gap-3 relative z-10">
                  <Zap size={18} className="text-cyan-400 group-hover:scale-110 transition-transform"/> 03. Launch Hum Karenge
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed pl-7 relative z-10 uppercase tracking-wider">Koi technical skills nahi chahiye. Bas dashboard mein apne brand ki details do, baaki domain, hosting aur site live karna humari team ka kaam hai.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(6,182,212,0.3)] border-2 border-cyan-500/40 chapter-reveal">
            <CinematicVideo src="/videos/Master3.mp4" className="w-full h-full" />
            <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none z-20" />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-cyan-500 text-black font-black text-xs px-4 py-1.5 rounded uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.6)]">
                Safe Website
            </div>
          </div>

        </div>
      </section>

      {/* ─── CHAPTER 2: THE SYNDICATE ECOSYSTEM ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_rgba(6,182,212,1)]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <HackerText text="EXCLUSIVE NETWORK" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Website khareedne par aapko hamare private tools ka lifetime access milta hai.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Feature 1: Global Comms */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-cyan-400 transition-all duration-500 chapter-reveal group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <div className="w-14 h-14 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Network size={24} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Live Member Chat</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Hamare private feed ka access lo. Collabs plan karo, tips share karo, aur dusre founders ko direct Network Credits (CR) bhejo.
              </p>
              <div className="h-32 bg-black border border-cyan-500/30 rounded-xl p-4 relative overflow-hidden shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                <div className="space-y-3 font-mono text-[9px] opacity-90">
                   <div className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">&gt; USER_01: Anyone working on an e-commerce brand?</div>
                   <div className="text-white/70">&gt; ADMIN: Launching the new store template now.</div>
                   <div className="text-emerald-400 font-bold drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">&gt; SYSTEM: 500 CR transferred successfully.</div>
                </div>
              </div>
            </div>

            {/* Feature 2: Threat Scanner */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-blue-500/50 transition-all duration-500 chapter-reveal group mt-0 lg:mt-8 shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:shadow-[0_0_50px_rgba(59,130,246,0.2)]">
              <div className="w-14 h-14 bg-blue-950/50 border border-blue-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <Crosshair size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Competitor Speed Test</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Competitors ki websites scan karo. Unki galtiyan, slow speed aur purani technology ka pata lagao.
              </p>
              <div className="h-32 bg-black border border-blue-500/30 rounded-xl p-4 relative overflow-hidden flex items-center justify-center shadow-inner">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay animate-pulse" />
                 <div className="text-blue-400 font-mono text-[10px] tracking-widest text-center uppercase font-black drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]">
                   <AlertTriangle size={18} className="mx-auto mb-2" />
                   Website Check Ho Rahi Hai
                 </div>
              </div>
            </div>

            {/* Feature 3: Dossier */}
            <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 flex flex-col hover:border-cyan-400 transition-all duration-500 chapter-reveal group shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <div className="w-14 h-14 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Fingerprint size={24} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider mb-3 italic">Profile Aur Avatars</h3>
              <p className="text-xs font-mono text-neutral-400 leading-relaxed mb-8 flex-1 uppercase tracking-wider">
                Apna dashboard customize karo. Apne kamaye hue credits ko store mein use karke rare aur premium avatars unlock karo.
              </p>
              <div className="h-32 flex gap-3 overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                 <div className="w-20 h-full bg-black border-2 border-cyan-400 rounded-lg shrink-0 relative overflow-hidden shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                   <Image src="/avatars/boss_1.jpg" alt="Avatar" fill className="object-cover" />
                 </div>
                 <div className="w-20 h-full bg-black border border-white/20 rounded-lg shrink-0 relative overflow-hidden grayscale">
                   <Image src="/avatars/cyber_1.jpg" alt="Avatar" fill className="object-cover opacity-50" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 3: THE ARMORY (STOREFRONT) ─── */}
      <section className="relative w-full bg-transparent overflow-hidden border-b border-cyan-500/20 py-24 md:py-32 px-4 md:px-8 z-10">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="mb-16 chapter-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
                <Database size={12}/> Step 02
              </div>
              <h2 className="text-5xl sm:text-6xl md:text-8xl font-black italic uppercase text-white font-orbitron mb-2 tracking-tighter">Website <span className="text-cyan-500">Templates</span></h2>
              <p className="text-cyan-100/60 font-mono text-xs md:text-sm tracking-widest uppercase text-left">Apni pasand ka design choose karo. Slots limited hain.</p>
            </div>
            <div className="bg-cyan-950/30 border border-cyan-500/50 px-5 py-3 rounded-xl text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <Lock size={14} /> Safe & Secure Access
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any], i) => {
              const Icon = niche.icon;
              const isDiscounted = niche.basePrice === 19999;
              const currentPrice = getDiscountedPrice(niche.basePrice);

              return (
                <div key={i} className={`w-full bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-[2.5rem] flex flex-col group hover:border-cyan-400 transition-all duration-500 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:shadow-[0_0_60px_rgba(6,182,212,0.3)] chapter-reveal`}>
                  
                  {/* 🟢 16:9 VIDEO CONTAINER */}
                  <div className="relative w-full aspect-video overflow-hidden border-b border-cyan-500/20 shrink-0 bg-black">
                    <video 
                      src={niche.videoSrc} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-70 group-hover:opacity-100 mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    
                    {isDiscounted && (
                      <div className="absolute top-6 right-6 bg-cyan-600 text-black text-[10px] font-black px-4 py-2 rounded-lg uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.6)] flex items-center gap-2 z-30 animate-pulse">
                        <Zap size={14} /> SPECIAL DISCOUNT
                      </div>
                    )}

                    <div className={`absolute top-6 left-6 p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-cyan-500/50 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]`}>
                      <Icon size={28} />
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20">
                       <span className="bg-cyan-950/80 backdrop-blur-md px-3 py-1.5 rounded text-[9px] font-mono text-cyan-300 uppercase tracking-widest border border-cyan-500/40">Type: {niche.category.split('/')[0]}</span>
                       <div className="text-right">
                          <div className="text-[10px] font-mono text-cyan-500/70 uppercase tracking-widest leading-none mb-1">Price</div>
                          <div className="text-3xl font-black italic text-white leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">₹{currentPrice.toLocaleString()}</div>
                       </div>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-8 flex-1 flex flex-col relative z-10">
                    <div className="mb-4">
                      <h4 className="text-3xl md:text-4xl font-black italic uppercase text-white tracking-tighter leading-none mb-2">{niche.label}</h4>
                      <p className="text-xs font-mono text-neutral-400 leading-relaxed line-clamp-2 uppercase tracking-wider">{niche.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-cyan-500/20">
                      <Link 
                        href={`/niche/${nicheId}/demo`}
                        className="flex items-center justify-center gap-3 h-14 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/10 hover:border-cyan-500/50 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                      >
                        <PlayCircle size={18} className="text-cyan-400" /> DEMO DEKHO
                      </Link>
                      <ClientLoginButton 
                        label="ABHI KHAREEDO" 
                        variant="outline" 
                        className="h-14 text-[10px] border-cyan-500/50 text-cyan-400 hover:bg-cyan-600 hover:text-black hover:border-cyan-600 rounded-xl font-black tracking-widest transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]" 
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 4: ELITE SYNDICATE NODES ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
              <Crown size={12}/> Step 03
            </div>
            <HackerText text="TOP CREATORS KI WEBSITES" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Dekho top creators hamari websites kaise use karte hain.
            </p>
          </div>

          <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-[3rem] p-8 md:p-12 shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden chapter-reveal group">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-600/10 blur-[100px] rounded-full pointer-events-none transition-opacity group-hover:bg-pink-600/20" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Visual Side */}
                <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-[2rem] overflow-hidden border-2 border-pink-500/30 shadow-[0_0_30px_rgba(236,72,153,0.2)]">
                    <div className="absolute inset-0 bg-neutral-950">
                        <video src="/videos/naina.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 mix-blend-screen" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                        <div className="flex items-center gap-2 mb-2 drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">
                            <Verified className="text-pink-500" size={20} />
                            <span className="text-white font-black italic tracking-widest uppercase text-xl">@nonaberrry</span>
                        </div>
                        <span className="bg-pink-950/80 text-pink-400 border border-pink-500/50 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase shadow-[0_0_10px_rgba(236,72,153,0.3)]">Top Creator</span>
                    </div>
                </div>

                {/* Content Side */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-4 tracking-tighter drop-shadow-md">Naina Ka Network Empire</h3>
                        <p className="text-xs font-mono text-neutral-400 leading-relaxed uppercase tracking-wider">
                            Dekho kaise hamari top ambassador Loyalties Network use karke algorithm ki limits ko todti hai, aur apni audience par control rakhti hai.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-black/50 border border-white/10 p-5 rounded-2xl hover:border-pink-500/30 transition-colors">
                            <div className="text-pink-500 mb-2"><Users size={20} /></div>
                            <div className="text-2xl font-black text-white italic drop-shadow-md">Millions Worldwide</div>
                            <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Log Jude Hain</div>
                        </div>
                        <div className="bg-black/50 border border-white/10 p-5 rounded-2xl hover:border-pink-500/30 transition-colors">
                            <div className="text-pink-500 mb-2"><Zap size={20} /></div>
                            <div className="text-2xl font-black text-white italic drop-shadow-md">99.9%</div>
                            <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Website Uptime</div>
                        </div>
                    </div>

                    <a href="https://www.famous-web.store" target="_blank" rel="noopener noreferrer" className="inline-flex h-16 px-10 items-center justify-center bg-pink-600 hover:bg-pink-500 text-white font-black italic uppercase tracking-[0.2em] rounded-2xl transition-all shadow-[0_0_30px_rgba(236,72,153,0.4)] w-full sm:w-auto relative overflow-hidden group/btn">
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
                        <span className="relative z-10 flex items-center gap-3 drop-shadow-md">
                            Naina Ki Website Dekho <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                    </a>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER 5: DEPLOYMENT PROTOCOL ─── */}
      <section className="relative py-24 md:py-32 bg-transparent border-b border-cyan-500/20 px-4 md:px-8 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24 chapter-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/50 border border-cyan-500/50 rounded-md text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 backdrop-blur-md">
              <Terminal size={12}/> Step 04
            </div>
            <HackerText text="WEBSITE KAISE BANAYEIN" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 font-orbitron mb-4 drop-shadow-lg" />
            <p className="text-cyan-200/60 font-mono text-xs md:text-sm tracking-widest uppercase max-w-2xl mx-auto text-center border-b border-cyan-500/30 pb-4 inline-block">
              Apni website start karne ka aasan tarika.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 chapter-reveal relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-0 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            {[
              { step: "01", title: "01 Design Chuno", desc: "Hamare store se ek template pasand karo. 15 minute ke liye aapka slot book ho jayega." },
              { step: "02", title: "02 Payment Karo", desc: "QR code scan karo, UPI se pay karo, aur system se confirmation ka wait karo." },
              { step: "03", title: "03 Setup Karo", desc: "Dashboard mein jao. Apni details upload karo aur custom domain link karo." },
              { step: "04", title: "04 Live Ho Jao", desc: "System aapka domain set karega aur aapki website globally live kar dega." },
            ].map((s, i) => (
              <div key={i} className="bg-black/80 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-3xl relative group hover:border-cyan-400 transition-all duration-300 z-10 shadow-[0_0_20px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]">
                <div className="w-16 h-16 bg-cyan-950/50 border border-cyan-400 rounded-2xl flex items-center justify-center text-xl font-black italic text-cyan-400 font-orbitron mb-6 shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-110 transition-transform">
                  {s.step}
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wide mb-3 italic">{s.title}</h3>
                <p className="text-[11px] font-mono text-neutral-400 leading-relaxed text-left uppercase tracking-wider">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="pt-24 md:pt-32 pb-16 bg-black relative px-4 md:px-8 text-center overflow-hidden z-10">
        <div className="absolute inset-0 pointer-events-none z-0">
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-cyan-600/10 blur-[150px] rounded-full mix-blend-screen" />
        </div>
        
        <div className="max-w-4xl mx-auto space-y-10 relative z-10 chapter-reveal">
          <div className="w-24 h-24 bg-black/80 backdrop-blur-xl border-2 border-cyan-500/50 flex items-center justify-center mx-auto rounded-3xl shadow-[0_0_40px_rgba(6,182,212,0.3)]">
              <Skull size={40} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          </div>
          
          <div>
            <h2 className="text-6xl md:text-9xl font-black italic uppercase text-white tracking-tighter font-orbitron leading-none mb-6 drop-shadow-2xl">
              Network <br/><span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-cyan-700">Mein Aao</span>
            </h2>
            <p className="text-cyan-200/60 text-xs md:text-sm max-w-xl mx-auto leading-relaxed font-mono uppercase tracking-[0.2em] text-center border-y border-cyan-500/20 py-4">
              Apni custom website lo aur hamari community se judo. Registrations jaldi close ho rahe hain.
            </p>
          </div>

          <ClientLoginButton label="START KARO (LINK)" className="relative group h-16 w-full sm:w-auto px-16 text-sm bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_40px_rgba(6,182,212,0.5)] overflow-hidden">
             <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
          </ClientLoginButton>
        </div>
      </footer>

      {/* FOOTER TICKER */}
      <div className="w-full bg-black/80 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-40 relative">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-sm font-black italic text-cyan-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                        LOYALTIES NETWORK SABSE AAGE HAI
                    </span>
                    <Flame size={16} className="text-blue-500" />
                    <span className="text-sm font-mono text-white/60">
                        REVOLUTION KA HISSA BANO
                    </span>
                    <Skull size={16} className="text-cyan-700" />
                    <span className="text-sm font-black italic text-white uppercase tracking-widest">
                        SAB READY HAI
                    </span>
                    <Flame size={16} className="text-cyan-400" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}