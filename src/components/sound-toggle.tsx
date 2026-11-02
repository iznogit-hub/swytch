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
      className="relative overflow-hidden w-9 h-9 rounded-full apple-glass bg-[#fbf9f4]/80 dark:bg-[#080504]/80 border border-black/5 dark:border-white/10 text-foreground hover:bg-[#ff9b21]/15 dark:hover:bg-[#ff9b21]/20 hover:text-[#d97706] dark:hover:text-[#ff9b21] hover:border-[#ff9b21]/50 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.6)] hover:shadow-[0_0_16px_rgba(255,155,33,0.35)] transition-all cursor-pointer"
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