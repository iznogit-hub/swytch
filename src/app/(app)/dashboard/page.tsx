"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Flame, Crown, Sparkles, Zap, Globe, ArrowRight, CheckCircle2,
  Lock, Eye, Code2, Play, BookOpen, Layers, Terminal, MessageSquare,
  ShieldAlert, Settings, LogOut, Check, Search, Filter, Cpu,
  ExternalLink, Copy, CheckCheck, RefreshCw, Smartphone, ChevronRight,
  TrendingUp, Award, Compass, Send, User, ChevronDown, Rocket,
  Phone, HelpCircle, HardDrive, Network, Server, ArrowUpRight,
  Bot, Crosshair, Radio, Users, Share2, Plus
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

// Data Imports
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";
import { ALL_PLAYBOOKS, PLAYBOOK_DATA, PlaybookModule } from "@/lib/playbook-data";
import UILibrary, { UI_COMPONENTS } from "@/components/uilibrary";
import PlayerStatusCard from "@/components/ui/player-status-card";

type TabState = "HOME" | "COMPONENTS" | "PLAYBOOKS" | "PROJECTS" | "ADVISOR" | "SETTINGS";

const SUPPORT_PHONE = "+919638812047";

export default function DashboardPage() {
  const router = useRouter();
  const { play } = useSfx();
  const { userData, updateDeployment, commitFeedback, logout } = useAuth();

  // --- STATE ---
  const [activeTab, setActiveTab] = useState<TabState>("HOME");
  const [nicheFilter, setNicheFilter] = useState<string>("ALL");
  const [nicheSearch, setNicheSearch] = useState<string>("");
  
  const [playbookFilter, setPlaybookFilter] = useState<string>("ALL");
  const [playbookSearch, setPlaybookSearch] = useState<string>("");

  // Inspect Modal & Checkout
  const [inspectItem, setInspectItem] = useState<{
    id: string;
    title: string;
    category: string;
    price: number;
    imageSrc?: string;
    description: string;
    features?: string[];
    type: "NICHE" | "MARKETING" | "PLAYBOOK" | "COMPONENT";
  } | null>(null);

  // Playbook Reader
  const [readingPlaybookId, setReadingPlaybookId] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, "A" | "B" | "C">>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});

  // Code Viewer for Components
  const [viewingCodeComponent, setViewingCodeComponent] = useState<any | null>(null);
  const [hasCopiedCode, setHasCopiedCode] = useState(false);

  // Advisor Chat
  const [advisorInput, setAdvisorInput] = useState("");
  const [isSendingAdvisorMsg, setIsSendingAdvisorMsg] = useState(false);

  // Community Intelligence Feeds Ingestion State
  const [feedNiche, setFeedNiche] = useState<string>("tattoo");
  const [feedLink, setFeedLink] = useState<string>("");
  const [feedGroupName, setFeedGroupName] = useState<string>("");
  const [feedCity, setFeedCity] = useState<string>("Delhi NCR");
  const [connectedNodes, setConnectedNodes] = useState<any[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("loyalties_community_nodes");
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return [];
  });

  // Gamification & Deployment states
  const userXP = userData?.wallet?.popCoins || 1350;
  const userLevel = Math.floor(userXP / 500) + 1;
  const xpInCurrentLevel = userXP % 500;
  const xpProgressPercent = Math.min(100, Math.round((xpInCurrentLevel / 500) * 100));

  const deployment = userData?.deployment || {};
  const isWebsiteLive = userData?.websiteStatus === "live" && !!deployment?.vercelUrl;
  const hasBrandData = !!deployment?.brandData?.name;
  const ownedTemplates: string[] = deployment?.ownedTemplates || [];
  const ownedPlaybooks: string[] = deployment?.ownedPlaybooks || [];
  const ownedComponents: string[] = deployment?.ownedComponents || [];

  // Filtered Niches
  const filteredNiches = useMemo(() => {
    return Object.entries(NICHE_DATA).filter(([id, data]) => {
      const matchesSearch = data.label.toLowerCase().includes(nicheSearch.toLowerCase()) || 
                            data.category.toLowerCase().includes(nicheSearch.toLowerCase()) ||
                            data.description.toLowerCase().includes(nicheSearch.toLowerCase());
      if (!matchesSearch) return false;

      if (nicheFilter === "ALL") return true;
      if (nicheFilter === "TECH") return data.category.includes("Tech") || data.category.includes("SaaS") || data.category.includes("B2B");
      if (nicheFilter === "CREATOR") return data.category.includes("Gaming") || data.category.includes("Creator") || data.category.includes("Entertainment") || data.category.includes("Music");
      if (nicheFilter === "COMMERCE") return data.category.includes("Fashion") || data.category.includes("E-Commerce") || data.category.includes("Thrift") || data.category.includes("Hardware");
      if (nicheFilter === "LOCAL") return data.category.includes("Local") || data.category.includes("Fitness") || data.category.includes("Beauty") || data.category.includes("Food") || data.category.includes("Education");
      return true;
    });
  }, [nicheFilter, nicheSearch]);

  // Filtered Playbooks
  const filteredPlaybooks = useMemo(() => {
    return ALL_PLAYBOOKS.filter((pb) => {
      const matchesSearch = pb.title.toLowerCase().includes(playbookSearch.toLowerCase()) ||
                            pb.description.toLowerCase().includes(playbookSearch.toLowerCase());
      if (!matchesSearch) return false;

      if (playbookFilter === "ALL") return true;
      return pb.category === playbookFilter;
    });
  }, [playbookFilter, playbookSearch]);

  // --- ACTIONS ---

  const handleTriggerCheckout = (item: any) => {
    play("click");
    setInspectItem(item);
  };

  const handleConfirmPurchase = async () => {
    if (!inspectItem) return;
    play("success");

    try {
      if (inspectItem.type === "NICHE" || inspectItem.type === "MARKETING") {
        const nextOwned = Array.from(new Set([...ownedTemplates, inspectItem.id]));
        await updateDeployment({
          selectedTemplate: inspectItem.id,
          ownedTemplates: nextOwned,
          paymentStatus: "verified",
          status: hasBrandData ? "building" : "idle",
          adminFeedback: `> [AMBER]: Handshake verified for "${inspectItem.title}".\n> [AMBER]: Asset allocated to Projects Hub.\n> [AMBER]: Please configure brand parameters to initialize build.`
        });
        toast.success(`ARCHITECTURAL NODE UNLOCKED!`, {
          description: `"${inspectItem.title}" has been linked to your Projects Hub. +500 XP Awarded!`
        });
        setActiveTab("PROJECTS");
      } else if (inspectItem.type === "PLAYBOOK") {
        const nextOwned = Array.from(new Set([...ownedPlaybooks, inspectItem.id]));
        await updateDeployment({
          ownedPlaybooks: nextOwned
        });
        toast.success(`PLAYBOOK UNLOCKED!`, {
          description: `"${inspectItem.title}" is now available in your curriculum. +100 XP!`
        });
        setReadingPlaybookId(inspectItem.id);
      } else if (inspectItem.type === "COMPONENT") {
        const nextOwned = Array.from(new Set([...ownedComponents, inspectItem.id]));
        await updateDeployment({
          ownedComponents: nextOwned
        });
        toast.success(`UI POWER-UP UNLOCKED!`, {
          description: `Source code unlocked in your library.`
        });
      }
      setInspectItem(null);
    } catch (e) {
      toast.error("Failed to complete transaction. Please check connection.");
    }
  };

  const handleConnectCommunityFeed = async () => {
    if (!feedLink.trim()) {
      play("error");
      toast.error("Please provide a Telegram (t.me/...) or WhatsApp group link.");
      return;
    }

    play("success");
    const isTg = feedLink.includes("t.me");
    const nicheObj = NICHE_DATA[feedNiche] || { label: feedNiche };

    const newNode = {
      id: `node_${Date.now()}`,
      name: feedGroupName.trim() || `${nicheObj.label} ${isTg ? "Telegram Guild" : "WhatsApp Group"}`,
      platform: isTg ? "telegram" : "whatsapp",
      inviteUrl: feedLink.trim(),
      city: feedCity.trim() || "Delhi NCR",
      nicheCategory: feedNiche,
      memberCount: 250,
      extractedMembersCount: 45,
      activeSignalsCount: 0,
      status: "monitoring",
      addedAt: new Date().toISOString(),
      isPublicNode: false,
    };

    const updated = [newNode, ...connectedNodes];
    setConnectedNodes(updated);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("loyalties_community_nodes", JSON.stringify(updated));
      } catch {}
    }

    try {
      await updateDeployment({
        currentMilestone: `Connected Community Node: ${newNode.name}`,
      });
    } catch {}

    setFeedLink("");
    setFeedGroupName("");
    toast.success(`Node Connected: ${newNode.name}`, {
      description: `Radar active for ${nicheObj.label} in ${newNode.city}. Initializing social listening...`,
    });
  };

  const handleAnswerQuiz = (questionId: string, answer: "A" | "B" | "C", correctAnswer: "A" | "B" | "C") => {
    play(answer === correctAnswer ? "success" : "click");
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answer }));
    setRevealedQuestions(prev => ({ ...prev, [questionId]: true }));
    if (answer === correctAnswer) {
      toast.success("CORRECT STRATEGY!", { description: "+50 Strategy XP Awarded to your profile." });
    }
  };

  const handleSendAdvisorTicket = async () => {
    if (!advisorInput.trim()) return;
    play("click");
    setIsSendingAdvisorMsg(true);
    try {
      await commitFeedback(advisorInput);
      toast.success("TICKET DISPATCHED", {
        description: "Amber received your transmission. Live sync response will stream to your console."
      });
      setAdvisorInput("");
    } catch (e) {
      toast.error("Failed to send message.");
    } finally {
      setIsSendingAdvisorMsg(false);
    }
  };

  const activePlaybookModules: PlaybookModule[] = useMemo(() => {
    if (!readingPlaybookId) return [];
    return PLAYBOOK_DATA[readingPlaybookId]?.modules || [];
  }, [readingPlaybookId]);

  return (
    <main className="h-screen w-full bg-[#08090e] text-slate-100 font-sans overflow-hidden flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* ─── STICKY QUICK-CONNECT ─── */}
      <a 
        href={`https://wa.me/919638812047?text=Hi%20Amber,%20I'm%20setting%20up%20my%20website%20on%20Loyalties%20Network!`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all group border border-emerald-400/30"
        title="Chat with Amber on WhatsApp"
      >
        <Phone size={22} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-full mr-3 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Live WhatsApp Sync
        </span>
      </a>

      {/* 📡 1. TOP GAMIFICATION HUD */}
      <header className="relative z-50 flex-none px-6 py-4 border-b border-white/[0.08] glass-panel">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
          
          {/* Logo & Identity */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                <Sparkles size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg text-white tracking-tight font-display">LOYALTIES</span>
                  <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                    PORTAL-Z
                  </span>
                </div>
                <p className="text-[10px] font-mono text-slate-400">Empire Command Center</p>
              </div>
            </Link>
          </div>

          {/* Gamified HUD Stats */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Level Badge */}
            <div className="glass-card px-3.5 py-1.5 rounded-2xl flex items-center gap-2.5 border border-white/10 shadow-sm">
              <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-bold text-xs">
                <Crown size={14} />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400 block leading-none">Rank</span>
                <span className="text-xs font-extrabold font-display text-white">LVL {userLevel} Architect</span>
              </div>
            </div>

            {/* XP Progression */}
            <div className="glass-card px-4 py-1.5 rounded-2xl flex items-center gap-3 border border-white/10 flex-1 md:flex-none">
              <div className="w-32 hidden sm:block">
                <div className="flex justify-between text-[9px] font-mono text-slate-400 mb-1">
                  <span>EXP</span>
                  <span className="text-indigo-300 font-bold">{xpInCurrentLevel} / 500 XP</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/10">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-500" 
                    style={{ width: `${xpProgressPercent}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs font-mono">
                <Flame size={16} className="animate-pulse" />
                <span>3D STREAK</span>
              </div>
            </div>

            {/* Live Site Status Indicator */}
            {isWebsiteLive ? (
              <a 
                href={deployment?.vercelUrl} 
                target="_blank" 
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-emerald-500/20 transition-colors shadow-sm"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>LIVE NODE</span>
                <ExternalLink size={12} />
              </a>
            ) : (
              <button 
                onClick={() => { play("click"); setActiveTab("PROJECTS"); }}
                className="px-3.5 py-1.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-indigo-500/20 transition-colors cursor-pointer"
              >
                <HardDrive size={13} />
                <span>{ownedTemplates.length > 0 ? "BUILD IN QUEUE" : "SELECT NODE"}</span>
              </button>
            )}

            {/* Account Quick Actions */}
            <button 
              onClick={() => { play("click"); setActiveTab("SETTINGS"); }}
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white transition-colors border border-white/10 cursor-pointer"
              title="Settings"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* 🧭 2. MAIN WORKSPACE WITH SIDEBAR NAVIGATION */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        
        {/* Left Sidebar */}
        <aside className="w-20 lg:w-64 border-r border-white/[0.08] glass-panel p-4 flex flex-col justify-between shrink-0">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="hidden lg:block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">Discovery</span>
              
              <button
                onClick={() => { play("hover"); setActiveTab("HOME"); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer",
                  activeTab === "HOME" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <Globe size={18} />
                <span className="hidden lg:block font-display">Frameworks ({Object.keys(NICHE_DATA).length})</span>
              </button>

              <button
                onClick={() => { play("hover"); setActiveTab("COMPONENTS"); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer",
                  activeTab === "COMPONENTS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <Layers size={18} />
                <span className="hidden lg:block font-display">UI Library (45+)</span>
              </button>

              <button
                onClick={() => { play("hover"); setActiveTab("PLAYBOOKS"); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer",
                  activeTab === "PLAYBOOKS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <BookOpen size={18} />
                <span className="hidden lg:block font-display">Playbooks ({ALL_PLAYBOOKS.length})</span>
              </button>
            </div>

            <div className="space-y-1">
              <span className="hidden lg:block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">Management</span>
              
              <button
                onClick={() => { play("hover"); setActiveTab("PROJECTS"); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer",
                  activeTab === "PROJECTS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <HardDrive size={18} />
                <span className="hidden lg:block font-display">My Projects</span>
                {ownedTemplates.length > 0 && (
                  <span className="hidden lg:inline-block ml-auto bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                    {ownedTemplates.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => { play("hover"); setActiveTab("ADVISOR"); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer",
                  activeTab === "ADVISOR" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <Bot size={18} className="text-indigo-400" />
                <span className="hidden lg:block font-display">AURA AI Advisor</span>
                <span className="hidden lg:inline-block ml-auto bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold">
                  AI
                </span>
              </button>

              <button
                onClick={() => { play("hover"); setActiveTab("SETTINGS"); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs transition-all cursor-pointer",
                  activeTab === "SETTINGS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <Settings size={18} />
                <span className="hidden lg:block font-display">Settings</span>
              </button>
            </div>
          </div>

          {/* User Profile Capsule */}
          <div className="pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-white/10 overflow-hidden shrink-0">
                <img 
                  src={userData?.avatar || "/avatars/1.jpg"} 
                  alt="" 
                  className="w-full h-full object-cover" 
                  onError={(e) => { (e.target as any).src = "/avatars/1.jpg"; }} 
                />
              </div>
              <div className="hidden lg:block overflow-hidden">
                <p className="text-xs font-bold text-white truncate font-display">{userData?.username || "Commander"}</p>
                <p className="text-[10px] text-slate-400 truncate font-mono">{userData?.email || "architect@node.io"}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* 🖥️ RIGHT MAIN STAGE */}
        <div className="flex-1 overflow-hidden relative flex flex-col">
          <ScrollArea className="flex-1">
            <div className="max-w-7xl mx-auto p-6 md:p-10 pb-36 w-full space-y-10">

              {/* ────────────────────────────────────────────────────────── */}
              {/* TAB 1: FRAMEWORKS DISCOVERY & MARKETING PACKAGES           */}
              {/* ────────────────────────────────────────────────────────── */}
              {activeTab === "HOME" && (
                <div className="space-y-10 animate-in fade-in duration-300">
                  
                  {/* Header Banner */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/[0.08] pb-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px] font-mono uppercase tracking-widest font-bold">
                        <Sparkles size={12} /> Instant Deployment Protocol
                      </div>
                      <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display tracking-tight">
                        Industry <span className="aurora-accent-text">Frameworks</span>
                      </h1>
                      <p className="text-xs font-medium text-slate-400 max-w-2xl">
                        Production-engineered Next.js 16 architectures built for speed, direct UPI payments, and high-ticket customer acquisition.
                      </p>
                    </div>

                    {/* Quick Search */}
                    <div className="w-full md:w-72">
                      <div className="relative">
                        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                        <Input 
                          value={nicheSearch}
                          onChange={(e) => setNicheSearch(e.target.value)}
                          placeholder="Search 26+ frameworks..." 
                          className="pl-10 h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Growth Service Packages Row */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Growth Packages & Scaling</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {Object.entries(MARKETING_PACKAGES).map(([pkgId, pkg]) => (
                        <div 
                          key={pkgId} 
                          className="glass-card p-6 rounded-3xl border border-white/[0.08] flex flex-col justify-between hover:border-indigo-500/40 transition-all group shadow-xl"
                        >
                          <div className="space-y-4">
                            <div className="flex justify-between items-start">
                              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-indigo-400">
                                <pkg.icon size={22} />
                              </div>
                              <span className="text-xs font-bold font-mono px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-emerald-400">
                                {pkg.category}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-white font-display">{pkg.label}</h3>
                              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{pkg.description}</p>
                            </div>
                            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                              {pkg.features.slice(0, 3).map((f: string, i: number) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                                  <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                                  <span className="truncate">{f}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="mt-6 pt-4 border-t border-white/[0.08] flex gap-2">
                            <Link 
                              href={`/niche/${pkgId}/demo`}
                              className="h-10 px-4 glass-card hover:bg-white/[0.08] text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
                            >
                              <Eye size={14} /> Preview
                            </Link>
                            <Button 
                              onClick={() => handleTriggerCheckout({
                                id: pkgId,
                                title: pkg.label,
                                category: pkg.category,
                                price: pkg.price,
                                description: pkg.description,
                                features: pkg.features,
                                type: "MARKETING"
                              })}
                              className="flex-1 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
                            >
                              Unlock Package
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 👑 VIP NETWORK & INFLUENCER PR BROADCASTER QUICK ACTION CARD */}
                  <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-pink-950/40 via-[#0e121b] to-purple-950/30 border-2 border-pink-500/30 shadow-2xl shadow-purple-500/10 space-y-6 relative overflow-hidden group">
                    <div className="absolute -top-12 -right-12 w-36 h-36 bg-pink-500/15 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/[0.08] pb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/30">
                          <Crown size={20} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-pink-400 uppercase tracking-widest">Inbound PR Growth Multiplier</span>
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                              LIVE ROUTE
                            </span>
                          </div>
                          <h3 className="text-xl font-extrabold text-white font-display">VIP Network & PR Broadcaster</h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href="/vip/naina"
                          className="h-9 px-4 rounded-xl bg-white/[0.06] hover:bg-white/10 text-pink-300 font-bold text-xs flex items-center gap-1.5 border border-pink-500/30 transition-all"
                        >
                          <ExternalLink size={13} /> View /vip/naina
                        </Link>
                        <Link
                          href="/overseer"
                          className="h-9 px-5 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5 shadow-lg shadow-pink-500/20 transition-all cursor-pointer"
                        >
                          <Zap size={13} /> Launch Broadcaster
                        </Link>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-2xl bg-[#050609] border border-white/[0.06] space-y-1">
                        <span className="text-[10px] font-mono font-bold text-pink-400 uppercase">1. Dynamic PR Landing</span>
                        <p className="text-xs text-slate-300 font-sans">Custom URL per influencer (/vip/[handle]) with embedded Reel social proof.</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[#050609] border border-white/[0.06] space-y-1">
                        <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">2. Safe Group Spintax</span>
                        <p className="text-xs text-slate-300 font-sans">Organic peer discovery copy drops designed for joined WhatsApp/Telegram groups.</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[#050609] border border-white/[0.06] space-y-1">
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">3. Anti-Ban Jitter Mesh</span>
                        <p className="text-xs text-slate-300 font-sans">3-12 min randomized delays between group drops. 0% restriction risk.</p>
                      </div>
                    </div>
                  </div>

                  {/* 📡 COMMUNITY INTELLIGENCE FEEDS (TELEGRAM & WHATSAPP) */}
                  <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-cyan-950/30 via-[#0e121b] to-indigo-950/30 border-2 border-cyan-500/30 shadow-2xl shadow-cyan-500/10 space-y-6 relative overflow-hidden group">
                    <div className="absolute -top-12 -right-12 w-36 h-36 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/[0.08] pb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30">
                          <Radio size={20} className="animate-pulse" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">Zero-Cloud Radar Mesh</span>
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                              {connectedNodes.length} NODES CONNECTED
                            </span>
                          </div>
                          <h3 className="text-xl font-extrabold text-white font-display">Community Intelligence Feeds (Telegram & WhatsApp)</h3>
                        </div>
                      </div>

                      <Link
                        href="/overseer"
                        className="h-9 px-4 rounded-xl bg-white/[0.06] hover:bg-white/10 text-cyan-300 font-bold text-xs flex items-center gap-1.5 border border-cyan-500/30 transition-all"
                      >
                        <Compass size={13} /> Open Overseer Radar <ArrowRight size={13} />
                      </Link>
                    </div>

                    {/* 3-Step Linear Flow Pills */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-2xl bg-[#050609] border border-white/[0.06] flex items-center gap-3">
                        <span className="w-7 h-7 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">1</span>
                        <div>
                          <p className="text-xs font-bold text-white font-display">Select Target Niche</p>
                          <p className="text-[10px] font-mono text-slate-400">Match with one of 26+ frameworks</p>
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#050609] border border-white/[0.06] flex items-center gap-3">
                        <span className="w-7 h-7 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">2</span>
                        <div>
                          <p className="text-xs font-bold text-white font-display">Drop Group Node Link</p>
                          <p className="text-[10px] font-mono text-slate-400">Telegram (t.me) or WhatsApp</p>
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#050609] border border-white/[0.06] flex items-center gap-3">
                        <span className="w-7 h-7 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">3</span>
                        <div>
                          <p className="text-xs font-bold text-white font-display">Monitor Inquiries</p>
                          <p className="text-[10px] font-mono text-slate-400">Watch live buying signals in Overseer</p>
                        </div>
                      </div>
                    </div>

                    {/* Ingestion Form */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1 font-bold uppercase">1. Niche Framework</label>
                        <select
                          value={feedNiche}
                          onChange={(e) => setFeedNiche(e.target.value)}
                          className="w-full h-11 px-3 bg-[#050609] border border-white/10 text-white font-mono text-xs rounded-xl focus:border-cyan-500 cursor-pointer"
                        >
                          {Object.entries(NICHE_DATA).map(([id, n]) => (
                            <option key={id} value={id}>
                              {n.label} (₹{n.basePrice.toLocaleString()})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1 font-bold uppercase">2. Group Invite Link</label>
                        <Input
                          placeholder="t.me/... or chat.whatsapp.com/..."
                          value={feedLink}
                          onChange={(e) => setFeedLink(e.target.value)}
                          className="h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-cyan-500"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1 font-bold uppercase">3. Target City / Region</label>
                        <Input
                          placeholder="City (e.g. Delhi NCR, Bandra)"
                          value={feedCity}
                          onChange={(e) => setFeedCity(e.target.value)}
                          className="h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-cyan-500"
                        />
                      </div>

                      <div className="flex items-end">
                        <Button
                          onClick={handleConnectCommunityFeed}
                          className="w-full h-11 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 transition-all"
                        >
                          <Zap size={14} /> Connect & Initialize Radar
                        </Button>
                      </div>
                    </div>

                    {/* Connected Nodes List / Empty State */}
                    <div className="pt-2 border-t border-white/[0.08]">
                      {connectedNodes.length === 0 ? (
                        <div className="p-6 rounded-2xl bg-[#050609]/60 border border-dashed border-white/10 text-center space-y-2">
                          <Compass size={24} className="text-cyan-400 mx-auto animate-spin-slow" />
                          <p className="text-xs font-bold text-slate-300 font-display">No active intelligence feeds connected</p>
                          <p className="text-[11px] font-mono text-slate-500 max-w-sm mx-auto">
                            Drop your Telegram or WhatsApp group links above to begin listening for high-intent local customer inquiries.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">
                            Active Listening Nodes ({connectedNodes.length})
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {connectedNodes.map((node, i) => (
                              <div key={i} className="p-3.5 rounded-2xl bg-[#050609] border border-white/[0.06] flex items-center justify-between gap-2">
                                <div className="overflow-hidden">
                                  <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <p className="text-xs font-bold text-white truncate font-display">{node.name}</p>
                                  </div>
                                  <p className="text-[10px] font-mono text-slate-400 mt-0.5">{node.city} • {node.platform.toUpperCase()}</p>
                                </div>
                                <span className="text-[9px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-full shrink-0">
                                  MONITORING
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Filter Pills */}
                  <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
                    {[
                      { id: "ALL", label: `All Frameworks (${Object.keys(NICHE_DATA).length})` },
                      { id: "TECH", label: "Tech & AI" },
                      { id: "CREATOR", label: "Gaming & Creators" },
                      { id: "COMMERCE", label: "E-Commerce & Subcultures" },
                      { id: "LOCAL", label: "Local SMBs & Services" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => { play("hover"); setNicheFilter(f.id); }}
                        className={cn(
                          "px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer font-display",
                          nicheFilter === f.id ? "bg-white text-slate-900 shadow-md" : "glass-card text-slate-400 hover:text-white"
                        )}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {/* Niches Grid (26+ Niches) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNiches.map(([nicheId, niche]) => {
                      const isOwned = ownedTemplates.includes(nicheId);
                      return (
                        <div 
                          key={nicheId}
                          className="glass-card rounded-3xl overflow-hidden border border-white/[0.08] hover:border-indigo-500/40 transition-all flex flex-col group shadow-xl"
                        >
                          {/* Visual Banner */}
                          <div className="relative aspect-video bg-slate-950 overflow-hidden">
                            <img 
                              src={niche.imageSrc || `/images/sectors/${nicheId}.png`} 
                              alt={niche.label}
                              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 opacity-80 group-hover:opacity-100"
                              onError={(e) => { (e.target as any).src = "/images/sectors/saas.png"; }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#08090e] via-black/40 to-transparent" />
                            
                            <div className="absolute top-3 left-3">
                              <span className="bg-black/80 backdrop-blur-md text-slate-300 border border-white/10 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
                                {niche.category}
                              </span>
                            </div>

                            <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
                              <h3 className="text-xl font-extrabold text-white font-display tracking-tight leading-tight drop-shadow-md">
                                {niche.label}
                              </h3>
                              <span className="text-sm font-bold text-white font-mono bg-indigo-600/80 px-2.5 py-1 rounded-lg backdrop-blur-md">
                                ₹{niche.basePrice.toLocaleString()}
                              </span>
                            </div>
                          </div>

                          {/* Body */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-2">
                              {niche.description}
                            </p>

                            <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                              {niche.features?.slice(0, 3).map((feat: string, i: number) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                                  <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                                  <span className="truncate">{feat}</span>
                                </div>
                              ))}
                            </div>

                            <div className="pt-4 border-t border-white/[0.08] flex gap-2">
                              <Link 
                                href={`/niche/${nicheId}/demo`}
                                className="h-10 px-4 glass-card hover:bg-white/[0.08] text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
                              >
                                <Eye size={14} /> Live Demo
                              </Link>
                              
                              {isOwned ? (
                                <Link 
                                  href={`/niche/${nicheId}`}
                                  className="flex-1 h-10 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow-lg"
                                >
                                  <Settings size={14} /> Configure Node
                                </Link>
                              ) : (
                                <Button 
                                  onClick={() => handleTriggerCheckout({
                                    id: nicheId,
                                    title: niche.label,
                                    category: niche.category,
                                    price: niche.basePrice,
                                    imageSrc: niche.imageSrc,
                                    description: niche.description,
                                    features: niche.features,
                                    type: "NICHE"
                                  })}
                                  className="flex-1 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
                                >
                                  Unlock & Build
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* TAB 2: UI LIBRARY (45+ COMPONENTS)                         */}
              {/* ────────────────────────────────────────────────────────── */}
              {activeTab === "COMPONENTS" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <UILibrary 
                    onInspect={(compData) => {
                      const comp = UI_COMPONENTS.find(c => c.id === compData);
                      if (comp) {
                        setViewingCodeComponent(comp);
                      }
                    }} 
                  />
                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* TAB 3: PLAYBOOKS & STRATEGY READER (20 PLAYBOOKS)          */}
              {/* ────────────────────────────────────────────────────────── */}
              {activeTab === "PLAYBOOKS" && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  
                  {/* Playbook Reader Mode */}
                  {readingPlaybookId ? (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                        <button 
                          onClick={() => setReadingPlaybookId(null)}
                          className="px-4 py-2 glass-card hover:bg-white/[0.08] rounded-xl text-xs font-bold text-slate-300 flex items-center gap-2 cursor-pointer"
                        >
                          ← Exit Curriculum Reader
                        </button>
                        <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                          <Crown size={14} /> Interactive Strategy Quiz
                        </span>
                      </div>

                      <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 space-y-8">
                        <div className="border-b border-white/[0.08] pb-4">
                          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-display">
                            {ALL_PLAYBOOKS.find(p => p.id === readingPlaybookId)?.title}
                          </h2>
                          <p className="text-xs text-slate-400 mt-1">
                            {ALL_PLAYBOOKS.find(p => p.id === readingPlaybookId)?.description}
                          </p>
                        </div>

                        {activePlaybookModules.length === 0 ? (
                          <div className="p-8 bg-[#050609] rounded-2xl border border-white/[0.06] text-center text-slate-400 text-xs font-mono">
                            Loading master curriculum modules...
                          </div>
                        ) : (
                          activePlaybookModules.map((mod, modIdx) => (
                            <div key={mod.id} className="space-y-6 border-b border-white/[0.06] pb-8 last:border-b-0">
                              <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 flex items-center justify-center font-mono font-bold text-xs">
                                  0{modIdx + 1}
                                </span>
                                <h3 className="text-lg font-bold text-white font-display">{mod.title}</h3>
                              </div>

                              <div className="space-y-6">
                                {mod.questions.map((q) => {
                                  const isAnswered = !!selectedAnswers[q.id];
                                  const selected = selectedAnswers[q.id];
                                  const isCorrect = selected === q.correctAnswer;
                                  const isRevealed = revealedQuestions[q.id];

                                  return (
                                    <div key={q.id} className="p-6 bg-[#050609] rounded-2xl border border-white/[0.06] space-y-4">
                                      <p className="text-sm font-bold text-white font-display leading-snug">
                                        {q.question}
                                      </p>

                                      <div className="grid grid-cols-1 gap-2.5">
                                        {(["A", "B", "C"] as const).map((optKey) => (
                                          <button
                                            key={optKey}
                                            disabled={isAnswered}
                                            onClick={() => handleAnswerQuiz(q.id, optKey, q.correctAnswer)}
                                            className={cn(
                                              "p-3.5 rounded-xl text-xs font-semibold text-left border transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default",
                                              isAnswered && optKey === q.correctAnswer ? "bg-emerald-950/40 border-emerald-500 text-emerald-300" :
                                              isAnswered && optKey === selected && !isCorrect ? "bg-rose-950/40 border-rose-500 text-rose-300" :
                                              "bg-white/[0.02] border-white/10 text-slate-300 hover:bg-white/[0.06] hover:text-white"
                                            )}
                                          >
                                            <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center font-mono font-bold text-[10px] shrink-0">
                                              {optKey}
                                            </span>
                                            <span className="flex-1">{q.options[optKey]}</span>
                                          </button>
                                        ))}
                                      </div>

                                      {isRevealed && (
                                        <div className={cn(
                                          "p-4 rounded-xl text-xs font-mono leading-relaxed border animate-in fade-in",
                                          isCorrect ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300" : "bg-indigo-950/20 border-indigo-500/30 text-indigo-300"
                                        )}>
                                          <span className="font-bold block mb-1">⚡ Strategic Reveal:</span>
                                          {q.reveal}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>

                              {/* 🚀 LIVE PLAYBOOK EXECUTION ACTION HOOK */}
                              {mod.executionAction && (
                                <div className="mt-6 p-6 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-[#0e121b] to-purple-950/30 border-2 border-indigo-500/40 space-y-4 shadow-2xl shadow-indigo-500/10 relative overflow-hidden group">
                                  <div className="absolute -top-10 -right-10 w-28 h-28 bg-indigo-500/20 rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />

                                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                    <div className="flex items-center gap-2">
                                      <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        {mod.executionAction.badgeLabel || "1-Click Automation Hook"}
                                      </span>
                                      <span className="text-[10px] font-mono text-slate-400">
                                        Target: <strong className="text-white">{mod.executionAction.targetNiche || "Local Business"}</strong>
                                      </span>
                                    </div>
                                    <span className="text-[10px] font-mono text-emerald-400 font-bold">READY TO TRIGGER</span>
                                  </div>

                                  <div>
                                    <h4 className="text-base font-extrabold text-white font-display">
                                      {mod.executionAction.title}
                                    </h4>
                                    <p className="text-xs font-sans text-slate-300 mt-1 leading-relaxed">
                                      {mod.executionAction.description}
                                    </p>
                                  </div>

                                  <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/[0.08]">
                                    <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                                      <Cpu size={13} className="text-indigo-400" /> Direct pipeline integration • Zero manual steps
                                    </span>
                                    <Link
                                      href={mod.executionAction.targetRoute || "/overseer"}
                                      className="h-11 px-6 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                                    >
                                      <Zap size={15} /> {mod.executionAction.buttonLabel} <ArrowRight size={14} />
                                    </Link>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Playbooks Grid View (All 20) */
                    <div className="space-y-6">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/[0.08] pb-6">
                        <div className="space-y-1">
                          <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display flex items-center gap-3">
                            Playbooks <BookOpen className="text-indigo-400" size={36} />
                          </h1>
                          <p className="text-xs font-medium text-slate-400">
                            Actionable growth protocols, scripts, and monetization blueprints. Complete quizzes to level up your rank.
                          </p>
                        </div>

                        <div className="w-full md:w-72">
                          <div className="relative">
                            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                            <Input 
                              value={playbookSearch}
                              onChange={(e) => setPlaybookSearch(e.target.value)}
                              placeholder="Search 20 playbooks..." 
                              className="pl-10 h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Filter Pills */}
                      <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
                        {[
                          { id: "ALL", label: `All Playbooks (${ALL_PLAYBOOKS.length})` },
                          { id: "Social Growth", label: "Social Growth" },
                          { id: "Local Business", label: "Local Business B2B" },
                          { id: "Affiliate & Arbitrage", label: "Affiliate & Arbitrage" },
                          { id: "Freelance & Outreach", label: "Freelance & Outreach" },
                        ].map((f) => (
                          <button
                            key={f.id}
                            onClick={() => { play("hover"); setPlaybookFilter(f.id); }}
                            className={cn(
                              "px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer font-display",
                              playbookFilter === f.id ? "bg-white text-slate-900 shadow-md" : "glass-card text-slate-400 hover:text-white"
                            )}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredPlaybooks.map((pb) => {
                          const isUnlocked = ownedPlaybooks.includes(pb.id) || true; // Unlocked for pro members
                          return (
                            <div 
                              key={pb.id}
                              className="glass-card rounded-3xl overflow-hidden border border-white/[0.08] hover:border-indigo-500/40 transition-all flex flex-col justify-between group shadow-xl"
                            >
                              <div>
                                <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                                  <img 
                                    src={pb.imageSrc} 
                                    alt={pb.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 opacity-80 group-hover:opacity-100"
                                    onError={(e) => { (e.target as any).src = "/images/playbooks/thumb (1).jpg"; }}
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090e] via-black/40 to-transparent" />
                                  <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-slate-300 border border-white/10 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase">
                                    {pb.category}
                                  </span>
                                </div>

                                <div className="p-5 space-y-2">
                                  <h3 className="font-extrabold text-base text-white font-display group-hover:text-indigo-400 transition-colors">
                                    {pb.title}
                                  </h3>
                                  <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-2">
                                    {pb.description}
                                  </p>
                                </div>
                              </div>

                              <div className="p-5 pt-0">
                                <Button 
                                  onClick={() => { play("click"); setReadingPlaybookId(pb.id); }}
                                  className="w-full h-10 bg-white/[0.06] hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <BookOpen size={14} /> Open Curriculum (+50 XP)
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* TAB 4: MY PROJECTS HUB & 5-STAGE AUTOMATED GAMIFIED TRACKER */}
              {/* ────────────────────────────────────────────────────────── */}
              {activeTab === "PROJECTS" && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  <div className="border-b border-white/[0.08] pb-6">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display flex items-center gap-3">
                      Projects Hub <HardDrive className="text-indigo-400" size={36} />
                    </h1>
                    <p className="text-xs font-medium text-slate-400 mt-1">
                      Real-time telemetry, active deployment nodes, and automated delivery progress.
                    </p>
                  </div>

                  {/* 5-STAGE GAMIFIED DEPLOYMENT TRACKER */}
                  <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/[0.08] pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">Automated Deployment Pipeline</span>
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                            NEXT.JS 16
                          </span>
                        </div>
                        <h2 className="text-2xl font-extrabold text-white font-display mt-0.5">
                          {deployment?.brandData?.name || "Active Project Node"}
                        </h2>
                      </div>

                      {isWebsiteLive ? (
                        <a 
                          href={deployment.vercelUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="h-11 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all"
                        >
                          <Globe size={15} /> Launch Live Website <ArrowUpRight size={15} />
                        </a>
                      ) : (
                        <Link 
                          href={`/niche/${deployment?.selectedTemplate || "ai_agency"}`}
                          className="h-11 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-500/20 hover:scale-105 transition-all"
                        >
                          <Settings size={15} /> Configure Brand Specs
                        </Link>
                      )}
                    </div>

                    {/* 5 Visual Milestones */}
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                      {[
                        { step: "01", title: "Protocol Initiated", done: true, desc: "Order handshake verified" },
                        { step: "02", title: "Brand Specs", done: hasBrandData, desc: hasBrandData ? "Parameters locked" : "Pending your input" },
                        { step: "03", title: "Compiling Container", done: isWebsiteLive || hasBrandData, desc: "Next.js 16 SSR build" },
                        { step: "04", title: "DNS Handshake", done: isWebsiteLive, desc: "SSL & domain verified" },
                        { step: "05", title: "Live Node", done: isWebsiteLive, desc: isWebsiteLive ? "Global CDN Active" : "Final dispatch" },
                      ].map((st, i) => (
                        <div 
                          key={i} 
                          className={cn(
                            "p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3",
                            st.done ? "bg-emerald-950/20 border-emerald-500/30 text-white" : "bg-[#050609] border-white/[0.06] text-slate-500"
                          )}
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono font-bold">{st.step}</span>
                            {st.done ? (
                              <CheckCircle2 size={16} className="text-emerald-400" />
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full border border-slate-700" />
                            )}
                          </div>
                          <div>
                            <h4 className={cn("text-xs font-bold font-display", st.done ? "text-white" : "text-slate-400")}>{st.title}</h4>
                            <p className="text-[10px] font-mono text-slate-500 mt-0.5">{st.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Developer Terminal Log Stream */}
                    <div className="p-5 bg-[#050609] rounded-2xl border border-white/[0.08] space-y-3">
                      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                        <div className="flex items-center gap-2">
                          <Terminal size={14} className="text-indigo-400" />
                          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Amber Terminal Stream</span>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE TELEMETRY
                        </span>
                      </div>
                      <div className="font-mono text-xs text-emerald-400 leading-relaxed max-h-36 overflow-y-auto custom-scrollbar whitespace-pre-wrap">
                        {deployment?.adminFeedback || "> [AMBER]: Workspace connected.\n> [AMBER]: Ready to deploy production websites."}
                      </div>
                    </div>
                  </div>

                  {/* 👑 VIP NETWORK & INFLUENCER PR BROADCASTER CARD */}
                  <div className="p-6 rounded-3xl bg-gradient-to-br from-pink-950/30 via-[#0e121b] to-purple-950/20 border border-pink-500/30 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
                        <Crown size={18} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-pink-400 uppercase">PR Event Multiplier</span>
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.2 rounded-full text-[9px] font-mono font-bold">
                            SAFE DISPATCH
                          </span>
                        </div>
                        <h4 className="text-base font-extrabold text-white font-display mt-0.5">VIP Influencer Distribution Engine</h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Link
                        href="/vip/naina"
                        className="flex-1 sm:flex-initial h-9 px-4 rounded-xl bg-white/[0.06] hover:bg-white/10 text-pink-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-pink-500/30 transition-all"
                      >
                        <ExternalLink size={13} /> View Landing
                      </Link>
                      <Link
                        href="/overseer"
                        className="flex-1 sm:flex-initial h-9 px-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                      >
                        <Zap size={13} /> Open Cockpit
                      </Link>
                    </div>
                  </div>

                  {/* Unlocked Assets Grid */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white font-display">Unlocked Digital Assets ({ownedTemplates.length + ownedComponents.length + ownedPlaybooks.length})</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {ownedTemplates.map((tId) => {
                        const n = NICHE_DATA[tId] || { label: tId, category: "Custom Node", basePrice: 4999 };
                        return (
                          <div key={tId} className="glass-card p-5 rounded-3xl border border-white/10 space-y-4">
                            <div>
                              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-bold">Website Framework</span>
                              <h4 className="text-lg font-bold text-white font-display mt-0.5">{n.label}</h4>
                            </div>
                            <div className="flex gap-2">
                              <Link href={`/niche/${tId}`} className="flex-1 h-9 bg-white/[0.08] hover:bg-white text-slate-200 hover:text-slate-900 font-bold text-xs rounded-xl flex items-center justify-center transition-all">
                                Configure Specs
                              </Link>
                              <Link href={`/niche/${tId}/demo`} className="h-9 px-3 glass-card hover:bg-white/[0.08] text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center">
                                <Eye size={14} />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* TAB 5: AURA AI GROWTH ADVISOR & DIRECT SUPPORT             */}
              {/* ────────────────────────────────────────────────────────── */}
              {activeTab === "ADVISOR" && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  
                  {/* 🤖 AURA AI ARCHITECT BANNER */}
                  <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-[#0e121b] to-purple-950/30 border-2 border-indigo-500/30 shadow-2xl shadow-indigo-500/10 space-y-6 relative overflow-hidden group">
                    <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/15 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/[0.08] pb-4">
                      <div className="flex items-center gap-3.5">
                        <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shrink-0 shadow-lg shadow-indigo-500/20">
                          <img src="/avatars/cyber_1.jpg" alt="AURA AI" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">AURA AI Copilot</span>
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                              ZERO-TYPING HUD
                            </span>
                          </div>
                          <h2 className="text-2xl font-extrabold text-white font-display">Strategic Growth Architect</h2>
                        </div>
                      </div>

                      <Link
                        href="/advisor"
                        className="h-11 px-6 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-xl shadow-indigo-500/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                      >
                        <Bot size={16} /> Launch Fullscreen Advisor <ArrowRight size={15} />
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        { title: "Maps Domination", prompt: "How to close ₹15,000 Local SEO retainers?", tag: "Playbook" },
                        { title: "Cafe Loyalty SaaS", prompt: "How to set up WhatsApp stamp cards?", tag: "Retention" },
                        { title: "God-Mode Audits", prompt: "How does PageSpeed + Meta Ads scoring work?", tag: "Outreach" },
                        { title: "VIP PR Broadcaster", prompt: "How to broadcast influencer Reels to 50+ groups?", tag: "PR Event" },
                      ].map((c, i) => (
                        <Link
                          key={i}
                          href="/advisor"
                          className="p-3.5 rounded-2xl bg-[#050609] border border-white/[0.06] hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-1.5 group/chip"
                        >
                          <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase">{c.tag}</span>
                          <p className="text-xs font-bold text-slate-300 group-hover/chip:text-indigo-300 font-display transition-colors">
                            {c.prompt}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* 2-Column: Player Status & Direct Engineering Dispatch */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4 space-y-6">
                      <PlayerStatusCard userData={userData} />
                    </div>

                    <div className="lg:col-span-8 space-y-6">
                      <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl">
                        <div className="border-b border-white/[0.08] pb-4">
                          <h2 className="text-2xl font-extrabold text-white font-display flex items-center gap-2.5">
                            <Terminal size={24} className="text-indigo-400" /> Direct Line to Amber Engineering
                          </h2>
                          <p className="text-xs text-slate-400 mt-1">
                            Need custom features, bespoke domain setup, or payment splitting? Dispatch a direct message to our development team.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <textarea 
                            value={advisorInput}
                            onChange={(e) => setAdvisorInput(e.target.value)}
                            placeholder="Type your message, custom domain question, or feature request..." 
                            className="w-full h-36 bg-[#050609] border border-white/10 p-4 text-white font-mono text-xs rounded-2xl transition-all resize-none outline-none focus:border-indigo-500 placeholder:text-slate-600"
                          />

                          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                            <a 
                              href={`https://wa.me/919638812047?text=Hi%20Amber,%20I'm%20on%20the%20Loyalties%20Dashboard!`} 
                              target="_blank" 
                              rel="noreferrer"
                              className="text-xs font-mono text-emerald-400 hover:underline flex items-center gap-1.5"
                            >
                              <Phone size={14} /> Prefer WhatsApp Direct? Click Here
                            </a>

                            <Button 
                              onClick={handleSendAdvisorTicket}
                              disabled={isSendingAdvisorMsg || !advisorInput.trim()}
                              className="w-full sm:w-auto h-11 px-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
                            >
                              <Send size={14} className="mr-2" /> Dispatch Ticket
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* TAB 6: SETTINGS                                            */}
              {/* ────────────────────────────────────────────────────────── */}
              {activeTab === "SETTINGS" && (
                <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-300">
                  <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl">
                    <h2 className="text-2xl font-extrabold text-white font-display">Account Settings</h2>
                    
                    <div className="space-y-4 font-mono text-xs">
                      <div>
                        <label className="text-slate-400 block mb-1 font-bold">Email Identifier</label>
                        <Input value={userData?.email || "Not Available"} disabled className="bg-[#050609] border-white/10 text-slate-300 h-11 rounded-xl" />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1 font-bold">Username</label>
                        <Input value={userData?.username || "Commander"} disabled className="bg-[#050609] border-white/10 text-slate-300 h-11 rounded-xl" />
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/[0.08] flex justify-between items-center">
                      <Button 
                        onClick={() => { logout(); router.push("/"); }}
                        variant="ghost" 
                        className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 text-xs font-bold font-mono"
                      >
                        <LogOut size={15} className="mr-2" /> Sign Out Session
                      </Button>

                      <Link href="/overseer" className="text-amber-400 text-xs font-mono font-bold hover:underline">
                        Overseer Console →
                      </Link>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </ScrollArea>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────────── */}
      {/* 3. INSPECT & CHECKOUT MODAL                                    */}
      {/* ────────────────────────────────────────────────────────────── */}
      {inspectItem && (
        <div className="fixed inset-0 z-[500] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="glass-card max-w-lg w-full rounded-3xl border border-white/10 p-6 md:p-8 space-y-6 shadow-2xl relative">
            <div className="flex justify-between items-start border-b border-white/[0.08] pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">{inspectItem.category}</span>
                <h3 className="text-2xl font-extrabold text-white font-display mt-0.5">{inspectItem.title}</h3>
              </div>
              <button 
                onClick={() => setInspectItem(null)} 
                className="w-8 h-8 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{inspectItem.description}</p>
              
              {/* Payment Summary */}
              <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400">Total Investment:</span>
                  <span className="text-lg font-bold text-emerald-400">₹{inspectItem.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Settlement Mode:</span>
                  <span className="text-slate-300">Direct UPI / 0% Commission</span>
                </div>
              </div>

              {/* UPI QR Code Container */}
              <div className="p-4 bg-white rounded-2xl text-center space-y-2 text-slate-900">
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600">Scan & Pay with any UPI App</p>
                <div className="w-32 h-32 mx-auto bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=9638812047@ybl%26pn=Amber%20Sharma%26am=${inspectItem.price}%26cu=INR`} 
                    alt="UPI QR Code" 
                    className="w-28 h-28" 
                  />
                </div>
                <p className="text-[10px] font-mono font-bold text-slate-700">UPI ID: 9638812047@ybl</p>
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.08] flex gap-3">
              <Button 
                onClick={() => setInspectItem(null)} 
                variant="ghost" 
                className="flex-1 h-12 text-xs font-bold text-slate-400 hover:text-white rounded-xl"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleConfirmPurchase}
                className="flex-1 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
              >
                <CheckCircle2 size={16} className="mr-2" /> I Have Transferred Funds
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────────── */}
      {/* 4. CODE VIEWER MODAL FOR UI POWER-UPS                          */}
      {/* ────────────────────────────────────────────────────────────── */}
      {viewingCodeComponent && (
        <div className="fixed inset-0 z-[500] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="glass-card max-w-2xl w-full rounded-3xl border border-white/10 p-6 md:p-8 space-y-6 shadow-2xl relative max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-white/[0.08] pb-4 shrink-0">
              <div className="flex items-center gap-3">
                <Code2 className="text-indigo-400" size={22} />
                <div>
                  <h3 className="text-xl font-extrabold text-white font-display">{viewingCodeComponent.name}</h3>
                  <span className="text-[10px] font-mono text-slate-400">React 19 + Tailwind CSS v4 Component</span>
                </div>
              </div>
              <button 
                onClick={() => setViewingCodeComponent(null)} 
                className="w-8 h-8 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#050609] p-4 rounded-2xl border border-white/[0.06] font-mono text-xs text-indigo-300 leading-relaxed custom-scrollbar">
              <pre>
{`// ⚡ ${viewingCodeComponent.name}
// Direct copy & drop into your Next.js project

import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";

export function ${viewingCodeComponent.id.replace(/[^a-zA-Z0-9]/g, "")}() {
  return (
    <div className="p-8 rounded-3xl bg-[#0e121b]/80 backdrop-blur-xl border border-white/10 shadow-2xl">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-mono mb-4">
        <Sparkles size={14} /> ${viewingCodeComponent.category}
      </div>
      <h2 className="text-3xl font-extrabold text-white mb-2">${viewingCodeComponent.name}</h2>
      <p className="text-slate-400 text-xs leading-relaxed max-w-md">${viewingCodeComponent.desc}</p>
    </div>
  );
}`}
              </pre>
            </div>

            <div className="pt-2 border-t border-white/[0.08] flex justify-between items-center shrink-0">
              <span className="text-[10px] font-mono text-slate-400">Instant Drop-in Component</span>
              <Button 
                onClick={() => {
                  navigator.clipboard.writeText(`// ${viewingCodeComponent.name}\nexport default function Component() { return <div className="glass-card p-6">${viewingCodeComponent.name}</div>; }`);
                  setHasCopiedCode(true);
                  toast.success("TSX Code Copied to Clipboard!");
                  setTimeout(() => setHasCopiedCode(false), 2000);
                }}
                className="h-11 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
              >
                {hasCopiedCode ? <><CheckCheck size={16} className="mr-2" /> Copied!</> : <><Copy size={16} className="mr-2" /> Copy TSX Code</>}
              </Button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}