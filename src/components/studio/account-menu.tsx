"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { User, Library, Link2, Ticket, ShoppingBag, LogOut, LogIn, Sparkles } from "lucide-react";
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
        className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-slate-900/70 hover:bg-slate-800/80 border border-sky-400/25 transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
      >
        <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white font-black text-xs shadow-[0_0_10px_rgba(56,189,248,0.4)]">
          {initial}
          <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 border border-slate-900" />
        </span>
        <span className="text-xs font-semibold text-slate-200 max-w-[90px] truncate hidden sm:inline">
          {displayName}
        </span>
      </button>

      {/* Native macOS/iOS Frosted Glass Dropdown Card */}
      {open && (
        <div
          role="menu"
          aria-label="Account options"
          className="absolute right-0 mt-2 w-64 p-2 rounded-2xl bg-gradient-to-b from-[#0a1f3d] to-[#071326] border border-sky-400/30 shadow-[0_16px_40px_rgba(3,11,23,0.7)] backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          {/* User Profile Mini Header */}
          <div className="p-3 mb-1 rounded-xl bg-slate-950/40 border border-sky-500/15">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-white font-black text-sm shadow">
                {initial}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-white truncate">{displayName}</span>
                <span className="text-[10px] text-sky-300 flex items-center gap-1 font-mono">
                  {isGuest ? (
                    <>
                      <Sparkles className="w-2.5 h-2.5" /> Guest Mode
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
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-sky-500/20 transition-colors"
            >
              <Library className="w-4 h-4 text-sky-400" />
              <span>Your Library & Audio</span>
            </Link>

            <Link
              href="/linker"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-sky-500/20 transition-colors"
            >
              <Link2 className="w-4 h-4 text-sky-400" />
              <span>Linker Syndicate Network</span>
            </Link>

            <Link
              href="/seats"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-sky-500/20 transition-colors"
            >
              <Ticket className="w-4 h-4 text-sky-400" />
              <span>Author Founding Seats</span>
            </Link>

            <Link
              href="/cart"
              onClick={() => {
                play("click");
                setOpen(false);
              }}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-sky-500/20 transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-sky-400" />
              <span>Cart & Checkout</span>
            </Link>
          </div>

          <div className="my-1 border-t border-sky-500/15" />

          {/* Sign In / Sign Out Action */}
          {user && !isGuest ? (
            <button
              type="button"
              onClick={() => {
                play("click");
                authClient.signOut();
                setOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-950/40 transition-colors text-left cursor-pointer"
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
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-sky-300 hover:bg-sky-950/40 transition-colors text-left"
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
