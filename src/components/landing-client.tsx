"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Globe, ArrowRight, Terminal } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { useSfx } from "@/hooks/use-sfx";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import VideoStage from "@/components/canvas/video-stage";
import { cn } from "@/lib/utils";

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
      className="text-[10px] md:text-xs font-mono text-cyan-400 tracking-[0.2em] uppercase"
    />
  );
}

interface ClientLoginButtonProps {
  variant?: "primary" | "outline";
  label?: string;
  className?: string;
  children?: React.ReactNode; // FIX: Added children so it accepts text between the tags
}

export function ClientLoginButton({ 
  variant = "primary", 
  label, 
  className,
  children
}: ClientLoginButtonProps) {
  const router = useRouter();
  const { play } = useSfx();

  const handleLogin = () => {
    play("click");
    router.push("/auth/signup"); 
  };

  // Allow it to use the label prop OR the children passed inside it
  const displayText = children || label || "CLAIM FREE SITE";

  if (variant === "outline") {
    return (
      <MagneticWrapper className={className}>
        <button 
          onClick={handleLogin} 
          onMouseEnter={() => play("hover")}
          className={cn(
            "group relative px-6 md:px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-black text-sm uppercase tracking-[0.15em] hover:bg-cyan-950/30 transition-all flex items-center justify-center gap-3 rounded-none w-full",
            className
          )}
        >
          <Globe size={18} className="shrink-0" /> 
          <span>{displayText}</span> 
          <ArrowRight className="group-hover:translate-x-2 transition-transform shrink-0" />
        </button>
      </MagneticWrapper>
    );
  }

  return (
    <MagneticWrapper className={className}>
      <button 
        onClick={handleLogin} 
        onMouseEnter={() => play("hover")}
        className={cn(
          "group relative px-8 md:px-12 py-5 bg-cyan-600 text-black font-black text-lg md:text-xl uppercase tracking-[0.15em] hover:bg-cyan-500 transition-all flex items-center justify-center gap-4 border-2 border-cyan-400 shadow-[0_0_40px_rgba(8,145,178,0.4)] w-full rounded-none",
          className
        )}
      >
        <Globe size={24} className="shrink-0 group-hover:animate-pulse" /> 
        <span>{displayText}</span> 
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
      <VideoStage 
        src="/videos/naina.mp4" 
        overlayOpacity={0.2} 
        className="!absolute !w-full !h-full !object-cover opacity-40 mix-blend-screen" 
      />
    </div>
  );
}