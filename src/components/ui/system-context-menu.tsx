"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  RotateCw,
  ArrowRight,
  Shield,
  LayoutDashboard,
  Minimize2,
  Compass,
  BookOpen,
  Users,
  Cpu,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { festivalsEnabled, bookBankEnabled, directoryEnabled, linkerEnabled } from "@/lib/flags";

interface MenuPosition {
  x: number;
  y: number;
}

export function SystemContextMenu() {
  const { play } = useSfx();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState<MenuPosition>({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      play("click");

      const { pageX, pageY } = e;
      let x = pageX;
      let y = pageY;

      // Prevent overflow
      if (menuRef.current) {
        const { offsetWidth, offsetHeight } = menuRef.current;
        if (x + offsetWidth > window.innerWidth) x -= offsetWidth;
        if (y + offsetHeight > window.innerHeight) y -= offsetHeight;
      }

      setPosition({ x, y });
      setIsVisible(true);
    };

    const handleClick = () => setIsVisible(false);

    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("click", handleClick);
    };
  }, [play]);

  if (!isVisible) return null;

  return (
    <div
      ref={menuRef}
      style={{ top: position.y, left: position.x }}
      className="fixed z-[9999] min-w-[210px] overflow-hidden rounded-2xl border border-white/80 dark:border-white/15 bg-white/85 dark:bg-[#06080d]/92 p-2 shadow-[0_16px_40px_rgba(15,23,42,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-3xl animate-in fade-in zoom-in-95 duration-100"
    >
      <div className="px-2.5 py-1.5 text-[10px] font-mono font-bold text-slate-800 dark:text-cyan-300 uppercase tracking-widest border-b border-black/5 dark:border-white/10 mb-1 flex justify-between items-center">
        <span>LOYALTIES.SPACE</span>
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)] animate-pulse" />
      </div>

      <div className="flex flex-col gap-0.5">
        <ContextItem
          icon={RotateCw}
          label="Force Reload"
          shortcut="⌘R"
          onClick={() => window.location.reload()}
        />
        
        <div className="h-px bg-black/5 dark:bg-white/10 my-1" />
        <ContextItem
          icon={LayoutDashboard}
          label="7 Sagas Comic"
          onClick={() => router.push("/")}
        />
        <ContextItem
          icon={Search}
          label="Search Shelves"
          shortcut="⌘K"
          onClick={() => router.push("/search")}
        />
        <ContextItem
          icon={ArrowRight}
          label="Premiere"
          onClick={() => router.push("/#premiere")}
        />
        {festivalsEnabled() && (
          <ContextItem
            icon={Compass}
            label="Worldwide Festivals Map"
            onClick={() => router.push("/festivals")}
          />
        )}
        {bookBankEnabled() && (
          <ContextItem
            icon={BookOpen}
            label="Free Book Bank"
            onClick={() => router.push("/library")}
          />
        )}
        {directoryEnabled() && (
          <ContextItem
            icon={Users}
            label="Author Directory & Swaps"
            onClick={() => router.push("/directory")}
          />
        )}
        {linkerEnabled() && (
          <ContextItem
            icon={Cpu}
            label="Linker"
            onClick={() => router.push("/linker")}
          />
        )}
        <ContextItem
          icon={ArrowRight}
          label="Library"
          onClick={() => router.push("/library")}
        />
        <ContextItem
          icon={ArrowRight}
          label="Read Netherfiend Free"
          onClick={() => router.push("/read/netherfiend")}
        />

        <div className="h-px bg-black/5 dark:bg-white/10 my-1" />
        
        <ContextItem
          icon={Shield}
          label="Support Uplink"
          onClick={() => window.open("mailto:hello@loyalties.space")}
        />

        <div className="h-px bg-black/5 dark:bg-white/10 my-1" />

        <ContextItem
          icon={Minimize2}
          label="Close Menu"
          onClick={() => setIsVisible(false)}
        />
      </div>
    </div>
  );
}

function ContextItem({
  icon: Icon,
  label,
  shortcut,
  onClick,
  destructive,
}: {
  icon: LucideIcon;
  label: string;
  shortcut?: string;
  onClick: () => void;
  destructive?: boolean;
}: {
  icon: LucideIcon;
  label: string;
  shortcut?: string;
  onClick: () => void;
  destructive?: boolean;
}) {
  const { play } = useSfx();

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        play("click");
        onClick();
      }}
      onMouseEnter={() => play("hover")}
      className={cn(
        "group flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs transition-colors select-none font-mono",
        destructive
          ? "text-amber-600 dark:text-[#ff8800] hover:bg-amber-500/15 hover:text-amber-700 dark:hover:text-[#ffaa00]"
          : "text-slate-700 dark:text-cyan-100 hover:bg-sky-500/15 hover:text-sky-700 dark:hover:text-sky-300"
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5" />
        <span>{label}</span>
      </div>
      {shortcut && (
        <span className="text-[9px] text-slate-400 dark:text-cyan-400/60 group-hover:text-sky-600 dark:group-hover:text-cyan-300">
          {shortcut}
        </span>
      )}
    </button>
  );
}