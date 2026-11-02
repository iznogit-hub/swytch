"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { User, Library, Link2, Boxes, ShoppingBag, LogOut, LogIn, Sparkles } from "lucide-react";
import { useSession, authClient } from "@/lib/auth-client";
import { useSfx } from "@/hooks/use-sfx";

export function AccountMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const { play } = useSfx();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const user = session?.user;
  const isGuest = user?.isGuest ?? !user;
  const displayName = user?.name || (user?.email ? user.email.split("@")[0] : "Sovereign Reader");
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="relative" ref={menuRef}>
      {/* Native Pill Account Trigger */}
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => {
          play("click");
          setOpen((v) => !v);
        }}
        className="flex items-center gap-2 p-1.5 pr-3 rounded-full backdrop-blur-2xl bg-[#fbf9f4]/88 dark:bg-[#09090b]/88 border border-white/80 dark:border-white/15 text-[#1c2321] dark:text-white shadow-sm hover:border-sky-400/50 transition-all duration-200 cursor-pointer active:scale-95"
      >
        <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 text-white dark:text-black font-black text-xs shadow-[0_2px_10px_rgba(56,189,248,0.4)]">
          {initial}
          <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-sky-400 border border-white dark:border-black shadow-[0_0_6px_#38bdf8]" />
        </span>
        <span className="text-xs font-semibold text-[#1c2321] dark:text-slate-200 max-w-[90px] truncate hidden sm:inline">
          {displayName}
        </span>
      </button>

      {/* Native Frosted Glass Dropdown Card */}
      {open && (
        <div
          role="menu"
          aria-label="Account options"
          className="absolute right-0 mt-2 w-64 p-2 rounded-2xl apple-glass border border-white/80 dark:border-white/15 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150 text-[#1c2321] dark:text-white"
        >
          {/* User Profile Mini Header */}
          <div className="p-3 mb-1 rounded-xl bg-slate-900/5 dark:bg-white/5 border border-black/5 dark:border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-500 text-white dark:text-black font-black text-sm shadow-[0_2px_10px_rgba(56,189,248,0.4)]">
                {initial}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-[#1c2321] dark:text-white truncate">{displayName}</span>
                <span className="text-[10px] text-sky-600 dark:text-sky-300 flex items-center gap-1 font-mono">
                  {isGuest ? (
                    <>
                      <Sparkles className="w-2.5 h-2.5 text-[#d97706] dark:text-[#ff9b21]" /> <span className="text-[#d97706] dark:text-[#ff9b21]">Guest Mode</span>
                    </>
                  ) : (
                    user?.email
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Menu Rows */}
          <div className="space-y-0.5">
            <Link
              href="/library"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[var(--color-text-muted,#475569)] hover:text-[var(--color-text-primary,#0a0f1d)] hover:bg-[var(--wash-blue,rgba(2,132,199,0.1))] transition-colors"
            >
              <Library className="w-4 h-4 text-[var(--color-primary,#0284c7)]" />
              <span>Your Library & Audio</span>
            </Link>

            <Link
              href="/linker"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[var(--color-text-muted,#475569)] hover:text-[var(--color-text-primary,#0a0f1d)] hover:bg-[var(--wash-blue,rgba(2,132,199,0.1))] transition-colors"
            >
              <Link2 className="w-4 h-4 text-[var(--color-primary,#0284c7)]" />
              <span>Linker Syndicate Network</span>
            </Link>

            <Link
              href="/modules"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[var(--color-text-muted,#475569)] hover:text-[var(--color-text-primary,#0a0f1d)] hover:bg-[var(--wash-blue,rgba(2,132,199,0.1))] transition-colors"
            >
              <Boxes className="w-4 h-4 text-[var(--color-primary,#0284c7)]" />
              <span>Author Modules & Desks</span>
            </Link>

            <Link
              href="/cart"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[var(--color-text-muted,#475569)] hover:text-[var(--color-text-primary,#0a0f1d)] hover:bg-[var(--wash-blue,rgba(2,132,199,0.1))] transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[var(--color-primary,#0284c7)]" />
              <span>Cart & Checkout</span>
            </Link>
          </div>

          <div className="my-1 border-t border-[var(--color-border-glass,rgba(2,132,199,0.15))]" />

          {/* Sign In / Sign Out Action */}
          {user && !isGuest ? (
            <button
              type="button"
              onClick={() => {
                play("click");
                authClient.signOut();
                setOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors text-left cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign out</span>
            </button>
          ) : (
            <Link
              href="/sign-in"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-sky-600 dark:text-sky-300 hover:bg-sky-500/10 transition-colors text-left"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign in with Email</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
