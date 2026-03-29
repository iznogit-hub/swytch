"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { Loader2 } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, loading } = useAuth();

  // 🛡️ AUTH GUARD: Redirect unauthorized users
  useEffect(() => {
    const isDemoPage = pathname?.endsWith("/demo") || pathname?.includes("/demo");
    if (!loading && !userData && !isDemoPage) {
      router.push("/auth/login");
    }
  }, [userData, loading, router, pathname]);

  // ⏳ GLOBAL LOADING STATE
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black font-mono text-zinc-500 text-xs tracking-widest uppercase">
        <Loader2 className="mr-3 h-5 w-5 animate-spin text-zinc-400" /> Securing Connection...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-zinc-400 font-sans overflow-hidden selection:bg-zinc-800 selection:text-white">
      {/* 🌐 GLOBAL ATMOSPHERE */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('/noise.png')] mix-blend-overlay" />
      
      {/* 🖥️ APPLICATION INJECTION POINT */}
      <div className="relative z-10 w-full h-full">
         {children}
      </div>
    </div>
  );
}