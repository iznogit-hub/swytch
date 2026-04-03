"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { Loader2, ShieldAlert, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

// Define routes that DO NOT require authentication
const PUBLIC_ROUTES = ["/", "/auth/login", "/auth/signup"];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, loading } = useAuth();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Helper to check if current path is a demo or public route
  const isPublicAccess = 
    PUBLIC_ROUTES.includes(pathname || "") || 
    pathname?.includes("/demo");

  // 🛡️ AUTH GUARD: Bulletproof redirect logic
  useEffect(() => {
    if (!loading && !userData && !isPublicAccess) {
      setIsRedirecting(true);
      router.push("/auth/login");
    }
  }, [userData, loading, router, pathname, isPublicAccess]);

  // ⏳ GLOBAL LOADING OR REDIRECTING STATE
  if (loading || isRedirecting) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-[#050505] font-mono selection:bg-cyan-500/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_50%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center max-w-sm w-full p-8 border border-white/5 bg-black/50 backdrop-blur-md rounded-3xl shadow-2xl shadow-cyan-500/10">
          {isRedirecting ? (
            <>
              <ShieldAlert className="h-10 w-10 text-red-500 mb-6 animate-pulse" />
              <div className="text-red-500 text-xs font-black tracking-widest uppercase mb-2">Access Denied</div>
              <div className="text-zinc-500 text-[10px] uppercase tracking-wider text-center">Rerouting to secure terminal...</div>
            </>
          ) : (
            <>
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-cyan-500 blur-[20px] opacity-20 rounded-full animate-pulse" />
                <Terminal className="h-10 w-10 text-cyan-400 relative z-10" />
              </div>
              <div className="flex items-center gap-3 text-cyan-400 text-xs font-black tracking-widest uppercase mb-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Booting Empire Core
              </div>
              <div className="text-zinc-500 text-[10px] uppercase tracking-wider">Establishing secure connection...</div>
              
              {/* Fake progress bar for aesthetic */}
              <div className="w-full h-1 bg-white/5 rounded-full mt-6 overflow-hidden">
                <div className="h-full bg-cyan-500 w-2/3 animate-[pulse_2s_ease-in-out_infinite]" />
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // 🖥️ PROTECTED APPLICATION RENDER
  // If we reach here, the user is either authenticated OR on a public/demo page.
  return (
    <div className="min-h-screen bg-black text-zinc-400 font-sans overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-100 relative">
      
      {/* 🌐 GLOBAL ATMOSPHERE & TEXTURES */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* TV Static / Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] mix-blend-overlay" />
        {/* Subtle top ambient glow so the black isn't completely flat */}
        <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-white/[0.02] to-transparent" />
      </div>
      
      {/* 🖥️ APPLICATION INJECTION POINT */}
      <div className="relative z-10 w-full h-full">
         {children}
      </div>
    </div>
  );
}