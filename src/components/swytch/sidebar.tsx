'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  Instagram,
  Facebook,
  Phone,
  MessageCircle,
  Mail,
  BookOpen,
  Newspaper,
  Users,
  Zap,
  CheckCircle2,
  Search,
  Rocket,
  CreditCard,
  Menu,
  X
} from 'lucide-react';

export function SWYTCHSidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const openCommandMenu = () => {
    window.dispatchEvent(new CustomEvent('open-command-menu'));
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutGrid, href: '/dashboard', activeColor: 'text-pink-400', activeBg: 'bg-pink-500/10 border-pink-500/20' },
    { name: 'Clients & Agency', icon: Users, href: '/clients', activeColor: 'text-violet-400', activeBg: 'bg-violet-500/10 border-violet-500/20' },
    { name: 'Pricing & Provisioning', icon: CreditCard, href: '/pricing', activeColor: 'text-emerald-400', activeBg: 'bg-emerald-500/10 border-emerald-500/20' },
    { name: 'PR Distribution', icon: Newspaper, href: '/pr-distribution', activeColor: 'text-amber-400', activeBg: 'bg-amber-500/10 border-amber-500/20' },
    { name: 'Growth Hacking', icon: Rocket, href: '/growth', activeColor: 'text-rose-400', activeBg: 'bg-rose-500/10 border-rose-500/20' },
    { divider: true },
    { name: 'Instagram', icon: Instagram, href: '/instagram', activeColor: 'text-pink-500', activeBg: 'bg-pink-500/10 border-pink-500/20' },
    { name: 'Facebook', icon: Facebook, href: '/facebook', activeColor: 'text-blue-500', activeBg: 'bg-blue-500/10 border-blue-500/20' },
    { name: 'WhatsApp', icon: Phone, href: '/whatsapp', activeColor: 'text-emerald-500', activeBg: 'bg-emerald-500/10 border-emerald-500/20' },
    { name: 'Telegram', icon: MessageCircle, href: '/telegram', activeColor: 'text-sky-500', activeBg: 'bg-sky-500/10 border-sky-500/20' },
    { name: 'MailerLite', icon: Mail, href: '/mailerlite', activeColor: 'text-orange-500', activeBg: 'bg-orange-500/10 border-orange-500/20' },
    { name: 'BookClicker', icon: BookOpen, href: '/bookclicker', activeColor: 'text-yellow-500', activeBg: 'bg-yellow-500/10 border-yellow-500/20' }
  ];

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between h-16 px-4 border-b border-zinc-800 bg-[#0e0e12] shrink-0 sticky top-0 z-[60]">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-600 to-[#ff2d78] text-white shadow-[0_0_18px_rgba(255,45,120,0.45)] group-hover:scale-105 transition-transform">
            <Zap className="h-4 w-4 fill-white" />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white">SWYTCH</span>
        </Link>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 -mr-2 text-zinc-400 hover:text-white transition-colors"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar (Desktop) / Fullscreen Menu (Mobile) */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-64 border-r border-zinc-800 bg-[#0e0e12] flex flex-col h-screen transform transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0 md:sticky md:top-0 md:shrink-0
          ${isMobileMenuOpen ? 'translate-x-0 pt-16 md:pt-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Brand Header (Desktop Only) */}
        <div className="hidden md:flex h-16 items-center px-6 border-b border-zinc-800 shrink-0">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-600 to-[#ff2d78] text-white shadow-[0_0_18px_rgba(255,45,120,0.45)] group-hover:scale-105 transition-transform">
              <Zap className="h-4 w-4 fill-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">SWYTCH</span>
              </div>
              <span className="text-[9px] text-zinc-400 font-mono tracking-wider">
                AGENCY OS
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 scrollbar-hide">
          {navItems.map((item, i) => {
            if (item.divider) {
              return <div key={i} className="my-4 h-px bg-zinc-800/80 mx-2" />;
            }

            const isActive = pathname.startsWith(item.href || '');
            const Icon = item.icon!;

            return (
              <Link
                key={item.name}
                href={item.href!}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all border ${
                  isActive
                    ? `${item.activeBg} ${item.activeColor} shadow-sm border`
                    : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Footer Actions (Cmd+K, Status, Profile) */}
        <div className="p-4 border-t border-zinc-800 space-y-3 shrink-0">
          {/* Quick Search */}
          <button
            onClick={openCommandMenu}
            className="w-full flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-400 hover:text-white hover:border-zinc-700 transition"
          >
            <div className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
            </div>
            <span className="font-mono text-[10px] bg-zinc-800 px-1.5 rounded text-zinc-500">⌘K</span>
          </button>

          {/* 90/90 Status */}
          <Link
            href="/system/check/all"
            className="w-full flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20 transition"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>System Status</span>
            </div>
            <span>90/90</span>
          </Link>

          {/* Profile */}
          <Link
            href="/settings"
            className="w-full flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5 text-xs text-zinc-200 hover:border-pink-500/40 hover:bg-zinc-800/60 transition group"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-pink-500 to-rose-600 text-xs font-bold text-white shadow shrink-0">
              A
            </div>
            <div className="text-left overflow-hidden flex-1">
              <p className="font-semibold leading-none text-zinc-100 flex items-center gap-1.5 truncate">
                Amber Kumar
              </p>
              <p className="text-[10px] text-zinc-400 mt-1 truncate">Owner</p>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
