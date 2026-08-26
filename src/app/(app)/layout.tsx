"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { Loader2, ShieldAlert, Terminal, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

// Define routes that DO NOT require authentication
const PUBLIC_ROUTES = ["/", "/auth/login", "/auth/signup", "/dashboard", "/advisor"];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, loading } = useAuth();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Helper to check if current path is a demo, public route, or guest accessible
  const isPublicAccess = 
    PUBLIC_ROUTES.includes(pathname || "") || 
    pathname?.includes("/demo") ||
    pathname?.startsWith("/vip/") ||
    pathname?.startsWith("/niche/");

  // 🛡️ AUTH GUARD (Only protects admin/sensitive pages like /overseer for unauthenticated guests)
  useEffect(() => {
    if (!loading && !userData && !isPublicAccess) {
      setIsRedirecting(true);
      router.push("/auth/login");
    }
  }, [userData, loading, router, pathname, isPublicAccess]);

  // ⏳ GLOBAL LOADING OR REDIRECTING STATE
  if (loading || isRedirecting) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-[#050508] font-sans selection:bg-[#ccff00] selection:text-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.06)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center max-w-sm w-full p-8 border border-white/10 bg-[#09090f]/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-[#bbf246]/5">
          {isRedirecting ? (
            <>
              <ShieldAlert className="h-10 w-10 text-rose-500 mb-4 animate-pulse" />
              <div className="text-white font-display text-sm font-bold tracking-tight mb-1">Authenticating</div>
              <div className="text-slate-400 text-xs text-center">Redirecting to secure login...</div>
            </>
          ) : (
            <>
              <div className="relative mb-6">
                <div className="w-14 h-14 bg-[#bbf246]/10 border border-[#bbf246]/30 rounded-2xl flex items-center justify-center text-[#bbf246] shadow-[0_0_15px_rgba(204,255,0,0.15)]">
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-white font-display text-sm font-bold mb-1">
                <span>Booting Exorrhiza Core</span>
              </div>
              <div className="text-slate-400 text-xs font-mono">Syncing digital assets...</div>
              
              <div className="w-full h-1.5 bg-white/5 rounded-full mt-6 overflow-hidden border border-white/5">
                <div className="h-full bg-[#bbf246] w-3/4 animate-[pulse_1.5s_ease-in-out_infinite] shadow-[0_0_10px_rgba(204,255,0,0.5)]" />
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050508] text-slate-100 font-sans overflow-hidden selection:bg-[#ccff00] selection:text-black relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-[#ccff00]/5 blur-[140px]" />
      </div>
      
      <div className="relative z-10 w-full h-full">
         {children}
      </div>
    </div>
  );
}