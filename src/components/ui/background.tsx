"use client";

import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { 
  Volume2, VolumeX, Maximize2, Minimize2, Radio 
} from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";

export function Background() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { play } = useSfx();

  // 🎛️ MEDIA STATE
  const [isMuted, setIsMuted] = useState(true);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // ⚡ FIX: Store bar heights in state to prevent Hydration Mismatch
  const [barHeights, setBarHeights] = useState<number[]>([25, 60, 90, 45, 75]);

  // 1. VIDEO SYNC ENGINE
  useEffect(() => {
    setBarHeights(Array.from({ length: 5 }, () => 20 + Math.random() * 80));

    const video = document.querySelector("video");
    if (!video) return;

    const updateProgress = () => {
      const percent = (video.currentTime / video.duration) * 100;
      setProgress(percent || 0);
    };

    video.addEventListener("timeupdate", updateProgress);
    return () => video.removeEventListener("timeupdate", updateProgress);
  }, []);

  // 2. TOGGLE AUDIO
  const toggleAudio = () => {
    const video = document.querySelector("video");
    if (!video) return;

    play("click");
    video.muted = !video.muted;
    setIsMuted(video.muted);
    
    if (!video.muted) {
      setIsFocusMode(true);
    }
  };

  // 3. TOGGLE FOCUS
  const toggleFocus = () => {
    play("hover");
    setIsFocusMode(!isFocusMode);
  };

  // 4. PARALLAX GRID & AMBIENT ANIMATION
  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;

      const xToGrid = gsap.quickTo(grid, "x", { duration: 0.9, ease: "power3.out" });
      const yToGrid = gsap.quickTo(grid, "y", { duration: 0.9, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        const xOffset = (e.clientX - window.innerWidth / 2) / -35;
        const yOffset = (e.clientY - window.innerHeight / 2) / -35;
        xToGrid(xOffset);
        yToGrid(yOffset);
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    },
    { scope: containerRef }
  );

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-0 h-full w-full overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* ============================================================ */}
      {/* 🔴 DARK REALM: 90s Cyberpunk Infernal Magma & Obsidian Void */}
      {/* ============================================================ */}
      <div className="absolute inset-0 hidden dark:block transition-opacity duration-1000">
        
        {/* 1. Volcanic Molten Magma River (Bottom-Left Chasm - Sampled #ff9b21 & #cc2f0e) */}
        <div 
          className={cn(
            "absolute -bottom-[20%] -left-[15%] w-[65vw] h-[65vw] rounded-full blur-[130px] opacity-45 mix-blend-screen transition-opacity duration-700",
            "bg-[radial-gradient(circle,rgba(255,155,33,0.52)_0%,rgba(204,47,14,0.28)_45%,transparent_75%)]",
            isFocusMode && "opacity-20"
          )} 
        />

        {/* 2. Fiery Center Vortex / Magma Spire (Artwork Dividing Pillar - Sampled #ff9b21 & #fff885) */}
        <div 
          className={cn(
            "absolute top-[-10%] left-[28%] w-[38vw] h-[120vh] blur-[150px] opacity-40 mix-blend-screen transition-opacity duration-700",
            "bg-[radial-gradient(ellipse_at_center,rgba(255,155,33,0.4)_0%,rgba(255,248,133,0.2)_50%,transparent_80%)]",
            isFocusMode && "opacity-15"
          )} 
        />

        {/* 3. Glacial Ice Blue Energy Horizon (Artwork Contrast - Right Horizon) */}
        <div 
          className={cn(
            "absolute -top-[15%] -right-[10%] w-[55vw] h-[55vw] rounded-full blur-[140px] opacity-30 mix-blend-screen transition-opacity duration-700",
            "bg-[radial-gradient(circle,rgba(56,189,248,0.35)_0%,rgba(14,165,233,0.15)_50%,transparent_75%)]",
            isFocusMode && "opacity-10"
          )} 
        />

        {/* 4. 90s Cyberpunk Tactical HUD Grid */}
        <div
          ref={gridRef}
          className={cn(
            "absolute inset-[-20%] h-[140%] w-[140%] transition-opacity duration-1000",
            "bg-[linear-gradient(to_right,rgba(56,189,248,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.08)_1px,transparent_1px)]",
            "bg-[size:48px_48px]",
            "mask-[radial-gradient(ellipse_85%_85%_at_50%_50%,#000_25%,transparent_100%)]",
            isFocusMode ? "opacity-10" : "opacity-70"
          )}
        />

        {/* 5. Cyberpunk Anime CRT Scanlines & Grain */}
        <div className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none">
          <svg className="h-full w-full">
            <filter id="darkCyberNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#darkCyberNoise)" />
          </svg>
        </div>
      </div>

      {/* ============================================================ */}
      {/* ⚪ LIGHT REALM: Celestial Dawn Sunlight & Cloud Sanctuary   */}
      {/* ============================================================ */}
      <div className="absolute inset-0 block dark:hidden transition-opacity duration-1000">
        
        {/* 1. Radiant Dawn Sunlight (Top Right Artwork God-Rays - Sampled #fcfcf0 & #f8db9a) */}
        <div 
          className="absolute -top-[15%] right-[5%] w-[60vw] h-[60vw] rounded-full blur-[120px] opacity-75 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(252, 252, 240, 0.65) 0%, rgba(248, 219, 154, 0.4) 35%, rgba(255, 255, 255, 0) 75%)",
          }}
        />

        {/* 2. Ethereal Mountain Mist & Lake Cyan (Bottom Center-Left - Sampled #6c867d & #dce6dd) */}
        <div 
          className="absolute -bottom-[15%] left-[5%] w-[65vw] h-[60vw] rounded-full blur-[130px] opacity-60 pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(220, 230, 221, 0.7) 0%, rgba(186, 230, 253, 0.35) 45%, rgba(255, 255, 255, 0) 75%)",
          }}
        />

        {/* 3. Subtle Warm Gold Cloud Halo (Center Spine - Sampled #fee89f & #fde4ab) */}
        <div 
          className="absolute top-[20%] left-[25%] w-[45vw] h-[70vh] blur-[150px] opacity-45 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(254, 232, 159, 0.35) 0%, rgba(253, 228, 171, 0.18) 50%, transparent 80%)",
          }}
        />

        {/* 4. Fine Apple Ambient Mesh Texture */}
        <div 
          className="absolute inset-0 opacity-[0.4] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(14, 165, 233, 0.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* ============================================================ */}
      {/* 🎛️ APPLE GLASS TRANSMISSION HUD (Bottom-Right Floating Dock) */}
      {/* ============================================================ */}
      <div className="absolute bottom-24 right-5 md:bottom-8 md:right-8 z-40 pointer-events-auto flex flex-col items-end gap-2.5">
          
        {/* 1. 90s CYBER AUDIO VISUALIZER PILL */}
        <div 
          className={cn(
            "flex items-center gap-2 h-8 px-3.5 rounded-full transition-all duration-500",
            "backdrop-blur-2xl border shadow-lg",
            // Dark Mode: Apple Dark Frosted Glass with Cyan Neon Telemetry
            "dark:bg-[#080504]/88 dark:border-sky-400/40 dark:shadow-[0_4px_20px_rgba(56,189,248,0.25)]",
            // Light Mode: Apple Luminous Glass with Glacial Ice Cyan Accent
            "bg-[#fbf9f4]/90 border-sky-200/80 shadow-[0_4px_16px_rgba(14,165,233,0.12)]",
            isMuted ? "opacity-0 translate-y-3 pointer-events-none" : "opacity-100 translate-y-0"
          )}
        >
          <Radio className="w-3 h-3 text-sky-500 dark:text-sky-300 animate-pulse shrink-0" />
          <span className="text-[10px] font-mono font-bold tracking-wider text-sky-700 dark:text-sky-300">
            SYS.AUDIO [ON]
          </span>
          <div className="flex items-end gap-1 h-3 ml-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="w-0.5 rounded-full bg-gradient-to-t from-sky-500 to-sky-300 dark:from-sky-400 dark:to-cyan-200 animate-pulse shadow-[0_0_6px_rgba(56,189,248,0.7)]" 
                style={{ 
                  height: `${barHeights[i]}%`,
                  animationDuration: `${0.6 + i * 0.15}s`,
                  animationDelay: `${i * 0.1}s` 
                }} 
              />
            ))}
          </div>
        </div>

        {/* 2. APPLE FROSTED GLASS CAPSULE CONTROLLER */}
        <div 
          className={cn(
            "flex items-center gap-2 p-1.5 rounded-full transition-all duration-300",
            "backdrop-blur-3xl border shadow-2xl",
            // Dark Mode: Deep volcanic obsidian frosted glass with ember specular hairline
            "dark:bg-[#0e0806]/92 dark:border-white/12 dark:shadow-[0_12px_40px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,200,120,0.2)] dark:hover:border-[#ff9b21]/50",
            // Light Mode: Apple ultra-pure frosted glass with radiant edge
            "bg-[#fbf9f4]/88 border-white/95 shadow-[0_12px_36px_rgba(28,35,33,0.1),inset_0_1px_0_rgba(255,255,255,0.98)] hover:border-sky-300 hover:shadow-[0_12px_36px_rgba(56,189,248,0.18)]"
          )}
        >
          {/* TINTED LIGHT BLUE ICE BUTTON: Unmute */}
          <button 
            onClick={toggleAudio}
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 border",
              isMuted 
                // Unmuted state: Subtle icy sheen
                ? "bg-sky-400/10 hover:bg-sky-400/20 text-slate-600 dark:text-slate-300 border-sky-400/20 hover:border-sky-400/50 hover:text-sky-600 dark:hover:text-sky-300" 
                // Playing state: Tinted light blue ice with specular bloom
                : "bg-gradient-to-b from-sky-400/35 to-sky-500/25 text-sky-700 dark:text-sky-100 border-sky-400/60 shadow-[0_0_18px_rgba(56,189,248,0.5),inset_0_1px_0_rgba(255,255,255,0.7)]"
            )}
            title={isMuted ? "Enable Ambient Audio" : "Mute Audio"}
            aria-label={isMuted ? "Enable Ambient Audio" : "Mute Audio"}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          {/* STREAM PROGRESS BAR: Apple Frosted Inset */}
          <div className="w-14 h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden mx-1 inset-shadow">
            <div 
              className="h-full bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-all duration-300 ease-linear rounded-full" 
              style={{ width: `${progress}%` }} 
            />
          </div>

          {/* FOCUS MODE TOGGLE */}
          <button 
            onClick={toggleFocus}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200",
              isFocusMode 
                // Magma flame amber when focus is engaged
                ? "text-amber-500 dark:text-[#ff9b21] bg-amber-500/15 border border-amber-500/40 shadow-[0_0_12px_rgba(255,155,33,0.6)]" 
                : "text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300 hover:bg-black/5 dark:hover:bg-white/10"
            )}
            title={isFocusMode ? "Exit Focus Mode" : "Enter Focus Mode"}
            aria-label={isFocusMode ? "Exit Focus Mode" : "Enter Focus Mode"}
          >
            {isFocusMode ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>

        </div>
      </div>
      
    </div>
  );
}
