"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Zap, ShieldAlert, ChevronRight, Globe, Sparkles 
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { SoundToggle } from "@/components/sound-toggle";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { play } = useSfx();
  const { userData, loading } = useAuth();

  const isAdmin = userData?.email === "iznoatwork@gmail.com";

  // 1. SCROLL LISTENER
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. VISIBILITY LOGIC 
  // Hide on these pages because they have the Sidebar Dock / System UI
  const appPages = ["/dashboard", "/store", "/niche", "/council", "/dossier", "/overseer", "/advisor"];
  const isAppPage = appPages.some(page => pathname.startsWith(page));

  if (isAppPage) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent",
        scrolled ? "bg-[#050508]/85 backdrop-blur-2xl border-white/[0.08] py-3.5 shadow-2xl shadow-black/50" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LEFT: LOGO */}
        <Link href="/" className="flex items-center gap-3 group" onClick={() => play("click")}>
          <div className="relative flex items-center justify-center w-10 h-10 bg-[#0c0e14] border border-[#ccff00]/30 rounded-2xl group-hover:border-[#ccff00] transition-all shadow-[0_0_20px_rgba(204,255,0,0.15)] group-hover:scale-105">
             <Zap size={18} className="text-violet-400 group-hover:animate-pulse fill-violet-400" />
          </div>
          <div className="flex flex-col">
             <span className="font-display font-extrabold uppercase tracking-tight text-white leading-none text-xl group-hover:text-violet-400 transition-colors">
               SWYTCH OS
             </span>
             <span className="font-mono text-[9px] text-violet-400 tracking-[0.2em] uppercase mt-1 hidden sm:block font-bold">
               DISTRIBUTION ENGINE
             </span>
          </div>
        </Link>

        {/* RIGHT: CONTROLS */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 mr-2 border-r border-white/10 pr-6">
            <SoundToggle />
            <ThemeToggle />
          </div>

          {!loading && (
             userData ? (
                <div className="flex items-center gap-3">
                   {isAdmin && (
                       <Link href="/overseer">
                          <Button variant="outline" size="sm" className="hidden sm:flex h-10 border-rose-500/50 text-rose-400 hover:bg-rose-500/10 transition-colors rounded-full">
                             <ShieldAlert size={14} className="mr-2" /> OVERSEER
                          </Button>
                       </Link>
                   )}
                   <Link href="/dashboard">
                      <button className="h-10 px-6 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:scale-105 active:scale-95 cursor-pointer">
                         Open Dashboard <ChevronRight size={14} />
                      </button>
                   </Link>
                </div>
             ) : (
                <div className="flex items-center gap-4">
                   <Link href="/auth/login" className="hidden sm:block text-xs font-bold text-slate-400 hover:text-white uppercase tracking-widest transition-colors font-mono">
                      Sign In
                   </Link>
                   <Link href="/dashboard">
                      <button className="h-10 px-6 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-full transition-all flex items-center gap-2 group shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:scale-105 active:scale-95 cursor-pointer">
                         <Sparkles size={14} />
                         GET STARTED
                      </button>
                   </Link>
                </div>
             )
          )}
        </div>
      </div>
    </header>
  );
}