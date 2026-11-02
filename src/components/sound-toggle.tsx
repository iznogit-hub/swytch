"use client";

import * as React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/components/sound-provider";
import { Button } from "@/components/ui/button";

export function SoundToggle() {
  const { isMuted, toggleMute, play } = useSound();

  const handleClick = () => {
    if (isMuted) {
      toggleMute();
      setTimeout(() => play("click"), 50);
    } else {
      toggleMute();
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className="relative overflow-hidden w-9 h-9 rounded-full backdrop-blur-2xl bg-white/80 dark:bg-[#09090b]/85 border border-black/10 dark:border-white/15 text-slate-700 dark:text-sky-300 hover:bg-sky-400/20 dark:hover:bg-sky-400/20 hover:text-sky-600 dark:hover:text-white hover:border-sky-400/50 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.6)] hover:shadow-[0_0_16px_rgba(56,189,248,0.4)] transition-all cursor-pointer"
      aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
    >
      {isMuted ? (
        <VolumeX className="h-4 w-4" />
      ) : (
        <Volume2 className="h-4 w-4" />
      )}
    </Button>
  );
}