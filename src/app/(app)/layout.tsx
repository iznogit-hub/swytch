"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { 
  Activity, Crosshair, Users, ShoppingCart, 
  Crown, ShieldAlert, LogOut, FileText, Zap, Menu, X
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useSfx } from "@/hooks/use-sfx";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";

const NAV_ITEMS = [
  { label: "HOME", href: "/dashboard", icon: Activity },
  { label: "NETWORK", href: "/hit-list", icon: Crosshair },
  { label: "EXPAND", href: "/referrals", icon: Users },
  { label: "PROFILE", href: "/dossier", icon: FileText },
  { label: "STORE", href: "/store", icon: ShoppingCart },
  { label: "DOMINATE", href: "/council", icon: Crown, vip: true },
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
               userData?.membership?.tier === "member" ? "ELITE" : "OPERATIVE";

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    play("off");
    toast.loading("SEVERING NEURAL LINK...", { duration: 1800 });
    await signOut(auth);
    router.push("/");
  };

  // Pulse credits when they change (gamified feedback)
  useEffect(() => {
    if (credits > 0) {
      setCreditPulse(true);
      const t = setTimeout(() => setCreditPulse(false), 800);
      return () => clearTimeout(t);
    }
  }, [credits]);

  useEffect(() => {
    if (!loading && !userData) {
      router.push("/auth/login");
    }
  }, [userData, loading, router]);

  if (loading) return null;

  const visibleNavItems = NAV_ITEMS.filter(item => !item.vip || isVIP);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative flex flex-col selection:bg-red-900 selection:text-white font-sans">
      
      {/* IMMERSIVE BACKGROUND GRID + SUBTLE MATRIX GLOW */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(185,28,28,0.15),transparent_60%)]" />
      </div>

      {/* TACTICAL COMMAND BRIDGE HEADER (z-[400] keeps it above the mobile menu) */}
      <header className="fixed top-0 left-0 right-0 z-[400] h-20 bg-black/95 backdrop-blur-3xl border-b border-red-900/50 shadow-[0_10px_30px_-10px_rgba(185,28,28,0.6)]">
        <div className="max-w-[1920px] mx-auto h-full px-6 lg:px-10 flex items-center justify-between relative">

          {/* LEFT: NEURAL LOGO + RANK */}
          <div className="flex items-center gap-4">
            <MagneticWrapper strength={0.6}>
              <Link href="/dashboard" onClick={() => play("click")} className="group flex items-center gap-3">
                <div className="relative w-11 h-11 flex items-center justify-center">
                  <div className="absolute inset-0 bg-red-600/10 rounded-2xl group-hover:scale-110 transition-transform duration-500" />
                  <div className="relative w-9 h-9 border-2 border-red-600 rounded-xl flex items-center justify-center">
                    <Zap className="w-5 h-5 text-red-500 group-hover:rotate-12 transition-transform" />
                  </div>
                </div>
                <div>
                  <div className="font-black text-2xl tracking-[-2px] text-white group-hover:text-red-400 transition-colors">LOYALTIES</div>
                  <div className="text-[9px] font-mono -mt-1 text-red-600/70 tracking-[3px]">LAUNCH TODAY</div>
                </div>
              </Link>
            </MagneticWrapper>

            {/* OPERATIVE RANK BADGE */}
            <div className="hidden md:flex items-center gap-2 px-4 py-1 bg-black border border-red-900/50 rounded-full text-xs font-mono uppercase tracking-widest text-red-400">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              {rank} • LV.{userData?.reputation?.successfulDeployments || "01"}
            </div>
          </div>

          {/* CENTER: HOLOGRAPHIC NAV NODES */}
          <nav className="hidden md:flex items-center gap-2 bg-black/70 border border-red-900/30 px-3 py-1.5 rounded-3xl backdrop-blur-2xl shadow-inner">
            {visibleNavItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <MagneticWrapper key={item.href} strength={0.4}>
                  <Link
                    href={item.href}
                    onClick={() => play("click")}
                    className={cn(
                      "group relative flex items-center gap-3 px-7 h-11 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all duration-300",
                      isActive 
                        ? "bg-red-600 text-white shadow-[0_0_25px_rgba(185,28,28,0.7)]" 
                        : "text-neutral-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {/* SCANLINE ON ACTIVE */}
                    {isActive && (
                      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[scan_1.8s_linear_infinite]" />
                      </div>
                    )}

                    <item.icon size={19} className={cn("transition-transform", isActive && "scale-110")} />
                    <span>{item.label}</span>

                    {/* TARGET RETICLE WHEN ACTIVE */}
                    {isActive && (
                      <div className="absolute -inset-[3px] border border-red-400/60 rounded-[18px] pointer-events-none animate-[ping_2s_ease-out_infinite]" />
                    )}
                  </Link>
                </MagneticWrapper>
              );
            })}
          </nav>

          {/* RIGHT: LIVE PLAYER HUD */}
          <div className="flex items-center gap-5">
            
            {/* CREDIT TERMINAL */}
            <div className={cn(
              "hidden md:flex items-center gap-3 bg-neutral-950 border border-red-900/40 px-5 h-11 rounded-2xl font-mono text-sm transition-all",
              creditPulse && "scale-105 border-red-400 shadow-[0_0_20px_rgba(185,28,28,0.4)]"
            )}>
              <span className="text-red-500">CR</span>
              <span className="font-black text-xl text-white tabular-nums tracking-tighter">{credits.toLocaleString()}</span>
            </div>

            {/* ADMIN / VIP INDICATOR */}
            {isAdmin && (
              <MagneticWrapper>
                <Link
                  href="/overseer"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-950/50 border border-purple-600/50 hover:bg-purple-600/80 transition-all"
                >
                  <ShieldAlert size={19} className="text-purple-400" />
                </Link>
              </MagneticWrapper>
            )}

            {/* AVATAR + LOGOUT */}
            <div className="flex items-center gap-3">
              <div className="hidden md:block text-right">
                <div className="text-xs text-neutral-400 font-mono">OPERATIVE</div>
                <div className="text-sm font-bold text-white">{userData?.username}</div>
              </div>

              <MagneticWrapper>
                <button
                  onClick={handleLogout}
                  className="group relative h-11 w-11 flex items-center justify-center rounded-2xl border border-red-900/70 bg-red-950/30 hover:bg-red-900 hover:border-red-600 transition-all overflow-hidden"
                >
                  <LogOut size={19} className="text-red-500 group-hover:text-white transition-colors" />
                  <div className="absolute inset-0 bg-red-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                </button>
              </MagneticWrapper>
            </div>

            {/* MOBILE HAMBURGER */}
            <button 
              onClick={() => { setMobileMenuOpen(!mobileMenuOpen); play("click"); }}
              className="md:hidden h-11 w-11 flex items-center justify-center border border-red-900/50 rounded-2xl hover:bg-red-950 transition-all"
            >
              {mobileMenuOpen ? <X size={22} className="text-red-500" /> : <Menu size={22} className="text-red-500" />}
            </button>
          </div>
        </div>

        {/* SUBTLE BOTTOM GLOW LINE */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600 to-transparent" />
      </header>

      {/* MOBILE FULL-SCREEN MENU (z-[300] ensures the header X stays clickable) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-3xl flex flex-col pt-24 md:hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
            {visibleNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => { setMobileMenuOpen(false); play("click"); }}
                className={cn(
                  "flex flex-col items-center text-2xl font-black tracking-widest py-6 w-full border-b border-red-900/30 transition-colors",
                  pathname === item.href ? "text-red-500" : "text-white hover:text-red-400"
                )}
              >
                <item.icon size={32} className="mb-3" />
                {item.label}
              </Link>
            ))}
          </div>
          <div className="p-6 border-t border-red-900/50 mb-6">
            <button onClick={handleLogout} className="w-full py-6 bg-red-950/30 border border-red-900 text-red-500 hover:bg-red-900 hover:text-white transition-all rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3">
              <LogOut size={20} /> SEVER LINK
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 pt-20 relative overflow-x-hidden min-h-screen">
        <div className="max-w-[1920px] mx-auto px-4 lg:px-10 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}