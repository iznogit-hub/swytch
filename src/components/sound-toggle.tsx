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
      className="relative overflow-hidden w-9 h-9 rounded-full bg-black/60 hover:bg-[#00f0ff]/15 border border-[#00f0ff]/30 text-cyan-400 hover:text-[#00f0ff] hover:shadow-[0_0_12px_rgba(0,240,255,0.4)] transition-all"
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