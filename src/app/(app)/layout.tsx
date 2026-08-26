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
      <div className="flex flex-col h-screen items-center justify-center bg-[#08090e] font-sans selection:bg-indigo-600">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center max-w-sm w-full p-8 border border-white/10 bg-[#0e121b]/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-500/10">
          {isRedirecting ? (
            <>
              <ShieldAlert className="h-10 w-10 text-rose-500 mb-4 animate-pulse" />
              <div className="text-white font-display text-sm font-bold tracking-tight mb-1">Authenticating</div>
              <div className="text-slate-400 text-xs text-center">Redirecting to secure login...</div>
            </>
          ) : (
            <>
              <div className="relative mb-6">
                <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex items-center justify-center text-indigo-400">
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
              </div>
              <div className="flex items-center gap-2 text-white font-display text-sm font-bold mb-1">
                <span>Booting Empire Core</span>
              </div>
              <div className="text-slate-400 text-xs font-mono">Syncing digital assets...</div>
              
              <div className="w-full h-1.5 bg-white/5 rounded-full mt-6 overflow-hidden border border-white/5">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-3/4 animate-[pulse_1.5s_ease-in-out_infinite]" />
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08090e] text-slate-100 font-sans overflow-hidden selection:bg-indigo-600 selection:text-white relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-indigo-600/5 blur-[140px]" />
      </div>
      
      <div className="relative z-10 w-full h-full">
         {children}
      </div>
    </div>
  );
}