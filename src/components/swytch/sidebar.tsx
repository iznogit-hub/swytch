'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid, Database, ShieldAlert,
  Rocket, MessageCircle, Crosshair,
  Facebook, Instagram, Phone,
  BookOpen, Newspaper, BarChart3,
  Mail, PlayCircle, Menu, X, Zap, HardDrive, FileText
} from 'lucide-react';

const navGroups = [
  {
    title: 'Command Center',
    items: [
      { name: 'HUD', icon: LayoutGrid, href: '/dashboard' },
      { name: 'CRM Explorer', icon: Database, href: '/explorer' },
      { name: 'Master Check', icon: ShieldAlert, href: '/master-check' }
    ]
  },
  {
    title: 'Autonomous Engines',
    items: [
      { name: 'Growth & Reddit', icon: Rocket, href: '/growth' },
      { name: 'Telegram Trap', icon: MessageCircle, href: '/telegram' },
      { name: 'Outreach Cockpit', icon: Crosshair, href: '/outreach' },
      { name: 'Data OS', icon: HardDrive, href: '/data-os' }
    ]
  },
  {
    title: 'Meta Omni-Channel',
    items: [
      { name: 'Facebook', icon: Facebook, href: '/facebook' },
      { name: 'Instagram', icon: Instagram, href: '/instagram' },
      { name: 'WhatsApp/Evolution', icon: Phone, href: '/whatsapp' }
    ]
  },
  {
    title: 'Monetization & pSEO',
    items: [
      { name: 'BookClicker', icon: BookOpen, href: '/bookclicker' },
      { name: 'PR Distribution', icon: Newspaper, href: '/pr-distribution' },
      { name: 'Analytics', icon: BarChart3, href: '/analytics' },
      { name: 'pSEO Manager', icon: FileText, href: '/pseo' }
    ]
  },
  {
    title: 'Publishing',
    items: [
      { name: 'MailerLite', icon: Mail, href: '/mailerlite' },
      { name: 'Playbooks', icon: PlayCircle, href: '/playbooks' }
    ]
  }
];

export function SWYTCHSidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/explore')) return null;

  return (
    <>
      <div className="md:hidden flex items-center justify-between h-16 px-4 border-b border-zinc-800 bg-[#0a0a0a] sticky top-0 z-[60]">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-lime-400 fill-lime-400" />
          <span className="font-extrabold text-lg text-white">SWYTCH OS</span>
        </Link>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-zinc-400 hover:text-white"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-64 border-r border-zinc-800/80 bg-[#050505]/95 backdrop-blur-xl flex flex-col h-screen transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0 md:sticky md:top-0
          ${isMobileMenuOpen ? 'translate-x-0 pt-16 md:pt-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="hidden md:flex h-16 items-center px-6 border-b border-zinc-800/80 shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <Zap className="h-5 w-5 text-lime-400 fill-lime-400 group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(163,230,53,0.5)]" />
            <span className="font-extrabold text-lg tracking-tight text-white drop-shadow">SWYTCH OS</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-6 scrollbar-hide">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-2">
              <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-2">{group.title}</h4>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href || 
                    (item.href !== '/' && pathname.startsWith(item.href)) ||
                    (item.href === '/data-os' && pathname.startsWith('/data-collection')) ||
                    (item.href === '/data-collection' && pathname.startsWith('/data-os'));
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all border ${
                        isActive
                          ? 'bg-gradient-to-r from-lime-500/10 to-transparent border-l-2 border-l-lime-400 border-y-transparent border-r-transparent text-lime-300 shadow-[inset_0_0_20px_rgba(163,230,53,0.05)]'
                          : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? 'text-lime-400' : 'opacity-70'}`} />
                      <span className="text-sm font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
