"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { 
  Activity, Users, Crown, ShieldAlert, LogOut, 
  FileText, Zap, Menu, X, Radar, Terminal, 
  Globe, Fingerprint, Coins
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useSfx } from "@/hooks/use-sfx";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";

// 🚀 TACTICAL RENAMING: Routes stay the same, but the lore is elevated.
const NAV_ITEMS = [
  { label: "COMMAND CORE", href: "/dashboard", icon: Terminal },
  { label: "SYNDICATE", href: "/hit-list", icon: Globe },
  { label: "INTEL HUB", href: "/referrals", icon: Radar },
  { label: "DOSSIER", href: "/dossier", icon: Fingerprint },
  { label: "OVERSEER", href: "/overseer", icon: Crown, vip: true },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, loading, isAdmin, isVIP } = useAuth();
  const { play } = useSfx();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [creditPulse, setCreditPulse] = useState(false);

  const credits = userData?.wallet?.credits ?? 0;
  const rank = userData?.membership?.tier === "sovereign" ? "SOVEREIGN" : 
               userData?.membership?.tier === "member" ? "FOUNDER" : "OPERATOR";

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    play("off");
    toast.loading("SEVERING SECURE LINK...", { duration: 1800 });
    await signOut(auth);
    router.push("/");
  };

  useEffect(() => {
    if (credits > 0) {
      setCreditPulse(true);
      const t = setTimeout(() => setCreditPulse(false), 800);
      return () => clearTimeout(t);
    }
  }, [credits]);

  // 🛡️ DEMO BYPASS: Check if it's a demo page before redirecting guests
  useEffect(() => {
    const isDemoPage = pathname?.endsWith("/demo") || pathname?.includes("/demo");

    if (!loading && !userData && !isDemoPage) {
      router.push("/auth/login");
    }
  }, [userData, loading, router, pathname]);

  if (loading) return null;

  const visibleNavItems = NAV_ITEMS.filter(item => !item.vip || isVIP || isAdmin);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative flex flex-col selection:bg-cyan-900 selection:text-white font-sans">
      
      {/* IMMERSIVE BACKGROUND GRID */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/10 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.05),transparent_60%)]" />
      </div>

      {/* 📡 TACTICAL COMMAND BRIDGE HEADER */}
      <header className="fixed top-0 left-0 right-0 z-[400] h-20 bg-black/80 backdrop-blur-2xl border-b border-cyan-900/40 shadow-[0_10px_40px_-10px_rgba(6,182,212,0.15)]">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-50" />
        
        <div className="max-w-[1920px] mx-auto h-full px-4 lg:px-8 flex items-center justify-between relative">

          {/* LEFT: LOGO + CLEARANCE LEVEL */}
          <div className="flex items-center gap-4 md:gap-6">
            <MagneticWrapper strength={0.6}>
              <Link href="/dashboard" onClick={() => play("click")} className="group flex items-center gap-3">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <div className="absolute inset-0 bg-cyan-600/10 rounded-xl group-hover:scale-110 transition-transform duration-500" />
                  <div className="relative w-8 h-8 border border-cyan-600 rounded-lg flex items-center justify-center bg-cyan-950/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    <Zap className="w-4 h-4 text-cyan-400 group-hover:text-white transition-colors" />
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className="font-black text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors leading-none mb-1">LOYALTIES</div>
                  <div className="text-[8px] font-mono text-cyan-600 tracking-[0.4em] uppercase leading-none">SECURE EDGE INFRASTRUCTURE</div>
                </div>
              </Link>
            </MagneticWrapper>

            {/* CLEARANCE BADGE */}
            {userData && (
              <div className="hidden xl:flex items-center gap-2 px-3 py-1 bg-cyan-950/20 border border-cyan-900/50 rounded-md text-[9px] font-mono uppercase tracking-widest text-cyan-400">
                <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                CLEARANCE: {rank}
              </div>
            )}
          </div>

          {/* CENTER: HUD NAV NODES */}
          {userData && (
            <nav className="hidden lg:flex items-center gap-2 h-full">
              {visibleNavItems.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <MagneticWrapper key={item.href} strength={0.3}>
                    <Link
                      href={item.href}
                      onClick={() => play("click")}
                      className={cn(
                        "group relative flex items-center gap-2 px-4 h-full text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-300",
                        isActive 
                          ? "text-cyan-400" 
                          : "text-neutral-500 hover:text-white"
                      )}
                    >
                      <item.icon size={14} className={cn("transition-transform duration-300", isActive && "scale-110 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]")} />
                      <span>{item.label}</span>
                      
                      {/* Active Underline Glow */}
                      {isActive && (
                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-500 shadow-[0_-2px_10px_rgba(6,182,212,0.8)]" />
                      )}
                    </Link>
                  </MagneticWrapper>
                );
              })}
            </nav>
          )}

          {/* RIGHT: LIVE PLAYER HUD */}
          <div className="flex items-center gap-3 md:gap-5 h-full">
            
            {/* NETWORK CREDITS (Only show if logged in) */}
            {userData && (
              <div className={cn(
                "flex items-center gap-2.5 bg-black border px-3 h-9 rounded-lg font-mono transition-all",
                creditPulse ? "scale-105 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]" : "border-cyan-900/50 hover:border-cyan-700"
              )}>
                <Coins size={12} className="text-cyan-600" />
                <span className="font-black text-sm text-cyan-400 tabular-nums tracking-tighter">{credits.toLocaleString()}</span>
                <span className="text-cyan-700 text-[9px] uppercase tracking-widest hidden sm:block">CR</span>
              </div>
            )}

            {/* ADMIN OVERRIDE INDICATOR */}
            {isAdmin && (
              <Link
                href="/overseer"
                className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg bg-purple-950/30 border border-purple-600/50 hover:bg-purple-600 transition-all text-purple-400 hover:text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]"
              >
                <ShieldAlert size={16} />
              </Link>
            )}

            {/* SEVER LINK (LOGOUT) */}
            {userData && (
              <div className="hidden sm:flex items-center pl-4 border-l border-white/10 h-10">
                <MagneticWrapper>
                  <button
                    onClick={handleLogout}
                    className="group relative h-9 px-3 flex items-center justify-center gap-2 rounded-lg border border-red-900/50 bg-red-950/20 hover:bg-red-600 hover:border-red-500 hover:text-black text-red-500 transition-all font-black text-[10px] uppercase tracking-widest"
                    title="Sever Connection"
                  >
                    <LogOut size={12} className="transition-colors" />
                    <span className="hidden xl:block">Sever</span>
                  </button>
                </MagneticWrapper>
              </div>
            )}

            {/* MOBILE TERMINAL MENU BUTTON */}
            {userData && (
              <button 
                onClick={() => { setMobileMenuOpen(!mobileMenuOpen); play("click"); }}
                className="lg:hidden h-10 w-10 flex items-center justify-center border border-cyan-900/50 bg-cyan-950/20 rounded-xl hover:bg-cyan-900/50 transition-all text-cyan-400"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            )}

            {/* GUEST MODE: RETURN TO HQ */}
            {!userData && (
              <Link 
                href="/"
                className="flex items-center justify-center px-5 h-10 rounded-xl bg-cyan-950/30 border border-cyan-900/50 text-cyan-400 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-cyan-900 hover:text-white transition-colors"
              >
                Return to HQ
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* 📱 MOBILE TERMINAL MENU (Full Screen Overlay) */}
      {mobileMenuOpen && userData && (
        <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex flex-col pt-24 lg:hidden animate-in fade-in slide-in-from-top-10 duration-300">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
          
          <div className="flex-1 flex flex-col px-6 gap-2 relative z-10">
            <span className="text-[10px] font-mono text-cyan-600 uppercase tracking-[0.3em] mb-4 border-b border-cyan-900/30 pb-2">Terminal Navigation</span>
            
            {visibleNavItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => { setMobileMenuOpen(false); play("click"); }}
                  className={cn(
                    "flex items-center gap-4 text-sm font-black tracking-[0.2em] py-5 px-4 w-full transition-all uppercase rounded-xl border",
                    isActive 
                      ? "bg-cyan-950/40 text-cyan-400 border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)]" 
                      : "bg-black border-white/5 text-neutral-400 hover:text-cyan-300 hover:border-cyan-900/50"
                  )}
                >
                  <item.icon size={20} className={cn(isActive ? "text-cyan-400" : "text-neutral-500")} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="p-6 relative z-10 border-t border-white/5 bg-black/50 mt-auto">
            <button onClick={handleLogout} className="w-full py-5 bg-red-950/20 border border-red-900/50 text-red-500 hover:bg-red-600 hover:text-black transition-all rounded-xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3">
              <LogOut size={16} /> Sever Secure Link
            </button>
          </div>
        </div>
      )}

      {/* 🖥️ MAIN CONTENT AREA */}
      <main className="flex-1 pt-20 relative overflow-x-hidden min-h-screen">
        <div className="w-full h-full">
          {children}
        </div>
      </main>
    </div>
  );
}