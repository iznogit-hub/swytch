"use client";

import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { 
  Volume2, VolumeX, Maximize2, Minimize2 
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
  const [barHeights, setBarHeights] = useState<number[]>([20, 40, 60, 40, 20]); // Default static values

  // 1. VIDEO SYNC ENGINE
  useEffect(() => {
    // Generate random heights ONLY on client-side mount
    setBarHeights(Array.from({ length: 5 }, () => Math.random() * 100));

    const video = document.querySelector('video');
    if (!video) return;

    const updateProgress = () => {
       const percent = (video.currentTime / video.duration) * 100;
       setProgress(percent || 0);
    };

    video.addEventListener('timeupdate', updateProgress);
    return () => video.removeEventListener('timeupdate', updateProgress);
  }, []);

  // 2. TOGGLE AUDIO
  const toggleAudio = () => {
    const video = document.querySelector('video');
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

  // 4. PARALLAX GRID ANIMATION
  useGSAP(() => {
      const grid = gridRef.current;
      if (!grid) return;

      const xToGrid = gsap.quickTo(grid, "x", { duration: 0.8, ease: "power3.out" });
      const yToGrid = gsap.quickTo(grid, "y", { duration: 0.8, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        const xOffset = (e.clientX - window.innerWidth / 2) / -40;
        const yOffset = (e.clientY - window.innerHeight / 2) / -40;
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
      className="fixed inset-0 z-10 h-full w-full overflow-hidden pointer-events-none"
    >
      {/* 🧪 DYNAMIC NEURAL GRID - Tron: Legacy Perspective Cyan Grid (Dark Mode Only) */}
      <div
        ref={gridRef}
        className={cn(
          "absolute inset-[-20%] h-[140%] w-[140%] transition-opacity duration-1000 hidden dark:block",
          "bg-[linear-gradient(to_right,rgba(0,240,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.12)_1px,transparent_1px)]",
          "bg-[size:50px_50px]",
          "mask-[radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]",
          isFocusMode ? "opacity-10" : "opacity-100"
        )}
      />

      {/* 🧪 AMBIENT GLOWS: Tron Cyan & Tron Amber Dual Energy Horizon (Dark Mode Only) */}
      <div className={cn("absolute top-[-5%] left-[-5%] w-[45%] h-[45%] bg-[#00f0ff]/8 blur-[140px] rounded-full mix-blend-screen animate-pulse transition-opacity duration-700 hidden dark:block", isFocusMode && "opacity-20")} />
      <div className={cn("absolute bottom-[-5%] right-[-5%] w-[45%] h-[45%] bg-[#ff8800]/8 blur-[140px] rounded-full mix-blend-screen animate-pulse [animation-delay:1.5s] transition-opacity duration-700 hidden dark:block", isFocusMode && "opacity-20")} />

      {/* 🧪 DIGITAL GRAIN (Dark Mode Only) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay brightness-125 hidden dark:block">
        <svg className="h-full w-full">
          <filter id="hudNoise"><feTurbulence type="fractalNoise" baseFrequency="0.80" numOctaves="4" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width="100%" height="100%" filter="url(#hudNoise)" />
        </svg>
      </div>

      {/* 🎛️ TRANSMISSION CONTROL PANEL (Bottom Right HUD) */}
      <div className="absolute bottom-24 right-6 md:bottom-8 md:right-8 z-50 pointer-events-auto flex flex-col items-end gap-3">
          
          {/* 1. AUDIO VISUALIZER */}
          <div className={cn(
              "flex items-center gap-1 h-8 px-3 bg-black/80 backdrop-blur-md border border-[#00f0ff]/40 rounded-sm shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all duration-500",
              isMuted ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          )}>
              <span className="text-[9px] font-mono text-[#00f0ff] animate-pulse">GRID_FEED</span>
              <div className="flex items-end gap-0.5 h-3 ml-2">
                  {[0, 1, 2, 3, 4].map((i) => (
                      <div 
                        key={i} 
                        className="w-0.5 bg-[#00f0ff] animate-[bounce_1s_infinite] shadow-[0_0_6px_#00f0ff]" 
                        style={{ 
                          height: `${barHeights[i]}%`, // ⚡ FIX: Uses state instead of Math.random() directly
                          animationDelay: `${i * 0.1}s` 
                        }} 
                      />
                  ))}
              </div>
          </div>

          {/* 2. MAIN CONTROLLER */}
          <div className="flex items-center gap-2 p-1.5 bg-black/90 backdrop-blur-xl border border-[#00f0ff]/30 rounded-full shadow-[0_0_25px_rgba(0,0,0,0.8)] transition-all hover:border-[#00f0ff] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]">
              
              {/* UNMUTE BUTTON */}
              <button 
                  onClick={toggleAudio}
                  className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all border",
                      isMuted 
                        ? "bg-white/5 border-white/10 text-gray-400 hover:bg-[#00f0ff]/15 hover:text-[#00f0ff] hover:border-[#00f0ff]/40" 
                        : "bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                  )}
              >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>

              {/* PROGRESS BAR */}
              <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden mx-1">
                  <div 
                    className="h-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff] transition-all duration-300 ease-linear" 
                    style={{ width: `${progress}%` }} 
                  />
              </div>

              {/* FOCUS MODE TOGGLE */}
              <button 
                  onClick={toggleFocus}
                  className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center transition-all hover:bg-white/10",
                      isFocusMode ? "text-[#ff8800] drop-shadow-[0_0_8px_rgba(255,136,0,0.8)]" : "text-cyan-300/60 hover:text-[#00f0ff]"
                  )}
                  title={isFocusMode ? "Exit Focus" : "Enter Focus"}
              >
                  {isFocusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>

          </div>
      </div>
      
    </div>
  );
}