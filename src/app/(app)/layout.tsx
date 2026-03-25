"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { 
  Crown, ShieldAlert, LogOut, 
  Menu, X, Users, Wallet, 
  LayoutDashboard, UserCog, Settings,
  Zap, Star
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useSfx } from "@/hooks/use-sfx";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";

// 🚀 CLEAN, PROFESSIONAL NAVIGATION
const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Community", href: "/hit-list", icon: Users },
  { label: "Referrals", href: "/referrals", icon: Star },
  { label: "Account", href: "/dossier", icon: UserCog },
  { label: "Admin Portal", href: "/overseer", icon: Crown, vip: true },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, loading, isAdmin, isVIP } = useAuth();
  const { play } = useSfx();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [creditPulse, setCreditPulse] = useState(false);

  const credits = userData?.wallet?.credits ?? 0;
  const rank = userData?.membership?.tier === "sovereign" ? "Premium" : 
               userData?.membership?.tier === "member" ? "Founder" : "Member";

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    play("off");
    toast.loading("Logging out safely...", { duration: 1800 });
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
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 overflow-hidden relative flex flex-col selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      
      {/* IMMERSIVE CLEAN BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-50/50 blur-[100px] rounded-full mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-50/50 blur-[100px] rounded-full mix-blend-multiply" />
      </div>

      {/* 📡 HEADER */}
      <header className="fixed top-0 left-0 right-0 z-[400] h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm transition-all">
        
        <div className="max-w-[1920px] mx-auto h-full px-4 lg:px-8 flex items-center justify-between relative">

          {/* LEFT: LOGO + TIER */}
          <div className="flex items-center gap-4 md:gap-6">
            <MagneticWrapper strength={0.4}>
              <Link href="/dashboard" onClick={() => play("click")} className="group flex items-center gap-3">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <div className="absolute inset-0 bg-indigo-100 rounded-xl group-hover:scale-105 transition-transform duration-500" />
                  <div className="relative w-8 h-8 border border-indigo-200 rounded-lg flex items-center justify-center bg-white shadow-sm">
                    <Zap className="w-4 h-4 text-indigo-600 group-hover:text-orange-500 transition-colors" />
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors leading-none mb-1">LOYALTIES</div>
                  <div className="text-[9px] font-bold text-slate-500 tracking-wider uppercase leading-none">Business Growth</div>
                </div>
              </Link>
            </MagneticWrapper>

            {/* STATUS BADGE */}
            {userData && (
              <div className="hidden xl:flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-600 shadow-sm">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Status: {rank}
              </div>
            )}
          </div>

          {/* CENTER: NAVIGATION */}
          {userData && (
            <nav className="hidden lg:flex items-center gap-2 h-full">
              {visibleNavItems.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <MagneticWrapper key={item.href} strength={0.2}>
                    <Link
                      href={item.href}
                      onClick={() => play("click")}
                      className={cn(
                        "group relative flex items-center gap-2 px-5 h-full text-xs font-bold uppercase tracking-wider transition-all duration-300",
                        isActive 
                          ? "text-indigo-700" 
                          : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                      )}
                    >
                      <item.icon size={16} className={cn("transition-transform duration-300", isActive && "scale-110")} />
                      <span>{item.label}</span>
                      
                      {/* Active Underline */}
                      {isActive && (
                        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-indigo-600 rounded-t-full shadow-sm" />
                      )}
                    </Link>
                  </MagneticWrapper>
                );
              })}
            </nav>
          )}

          {/* RIGHT: ACTION BUTTONS */}
          <div className="flex items-center gap-3 md:gap-4 h-full">
            
            {/* WALLET (Only show if logged in) */}
            {userData && (
              <div className={cn(
                "flex items-center gap-2 bg-white border px-3 py-1.5 rounded-xl font-sans transition-all shadow-sm",
                creditPulse ? "scale-105 border-indigo-400 shadow-md shadow-indigo-600/10" : "border-slate-200 hover:border-indigo-300"
              )}>
                <Wallet size={14} className="text-indigo-600" />
                <span className="font-extrabold text-sm text-slate-800 tabular-nums">{credits.toLocaleString()}</span>
                <span className="text-slate-500 font-bold text-[10px] uppercase tracking-widest hidden sm:block">CR</span>
              </div>
            )}

            {/* ADMIN OVERRIDE INDICATOR (Mobile Only) */}
            {isAdmin && (
              <Link
                href="/overseer"
                className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 border border-orange-200 hover:bg-orange-100 transition-all text-orange-600 shadow-sm"
              >
                <ShieldAlert size={18} />
              </Link>
            )}

            {/* LOGOUT BUTTON */}
            {userData && (
              <div className="hidden sm:flex items-center pl-4 border-l border-slate-200 h-10">
                <MagneticWrapper>
                  <button
                    onClick={handleLogout}
                    className="group relative h-10 px-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-red-200 hover:text-red-600 text-slate-500 transition-all font-bold text-xs uppercase tracking-wider shadow-sm"
                    title="Logout"
                  >
                    <LogOut size={14} className="transition-colors" />
                    <span className="hidden xl:block">Logout</span>
                  </button>
                </MagneticWrapper>
              </div>
            )}

            {/* MOBILE MENU BUTTON */}
            {userData && (
              <button 
                onClick={() => { setMobileMenuOpen(!mobileMenuOpen); play("click"); }}
                className="lg:hidden h-10 w-10 flex items-center justify-center border border-slate-200 bg-white rounded-xl hover:bg-slate-50 transition-all text-slate-700 shadow-sm"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            )}

            {/* GUEST MODE: RETURN HOME */}
            {!userData && (
              <Link 
                href="/"
                className="flex items-center justify-center px-6 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider hover:bg-indigo-600 hover:text-white transition-colors shadow-sm"
              >
                Return to Home
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* 📱 MOBILE NAVIGATION MENU */}
      {mobileMenuOpen && userData && (
        <div className="fixed inset-0 z-[300] bg-white/95 backdrop-blur-xl flex flex-col pt-24 lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          
          <div className="flex-1 flex flex-col px-6 gap-3 relative z-10">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-200 pb-2">Menu</span>
            
            {visibleNavItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => { setMobileMenuOpen(false); play("click"); }}
                  className={cn(
                    "flex items-center gap-4 text-sm font-bold tracking-wider py-5 px-5 w-full transition-all uppercase rounded-2xl border",
                    isActive 
                      ? "bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm" 
                      : "bg-white border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-100"
                  )}
                >
                  <item.icon size={20} className={cn(isActive ? "text-indigo-600" : "text-slate-400")} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="p-6 relative z-10 border-t border-slate-200 bg-slate-50 mt-auto">
            <button onClick={handleLogout} className="w-full py-5 bg-white border border-slate-200 text-red-500 hover:bg-red-50 hover:border-red-200 transition-all rounded-2xl font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-3 shadow-sm">
              <LogOut size={16} /> Logout Securely
            </button>
          </div>
        </div>
      )}

      {/* 🖥️ MAIN PAGE CONTENT */}
      <main className="flex-1 pt-20 relative overflow-x-hidden min-h-screen">
        <div className="w-full h-full">
          {children}
        </div>
      </main>
    </div>
  );
}