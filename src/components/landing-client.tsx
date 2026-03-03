"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Globe, ArrowRight, Terminal } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { useSfx } from "@/hooks/use-sfx";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import VideoStage from "@/components/canvas/video-stage";

const TICKER_TEXT = [
  "SYSTEM STATUS: ONLINE // ONE CLICK TRUSTLESS MARKETING",
  "CLAIM YOUR FREE CUSTOM NEXT.JS WEBSITE TODAY",
  "PR SYNDICATION: ACCESSWIRE UK LIVE // BLOOMBERG // YAHOO FINANCE",
  "STOP PAYING FOR MEETINGS. PAY FOR PROGRESS.",
  "CREDIT SYSTEM ACTIVE // 100% TRANSPARENCY // REAL-TIME TRACKING",
];

export function HeroTicker() {
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_TEXT.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <HackerText 
      text={TICKER_TEXT[tickerIndex]} 
      className="text-[10px] md:text-xs font-mono text-cyan-400 tracking-[0.2em] text-center uppercase font-bold" 
    />
  );
}

export function ClientLoginButton({ variant = "primary" }: { variant?: "primary" | "outline" }) {
  const { play } = useSfx();
  const router = useRouter();

  const handleLogin = () => {
    play("click");
    router.push('/auth/signup');
  };

  if (variant === "outline") {
    return (
      <button 
        onClick={handleLogin}
        onMouseEnter={() => play("hover")}
        className="px-8 py-3 bg-black border-2 border-cyan-600 text-cyan-400 hover:bg-cyan-900/30 hover:text-cyan-300 transition-all font-mono uppercase tracking-widest text-xs flex items-center gap-3 shadow-[0_0_15px_rgba(8,145,178,0.2)]"
      >
        <Terminal size={14} /> INITIALIZE_DEPLOYMENT
      </button>
    );
  }

  return (
    <MagneticWrapper>
      <button 
        onClick={handleLogin} 
        onMouseEnter={() => play("hover")}
        className="group relative px-8 md:px-12 py-5 bg-cyan-600 text-black font-black text-lg md:text-xl uppercase tracking-[0.15em] hover:bg-cyan-500 transition-all flex items-center justify-center gap-4 border-2 border-cyan-400 shadow-[0_0_40px_rgba(8,145,178,0.4)] w-full md:w-auto rounded-none"
      >
        <Globe size={24} className="shrink-0" /> 
        <span>CLAIM FREE SITE</span> 
        <ArrowRight className="group-hover:translate-x-2 transition-transform shrink-0" />
      </button>
    </MagneticWrapper>
  );
}

export function HeroBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="absolute inset-0 bg-black z-0" />;

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black">
      {/* ⚡ THE FIX: We use !absolute !w-full !h-full to override any 'fixed' classes inside VideoStage */}
      <VideoStage 
        src="/videos/high_fi_render.mp4" 
        overlayOpacity={0.6} 
        className="!absolute !top-0 !left-0 !w-full !h-full !object-cover" 
      />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10" />
    </div>
  );
}