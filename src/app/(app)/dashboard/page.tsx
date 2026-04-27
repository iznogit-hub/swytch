"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { 
  Home, Search, Eye, Blocks, X, 
  ShieldCheck, CheckCircle2, Cpu, 
  Globe, Megaphone, LayoutGrid, Terminal, Send,
  Loader2, AlertTriangle, QrCode, Zap, ArrowUpRight, Users,
  Activity, Settings, LogOut, Instagram,
  User, Lock as LockIcon, Smartphone, Trophy, Flame, Star, 
  Crown, Sparkles, Target as TargetIcon, Sword,
  Component, FolderGit2, BookOpen, MessageSquare, ExternalLink,
  ArrowLeft, Video, Share2, CreditCard, Camera, Layers,
  Rss, Award, Briefcase, PenTool, FileText, Crosshair, PlusCircle,
  Code2, TrendingUp, ZapIcon, Phone, Filter
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PlayerStatusCard from "@/components/ui/player-status-card";

// --- FIREBASE IMPORTS ---
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

// --- DATA IMPORTS ---
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";
import UILibrary, { UI_COMPONENTS } from "@/components/uilibrary";
import { PLAYBOOK_DATA } from "@/lib/playbook-data"; 

// ============================================================================
// 0. TYPES & CONSTANTS
// ============================================================================
type ViewState = 'HOME' | 'COMPONENTS' | 'PLAYBOOKS' | 'PROJECTS' | 'SETTINGS' | 'ADVISOR' | 'PLAYBOOK_READER';
type AssetType = 'template' | 'marketing' | 'component' | 'playbook';

interface OwnedAssets {
  templates: string[];
  marketing: string[];
  components: string[];
  playbooks: string[];
}

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties.space" };
const SUPPORT_PHONE = "+919638812047";

const XP_PER_ASSET = 35;
const BASE_LEVEL_XP = 120;
const STREAK_BONUS = 420;

// --- IMAGE RESOLVER & FALLBACK ---
const getImageSrc = (type: AssetType, id: string, data: any) => {
  if (data && typeof data.imageSrc === 'string' && data.imageSrc.trim() !== '') return data.imageSrc;
  if (data && typeof data.image === 'string' && data.image.trim() !== '') return data.image;
  switch (type) {
    case 'marketing': return `/images/marketing/${id}.jpg`;
    case 'component': return `/images/components/${id}.png`;
    case 'template': return `/images/sectors/${id}.png`;
    case 'playbook': return `/images/playbooks/${id}.jpg`;
    default: return `/images/default-${type}.png`;
  }
};

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  const target = e.target as HTMLImageElement;
  target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
};

// --- PLAYBOOKS DATA ---
const PLAYBOOKS_DATA: Record<string, any> = {
  "instagram-algorithm-hacker": { label: "IG Viral Blueprint", category: "Social Growth", icon: TrendingUp, textColor: "text-purple-500", glowColor: "bg-purple-600", description: "Trick the Reels algorithm to push your content to the Explore page and gain followers fast.", priceINR: 49 },
  "micro-influencer-blueprint": { label: "Local Influencer", category: "Networking", icon: Camera, textColor: "text-rose-500", glowColor: "bg-rose-600", description: "Use a targeted local following to get free food, clothes, and VIP entry at cafes and clubs.", priceINR: 49 },
  "youtube-shorts-domination": { label: "Faceless YouTube", category: "Video Creation", icon: Video, textColor: "text-red-500", glowColor: "bg-red-600", description: "Upload timing and title structures to guarantee views on Shorts and unlock Partner Program revenue.", priceINR: 29 },
  "meme-marketing-agency": { label: "Meme Page Empire", category: "Social Growth", icon: Share2, textColor: "text-yellow-400", glowColor: "bg-yellow-500", description: "Create viral memes for local brands and charge them for the organic traffic you drive.", priceINR: 49 },
  "local-cafe-loyalties": { label: "Cafe SaaS Setup", category: "Local Business", icon: CreditCard, textColor: "text-emerald-500", glowColor: "bg-emerald-600", description: "Build WhatsApp loyalty programs for local cafes to keep customers coming back.", priceINR: 49 },
  "google-maps-dominator": { label: "Google Maps SEO", category: "Local Search", icon: TargetIcon, textColor: "text-cyan-400", glowColor: "bg-cyan-500", description: "Rank local dhabas and salons #1 on Google Maps search results to drive foot traffic.", priceINR: 49 },
  "swiggy-zomato-optimizer": { label: "Zomato Optimizer", category: "E-Commerce", icon: Smartphone, textColor: "text-orange-500", glowColor: "bg-orange-600", description: "Rewrite menu descriptions and upload aesthetic photos to double online orders.", priceINR: 29 },
  "whatsapp-broadcast-marketing": { label: "WhatsApp Marketing", category: "Direct Sales", icon: MessageSquare, textColor: "text-green-500", glowColor: "bg-green-600", description: "Help clothing shops sell out their stock using highly targeted WhatsApp broadcast lists.", priceINR: 29 },
  "cold-dm-lead-gen": { label: "Cold DM Mastery", category: "Outbound Sales", icon: Crosshair, textColor: "text-red-500", glowColor: "bg-red-600", description: "Use Instagram and Twitter DMs to find foreign clients who need design/editing.", priceINR: 49 }
};

// --- DEVELOPERS ---
const DEVELOPERS = [
  { id: "st33ngy", name: "St33ngy", role: "Empire Founder & Warlord", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400", isVerified: true, handle: "st33ngy_n33ga" },
  { id: "amber", name: "Amber", role: "Lead System Architect", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400", isVerified: true, handle: "loyalties.space" },
  { id: "void", name: "Void Labs", role: "AI & Automation", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400", isVerified: true, handle: "" },
  { id: "neon", name: "NeonStack", role: "E-Commerce Infrastructure", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400", isVerified: true, handle: "" }
];

const AMBER_PROFILE = {
  name: "Amber",
  role: "Lead Developer & System Architect",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
  status: "Online"
};

// ============================================================================
// 1. REUSABLE SUB-COMPONENTS
// ============================================================================
const IframePreview = React.memo(({ id, scale = 4, className }: { id: string, scale?: number, className?: string }) => (
  <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
    <div className="origin-top-left pointer-events-none" style={{ width: `${scale * 100}%`, height: `${scale * 100}%`, transform: `scale(${1 / scale})` }}>
      <iframe src={`/niche/${id}/demo`} className="w-full h-full border-none pointer-events-none bg-black" scrolling="no" tabIndex={-1} loading="lazy" title={`Live Preview: ${id}`} />
    </div>
  </div>
));
IframePreview.displayName = "IframePreview";

const NeonCard = React.memo(({ children, glowColor = "cyan", className = "", onClick }: any) => (
  <div 
    onClick={onClick}
    className={cn(
      "group relative bg-[#0A0B0E] rounded-[2.5rem] border transition-all duration-500 overflow-hidden flex flex-col shadow-lg cursor-pointer",
      `border-white/5 hover:border-${glowColor}-500/30 hover:shadow-[0_0_30px_rgba(var(--color-${glowColor}-500),0.15)] hover:-translate-y-1`,
      className
    )}
  >
    <div className={cn(`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none`)} />
    {children}
  </div>
));
NeonCard.displayName = "NeonCard";

// ============================================================================
// MAIN DASHBOARD COMPONENT
// ============================================================================
export default function DashboardSPA() {
  const { userData, loading, isAdmin, updateDeployment, commitFeedback } = useAuth();
  const { play } = useSfx();
  const router = useRouter();
  
  // --- CORE STATE ---
  const [activeView, setActiveView] = useState<ViewState>('HOME');
  const [booting, setBooting] = useState(true);
  const [liveViewers, setLiveViewers] = useState(12402);
  
  const [selectedItem, setSelectedItem] = useState<{id: string, type: AssetType} | null>(null);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [activeAddons, setActiveAddons] = useState<Set<string>>(new Set());
  const [activeMicroAddons, setActiveMicroAddons] = useState<Set<string>>(new Set()); 
  
  const [checkoutItem, setCheckoutItem] = useState<{ id: string, type: AssetType } | null>(null);
  const [showQR, setShowQR] = useState(false);
  const [bundledTemplateId, setBundledTemplateId] = useState<string | null>(null); 

  const [supportMessage, setSupportMessage] = useState("");
  const [isSubmittingSupport, setIsSubmittingSupport] = useState(false);
  const [activePlaybookReaderId, setActivePlaybookReaderId] = useState<string | null>(null);

  // --- SEARCH & FILTER STATE ---
  const [globalSearch, setGlobalSearch] = useState("");

  // --- OWNED ASSETS ---
  const ownedAssets = useMemo<OwnedAssets>(() => {
    const rawTemplates = Array.isArray((userData?.deployment as any)?.ownedTemplates) ? ((userData?.deployment as any).ownedTemplates as string[]) : [];
    const rawMarketing = Array.isArray((userData?.deployment as any)?.ownedMarketing) ? ((userData?.deployment as any).ownedMarketing as string[]) : [];
    const rawComponents = Array.isArray((userData?.deployment as any)?.ownedComponents) ? ((userData?.deployment as any).ownedComponents as string[]) : [];
    const rawPlaybooks = Array.isArray((userData?.deployment as any)?.ownedPlaybooks) ? ((userData?.deployment as any).ownedPlaybooks as string[]) : [];

    const safeTemplates = [...rawTemplates];
    if (userData?.deployment?.selectedTemplate && userData?.deployment?.paymentStatus === "verified") {
      safeTemplates.push(userData.deployment.selectedTemplate);
    }

    return {
      templates: Array.from(new Set(safeTemplates.filter(Boolean))),
      marketing: Array.from(new Set(rawMarketing.filter(Boolean))),
      components: Array.from(new Set(rawComponents.filter(Boolean))),
      playbooks: Array.from(new Set(rawPlaybooks.filter(Boolean))),
    };
  }, [userData]);

  const hasBaseWebsite = ownedAssets.templates.length > 0 || ownedAssets.marketing.length > 0;
  const hasActivePlan = hasBaseWebsite || ownedAssets.playbooks.length > 0 || ownedAssets.components.length > 0;
  const paymentStatus = userData?.deployment?.paymentStatus || "idle";
  const isLive = userData?.websiteStatus === "live" && !!userData?.deployment?.vercelUrl;

  // --- GAMIFICATION ---
  const gamification = useMemo(() => {
    const totalAssets = ownedAssets.templates.length + ownedAssets.marketing.length + ownedAssets.playbooks.length + ownedAssets.components.length;
    const level = Math.max(1, Math.floor(totalAssets / 2) + 1);
    const maxXP = level * BASE_LEVEL_XP;
    const xp = (totalAssets * XP_PER_ASSET) % maxXP;
    const progress = Math.min(100, Math.round((xp / maxXP) * 100));
    const streak = Math.min(7, totalAssets + 3);
    const points = totalAssets * 420 + 1337 + (streak * STREAK_BONUS);

    return { level, xp, maxXP, progress, streak, points, totalAssets };
  }, [ownedAssets]);

  // --- EFFECTS ---
  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800);
    const viewerInterval = setInterval(() => setLiveViewers(prev => prev + Math.floor(Math.random() * 50) - 20), 3000);
    return () => { clearTimeout(timer); clearInterval(viewerInterval); };
  }, []);

  // --- HANDLERS ---
  const switchView = useCallback((view: ViewState) => {
    play("click"); 
    setActiveView(view); 
    setIsInspectorOpen(false); 
    setGlobalSearch(""); 
  }, [play]);

  const openInspector = useCallback((id: string, type: AssetType, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); 
    setSelectedItem({ id, type }); 
    setActiveAddons(new Set()); 
    setActiveMicroAddons(new Set()); 
    setBundledTemplateId(null);
    setIsInspectorOpen(true);
  }, []);

  const handleOpenPlaybookReader = useCallback((id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActivePlaybookReaderId(id);
    switchView('PLAYBOOK_READER');
  }, [switchView]);

  const toggleAddon = useCallback((addonId: string) => {
    play("hover");
    setActiveAddons(prev => { const next = new Set(prev); next.has(addonId) ? next.delete(addonId) : next.add(addonId); return next; });
  }, [play]);

  const toggleMicroAddon = useCallback((compId: string) => {
    play("hover");
    setActiveMicroAddons(prev => { const next = new Set(prev); next.has(compId) ? next.delete(compId) : next.add(compId); return next; });
  }, [play]);

  const handleOpenCheckout = useCallback(() => {
    if (hasBaseWebsite && selectedItem?.type !== 'component' && selectedItem?.type !== 'playbook') {
        const proceed = window.confirm("You have an active plan. New purchase will replace current node. Proceed?");
        if (!proceed) return;
    }
    play("click"); 
    setCheckoutItem(selectedItem); 
    setShowQR(false); 
    setIsInspectorOpen(false);
  }, [hasBaseWebsite, selectedItem, play]);

  const handleGenerateInvoice = useCallback(() => { play("success"); setShowQR(true); }, [play]);

  const handleConfirmPayment = async () => {
    play("success"); 
    setShowQR(false);
    const deploymentUpdate: any = { paymentStatus: "pending_verification", startTime: Date.now() };
    
    if (checkoutItem!.type === 'marketing') deploymentUpdate.ownedMarketing = [...ownedAssets.marketing, checkoutItem!.id]; 
    else if (checkoutItem!.type === 'template') { 
      deploymentUpdate.ownedTemplates = [...ownedAssets.templates, checkoutItem!.id]; 
      deploymentUpdate.selectedAddons = Array.from(activeAddons);
      deploymentUpdate.ownedComponents = Array.from(activeMicroAddons);
    } else if (checkoutItem!.type === 'component') {
      deploymentUpdate.ownedComponents = [...ownedAssets.components, checkoutItem!.id];
      if (!hasBaseWebsite && bundledTemplateId) deploymentUpdate.ownedTemplates = [...ownedAssets.templates, bundledTemplateId];
    } else if (checkoutItem!.type === 'playbook') {
      deploymentUpdate.ownedPlaybooks = [...ownedAssets.playbooks, checkoutItem!.id];
      if (!hasBaseWebsite && bundledTemplateId) deploymentUpdate.ownedTemplates = [...ownedAssets.templates, bundledTemplateId];
    }
    
    await updateDeployment(deploymentUpdate);
    setCheckoutItem(null);
    toast.success("PAYMENT RECEIVED", { description: "Asset compiled to your Projects." });
  };

  const handleSendSupportMessage = useCallback(async () => {
    if (!supportMessage.trim()) return;
    setIsSubmittingSupport(true); play("click");
    try { 
      await commitFeedback(supportMessage); 
      setSupportMessage(""); 
      play("success"); 
      toast.success("MESSAGE SENT"); 
    } 
    catch (e) { toast.error("FAILED TO SEND"); } 
    finally { setIsSubmittingSupport(false); }
  }, [supportMessage, commitFeedback, play]);

  const handleLogout = useCallback(async () => {
    play("click");
    await signOut(auth);
    router.push("/");
  }, [play, router]);

  // --- CHECKOUT MATH ---
  const checkoutCalc = useMemo(() => {
    if (!checkoutItem) return { data: null, totalINR: 0 };
    let data: any = null;
    let total = 0;
    
    if (checkoutItem.type === 'marketing') {
      data = MARKETING_PACKAGES[checkoutItem.id];
      total = data?.price || 0; 
    } else if (checkoutItem.type === 'template') {
      data = NICHE_DATA[checkoutItem.id];
      const base = 499; 
      const addons = Array.from(activeAddons).reduce((sum, id) => { const a = data.addons?.find((a: any) => a.id === id); return sum + (a ? a.price : 0); }, 0);
      const micros = Array.from(activeMicroAddons).reduce((sum, compId) => { const c = UI_COMPONENTS.find(c => c.id === compId); return sum + (c ? c.price : 0); }, 0);
      total = base + addons + micros;
    } else if (checkoutItem.type === 'playbook') {
      const pbKey = Object.keys(PLAYBOOKS_DATA).find(k => k === checkoutItem.id);
      data = pbKey ? PLAYBOOKS_DATA[pbKey] : { priceINR: 49, label: "Strategic Playbook" };
      total = data.priceINR || 49;
      if (!hasBaseWebsite) total += 499;
    } else {
      data = UI_COMPONENTS.find(c => c.id === checkoutItem.id);
      total = data?.price || 0;
      if (!hasBaseWebsite) total += 499;
    }
    return { data, totalINR: total };
  }, [checkoutItem, activeAddons, activeMicroAddons, hasBaseWebsite]);

  const isCheckoutValid = () => {
     if (!hasBaseWebsite && (checkoutItem?.type === 'component' || checkoutItem?.type === 'playbook') && !bundledTemplateId) return false;
     return true;
  };

  // --- FILTERED DATA ---
  const filteredTemplates = useMemo(() => Object.entries(NICHE_DATA).filter(([_, niche]: [string, any]) => !globalSearch || niche.label.toLowerCase().includes(globalSearch.toLowerCase())), [globalSearch]);
  const filteredMarketing = useMemo(() => Object.entries(MARKETING_PACKAGES).filter(([_, pkg]: [string, any]) => !globalSearch || pkg.label.toLowerCase().includes(globalSearch.toLowerCase())), [globalSearch]);

  // ==========================================
  // RENDERER: HOME / VAULT
  // ==========================================
  const renderHome = () => {
    const primaryOwnedId = ownedAssets.marketing[0] || ownedAssets.templates[0];
    const primaryOwnedType = ownedAssets.marketing[0] ? 'marketing' : 'template';
    const primaryOwnedData = primaryOwnedType === 'marketing' && primaryOwnedId ? MARKETING_PACKAGES[primaryOwnedId] : primaryOwnedType === 'template' && primaryOwnedId ? NICHE_DATA[primaryOwnedId] : null;

    return (
      <div className="animate-in fade-in duration-500 space-y-12">
        {/* GAMIFICATION HUD */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between bg-gradient-to-r from-[#1a1428] to-[#121212] border border-cyan-500/30 rounded-3xl p-8 shadow-[0_0_40px_-10px] shadow-cyan-600/20">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-400 flex items-center justify-center text-3xl font-black text-white shadow-[0_0_25px_-5px] shadow-cyan-400 animate-pulse">
                {gamification.level}
              </div>
              <div className="absolute -top-1 -right-1 bg-emerald-400 text-[10px] font-bold px-2 py-px rounded-full flex items-center gap-px text-black shadow-lg">
                <Crown size={12} /> LV
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase italic">APNA EMPIRE</h1>
                <div className="flex items-center gap-1 text-amber-400">
                  <Flame size={22} className="animate-pulse" />
                  <span className="font-mono text-xl font-bold">{gamification.streak}</span>
                </div>
              </div>
              <p className="text-zinc-400 font-medium flex items-center gap-2">
                <span className="font-mono text-emerald-400">LOYALTY POINTS</span>
                <span className="text-2xl font-black text-white">{gamification.points.toLocaleString()}</span>
                <Sparkles size={18} className="text-yellow-400" />
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-md w-full">
            <div className="flex justify-between text-xs font-mono mb-2 text-zinc-400 font-bold tracking-widest">
              <span>LVL {gamification.level}</span>
              <span>{gamification.xp} / {gamification.maxXP} XP</span>
            </div>
            <div className="h-3 bg-black/60 rounded-3xl overflow-hidden border border-white/10 shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 transition-all duration-1000 ease-out"
                style={{ width: `${gamification.progress}%` }}
              />
            </div>
            <div className="text-[10px] font-mono text-center mt-2 text-purple-400 font-bold tracking-widest">NEXT UNLOCK: {gamification.maxXP - gamification.xp} XP</div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="text-center">
              <div className="text-cyan-400 font-black text-3xl">{gamification.totalAssets}</div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 font-bold mt-1">Assets Owned</div>
            </div>
            <div className="h-9 w-px bg-white/10" />
            <div className="flex flex-col gap-2">
              <div className="px-4 py-1.5 bg-black/40 border border-emerald-400/30 rounded-2xl flex items-center gap-2 text-emerald-400 text-[10px] font-black tracking-widest uppercase">
                <Trophy size={14} /> {ownedAssets.playbooks.length} Playbooks
              </div>
              <div className="px-4 py-1.5 bg-black/40 border border-cyan-400/30 rounded-2xl flex items-center gap-2 text-cyan-400 text-[10px] font-black tracking-widest uppercase">
                <Star size={14} /> {ownedAssets.components.length} Power-Ups
              </div>
            </div>
          </div>
        </div>

        {/* DYNAMIC TOP ASSET SHOWCASE */}
        {hasBaseWebsite && primaryOwnedData && (
          <section className="relative rounded-3xl overflow-hidden border border-cyan-400/30 bg-gradient-to-br from-[#181818] to-[#0f0f1a] shadow-2xl flex flex-col md:flex-row items-center gap-8 p-8 md:p-12 w-full">
             <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#22d3ee20_10%,transparent)] pointer-events-none" />
             <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-3xl overflow-hidden border-2 border-white/10 bg-black shadow-[0_0_60px_-10px] shadow-cyan-500/40">
               <img src={getImageSrc(primaryOwnedType, primaryOwnedId, primaryOwnedData)} alt="" onError={handleImageError} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500 scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
             </div>
             <div className="relative z-10 flex-1">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/70 border border-emerald-400/40 rounded-3xl mb-4 shadow-inner">
                  {isLive ? (
                    <><CheckCircle2 size={14} className="text-emerald-400 animate-pulse" /><span className="font-mono text-[10px] font-black text-emerald-400 uppercase tracking-[2px]">LIVE EMPIRE NODE</span></>
                  ) : paymentStatus === "pending_verification" ? (
                    <><AlertTriangle size={14} className="text-amber-400 animate-pulse" /><span className="font-mono text-[10px] font-black text-amber-400 uppercase tracking-[2px]">VERIFICATION IN PROGRESS</span></>
                  ) : (
                    <><ShieldCheck size={14} className="text-white" /><span className="font-mono text-[10px] font-black text-white uppercase tracking-[2px]">VAULT MASTERED</span></>
                  )}
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-2 uppercase italic">{primaryOwnedData.label}</h2>
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest font-mono mb-6 flex items-center gap-2">
                  Type: {primaryOwnedType === 'marketing' ? 'GROWTH PROTOCOL' : 'ARCHITECTURE FRAMEWORK'} <span className="text-zinc-600">•</span> <span className="text-cyan-400">RARITY: EPIC</span>
                </p>
                
                <div className="flex gap-4 max-w-md">
                  {isLive ? (
                    <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center h-14 bg-gradient-to-r from-white to-cyan-300 text-black font-black text-xs uppercase tracking-widest rounded-3xl hover:scale-105 transition-all shadow-[0_0_30px_-5px] shadow-cyan-400">
                      LAUNCH EMPIRE <ArrowUpRight size={18} className="ml-2" />
                    </a>
                  ) : (
                    <button onClick={() => switchView('PROJECTS')} className="flex-1 flex items-center justify-center h-14 bg-transparent border-2 border-white/30 hover:border-white text-white font-black tracking-widest uppercase rounded-3xl transition-all hover:shadow-[0_0_25px_-5px] hover:shadow-white">
                      <Settings size={20} className="mr-3" /> MANAGE NODE
                    </button>
                  )}
                </div>
             </div>
          </section>
        )}

        {/* ─── FULL ARCHITECTURES (Landing Page Style Cards) ─── */}
        <section>
          <div className="flex items-end justify-between mb-8 border-b border-white/5 pb-4">
            <h2 className="text-3xl font-black tracking-tighter text-white flex items-center gap-3 uppercase italic"><LayoutGrid className="text-cyan-400" size={28} /> Full Architectures</h2>
            <span className="text-[10px] font-black text-zinc-500 px-5 h-8 rounded-3xl bg-white/5 flex items-center uppercase tracking-widest hidden sm:flex">RARE • EPIC • LEGENDARY</span>
          </div>
          
          {filteredTemplates.length === 0 ? (
            <div className="py-20 text-center text-zinc-500 font-mono text-sm uppercase tracking-widest">No architectures found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTemplates.map(([id, niche]: [string, any], index: number) => {
                const isOwned = ownedAssets.templates.includes(id);
                const rarity = index % 3 === 0 ? "LEGENDARY" : index % 2 === 0 ? "EPIC" : "RARE";
                const rarityColor = rarity === "LEGENDARY" ? "text-amber-400 border-amber-400/30 bg-amber-400/10" : rarity === "EPIC" ? "text-purple-400 border-purple-400/30 bg-purple-400/10" : "text-cyan-400 border-cyan-400/30 bg-cyan-400/10";
                
                return (
                  <NeonCard key={id} glowColor="cyan" className="p-0 overflow-hidden flex flex-col group h-full" onClick={(e: any) => openInspector(id, 'template', e)}>
                    {/* Full Bleed Image Header */}
                    <div className="relative h-48 sm:h-56 overflow-hidden bg-black shrink-0 border-b border-white/5">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] to-transparent z-10" />
                      <img 
                        src={getImageSrc('template', id, niche)} 
                        alt={niche.label} 
                        onError={handleImageError}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                         <span className={cn("text-[9px] font-black uppercase px-3 py-1 rounded-full border backdrop-blur-md", rarityColor)}>
                           {rarity}
                         </span>
                      </div>
                      
                      <div className="absolute top-4 right-4 z-20">
                         {isOwned && <span className="bg-emerald-500 text-black text-[9px] font-black uppercase px-3 py-1 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]">OWNED</span>}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6 flex flex-col flex-1 relative z-20 bg-[#0A0B0E]">
                      <h3 className="text-2xl font-black text-white mb-1 uppercase tracking-tight italic group-hover:text-cyan-400 transition-colors">{niche.label}</h3>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-4">{niche.category}</p>
                      
                      <p className="text-sm text-zinc-400 line-clamp-2 font-medium mb-6">
                        {niche.description}
                      </p>

                      {/* Tech Stack Mini-Icons */}
                      <div className="flex items-center gap-2 mb-8 mt-auto">
                         <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center" title="React Engine"><Code2 size={14} className="text-zinc-400"/></span>
                         <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center" title="Modular Layers"><Layers size={14} className="text-zinc-400"/></span>
                         <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center" title="Edge Optimized"><ZapIcon size={14} className="text-zinc-400"/></span>
                      </div>

                      {/* Pricing Footer CTA */}
                      <div className="flex items-center justify-between pt-5 border-t border-white/5">
                        <div className="flex flex-col">
                           {niche.originalPrice && <span className="text-xs text-zinc-600 line-through font-mono font-bold tracking-widest">₹{niche.originalPrice.toLocaleString()}</span>}
                           <span className="text-2xl font-black text-white tracking-tighter">₹{niche.basePrice ? niche.basePrice.toLocaleString() : "499"}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link 
                            href={`/niche/${id}/demo`}
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center justify-center h-12 px-5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all bg-white/5 hover:bg-white/10 text-white border border-white/10"
                          >
                            <ExternalLink size={14} className="mr-1.5" /> Demo
                          </Link>
                          <button 
                            onClick={(e) => { e.stopPropagation(); openInspector(id, 'template', e); }}
                            className={cn("h-12 px-6 rounded-full text-[10px] font-black uppercase tracking-widest transition-all", isOwned ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-white text-black hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]")}
                          >
                            {isOwned ? 'MANAGE' : 'INSPECT'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </NeonCard>
                );
              })}
            </div>
          )}
        </section>

        {/* GROWTH PROTOCOLS */}
        <section className="pt-8 border-t border-white/5 mt-12">
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-white/5">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3"><TrendingUp className="text-emerald-400" size={28} /> Growth Packages</h2>
          </div>
          
          {filteredMarketing.length === 0 ? (
             <div className="py-20 text-center text-zinc-500 font-mono text-sm uppercase tracking-widest">No protocols found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMarketing.map(([id, pkg]: [string, any]) => (
                <NeonCard key={id} glowColor="emerald" className="p-5 md:flex-row gap-6 items-center md:items-start" onClick={(e: any) => openInspector(id, 'marketing', e)}>
                  <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0 shadow-inner rounded-2xl overflow-hidden bg-black border border-white/10 group-hover:border-emerald-500/50 transition-colors">
                    <img src={getImageSrc('marketing', id, pkg)} onError={handleImageError} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700 pointer-events-none" alt="" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-black/40 backdrop-blur-sm">
                       <button onClick={(e) => { e.stopPropagation(); openInspector(id, 'marketing', e); }} className="bg-emerald-500 text-black font-black text-[10px] uppercase tracking-widest px-6 py-2.5 rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)] pointer-events-auto">
                          INSPECT
                       </button>
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left flex flex-col justify-between h-full pointer-events-none">
                    <div>
                      <div className="text-[10px] font-black font-mono text-emerald-400 uppercase tracking-widest mb-2">Protocol • Live</div>
                      <h3 className="text-2xl font-black text-white mb-2 uppercase">{pkg.label}</h3>
                      <p className="text-sm text-zinc-400 mb-4 line-clamp-2 leading-relaxed font-medium">{pkg.description}</p>
                    </div>
                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="text-lg font-black text-white">₹{pkg.price.toLocaleString()}/mo</span>
                      <span className={cn("px-4 py-2 rounded-3xl text-[9px] font-black uppercase tracking-widest transition-colors", ownedAssets.marketing.includes(id) ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50" : "bg-white text-black")}>
                        {ownedAssets.marketing.includes(id) ? 'DEPLOYED' : 'INSPECT'}
                      </span>
                    </div>
                  </div>
                </NeonCard>
              ))}
            </div>
          )}
        </section>

        {/* ─── LEGENDARY PARTNERS ─── */}
        <section className="pt-16 border-t border-white/5 mt-12">
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-white/5">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3">
              <Crown className="text-amber-400" size={28} /> Legendary Partners
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEVELOPERS.map((dev) => (
              <div key={dev.id} className="bg-[#0A0B0E] p-6 rounded-[2.5rem] transition-all duration-300 group relative flex flex-col items-center text-center border border-white/5 hover:border-cyan-400/30 shadow-lg hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] pointer-events-none" />
                
                <div className="relative w-28 h-28 mb-5 rounded-3xl overflow-hidden shadow-inner bg-black border border-white/10 ring-4 ring-transparent group-hover:ring-cyan-400/20 transition-all z-10">
                    <img src={dev.image} alt={dev.name} onError={handleImageError} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                    {dev.isVerified && <div className="absolute -top-1 -right-1 bg-emerald-400 text-black w-8 h-8 rounded-full flex items-center justify-center shadow-lg"><CheckCircle2 size={16} /></div>}
                </div>
                
                <h3 className="text-white font-black truncate w-full flex items-center justify-center gap-1.5 text-lg uppercase tracking-tight group-hover:text-cyan-400 transition-colors z-10">
                  {dev.name}
                </h3>
                <p className="text-[10px] font-black uppercase font-mono text-zinc-500 mt-1 tracking-widest z-10">{dev.role}</p>
                
                {dev.handle && (
                  <a href={`https://instagram.com/${dev.handle}`} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2 rounded-full text-[10px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors z-10 shadow-inner">
                    <Instagram size={14} /> @{dev.handle}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>
    );
  };

  // ==========================================
  // RENDERER: PROJECTS
  // ==========================================
  const renderProjects = () => (
    <div className="animate-in fade-in duration-500 space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 border-b border-white/5 pb-8">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white flex items-center gap-4 italic">
            My Empire <FolderGit2 className="text-emerald-500" size={40} />
          </h1>
          <p className="text-sm font-medium text-zinc-400">Live nodes • Injected hacks • Unlocked power-ups</p>
        </div>
      </div>

      {hasActivePlan && (
        <div className="bg-gradient-to-br from-emerald-900/20 to-[#0A0B0E] border border-emerald-500/20 p-8 rounded-[2.5rem] flex flex-col sm:flex-row items-center gap-8 shadow-lg relative overflow-hidden hover:border-emerald-500/40 transition-colors">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-[60px] rounded-full pointer-events-none" />
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-3xl overflow-hidden border-2 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
               <img src={AMBER_PROFILE.image} onError={handleImageError} className="w-full h-full object-cover" alt="Amber" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-emerald-500 border-2 border-[#121212] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)] flex items-center justify-center text-black">
              <Cpu size={14} />
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left z-10">
            <div className="text-[10px] font-black font-mono text-emerald-400 uppercase tracking-widest mb-2 flex items-center justify-center sm:justify-start gap-1.5">
              YOUR PERSONAL ARCHITECT • BETA
            </div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight">{AMBER_PROFILE.name}</h3>
            <p className="text-sm text-zinc-400 font-medium">{AMBER_PROFILE.role}</p>
          </div>
          <div className="z-10 w-full sm:w-auto">
             <Button onClick={() => switchView('ADVISOR')} className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase tracking-widest text-[10px] h-14 rounded-full transition-all shadow-lg px-8">
               Message Amber
             </Button>
          </div>
        </div>
      )}

      {hasActivePlan && (
        <div className="bg-[#0A0B0E] border border-white/5 p-6 md:p-8 rounded-[2.5rem] relative overflow-hidden shadow-inner">
           <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500" />
           <div className="flex items-center justify-between mb-5 pl-2 border-b border-white/5 pb-5">
              <h4 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Terminal size={18} className="text-emerald-500"/> Developer Log & Feedback
              </h4>
              <span className="text-[9px] font-black font-mono text-emerald-500 uppercase bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">System Sync: Live</span>
           </div>
           <p className="text-sm text-zinc-400 font-mono leading-relaxed pl-2 whitespace-pre-wrap">
              {userData?.deployment?.adminFeedback || (
                paymentStatus === "verified" 
                  ? `> [AMBER]: Payment verified. Assets unlocked.\n> [AMBER]: Integrating source code into your repository.\n> [AMBER]: All modules functional and ready for deployment.`
                  : `> [SYSTEM]: Waiting for payment verification.\n> [SYSTEM]: UPI intent received. Verifying transaction ID...`
              )}
           </p>
           {(!userData?.deployment?.adminFeedback && paymentStatus !== "verified") && (
             <div className="mt-6 pl-2">
               <a href={`tel:${SUPPORT_PHONE}`} className="inline-flex items-center gap-2 text-[10px] font-black font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">
                  <Phone size={14} /> Call Support to Expedite Verification
               </a>
             </div>
           )}
        </div>
      )}

      {!hasActivePlan ? (
        <div className="bg-[#0A0B0E] border border-white/5 rounded-[3rem] p-16 text-center flex flex-col items-center shadow-lg mt-12">
          <FolderGit2 size={64} className="text-zinc-600 mb-8" />
          <h3 className="text-3xl font-black text-white mb-3 uppercase tracking-tight">Empire Empty</h3>
          <p className="text-zinc-500 mb-8 font-medium text-lg">Aapne abhi tak koi framework ya playbook unlock nahi kiya hai.</p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => switchView('HOME')} className="bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-lg">Vault Dekhein</Button>
            <a href={`tel:${SUPPORT_PHONE}`} className="flex items-center justify-center bg-[#121212] text-white hover:bg-white/10 font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-inner border border-white/10">
              <Phone size={16} className="mr-2" /> Talk to Advisor
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-16">
          {ownedAssets.templates.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4 flex items-center gap-3">
                Deployed Architectures <span className="text-[10px] text-emerald-400 font-black font-mono tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">LIVE</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.templates.map(id => {
                  const niche = NICHE_DATA[id]; if(!niche) return null;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-6 rounded-[2rem] border border-white/5 hover:border-emerald-500/30 flex flex-col shadow-lg transition-all group">
                      <div className="flex items-center gap-5 mb-6">
                        <div className="w-20 h-20 rounded-2xl bg-[#121212] overflow-hidden shrink-0 border border-white/10 relative">
                           <img src={getImageSrc('template', id, niche)} onError={handleImageError} alt="" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div>
                          <h3 className="font-black text-white uppercase tracking-tight text-lg leading-tight">{niche.label}</h3>
                          <div className="text-[10px] font-black font-mono text-emerald-400 uppercase flex items-center gap-2 mt-2 tracking-widest"><div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"/> Status: {paymentStatus}</div>
                        </div>
                      </div>
                      <Link href={`/niche/${id}`} className="mt-auto w-full h-12 bg-white/5 hover:bg-emerald-500 hover:text-black text-white rounded-full flex items-center justify-center text-[10px] font-black uppercase tracking-widest transition-colors border border-white/5">
                         <Settings size={16} className="mr-2"/> Manage Node
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {ownedAssets.marketing.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4">Active Protocols</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.marketing.map(id => {
                  const pkg = MARKETING_PACKAGES[id]; if(!pkg) return null;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-6 rounded-[2rem] border border-white/5 flex flex-col shadow-lg hover:border-emerald-500/30 transition-all group">
                      <div className="flex items-center gap-5 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center shrink-0 border border-white/10 overflow-hidden">
                          <img src={getImageSrc('marketing', id, pkg)} onError={handleImageError} alt="" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div>
                          <h3 className="font-black text-white uppercase tracking-tight text-lg leading-tight">{pkg.label}</h3>
                          <div className="text-[9px] font-black font-mono text-emerald-500 uppercase mt-2 tracking-widest">Monthly Retainer Active</div>
                        </div>
                      </div>
                      <Button className="mt-auto w-full h-12 bg-white/5 hover:bg-white hover:text-black text-white rounded-full text-[10px] font-black uppercase tracking-widest border border-white/5 transition-colors">View Reports</Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {ownedAssets.playbooks.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4">Unlocked Playbooks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.playbooks.map(id => {
                  const pb = Object.entries(PLAYBOOKS_DATA).find(([k]) => k === id)?.[1] || { label: "Playbook", glowColor: "bg-cyan-500", icon: BookOpen, textColor: "text-cyan-400", category: "Knowledge Base" };
                  const PbIcon = pb.icon;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-6 rounded-[2rem] border border-white/5 flex flex-col shadow-lg relative overflow-hidden hover:border-purple-500/30 transition-all group">
                      <div className={cn("absolute -top-10 -right-10 w-32 h-32 blur-[60px] rounded-full opacity-10", pb.glowColor)} />
                      <div className="flex items-center gap-5 mb-8 relative z-10">
                        <div className={cn("w-16 h-16 rounded-2xl bg-black flex items-center justify-center shrink-0 border border-white/10", pb.textColor)}>
                           <PbIcon size={28} />
                        </div>
                        <div>
                          <h3 className="font-black text-white uppercase tracking-tight text-lg leading-tight">{pb.label}</h3>
                          <div className="text-[9px] font-black font-mono text-zinc-500 uppercase mt-2 tracking-widest">{pb.category}</div>
                        </div>
                      </div>
                      <Button 
                        onClick={(e) => handleOpenPlaybookReader(id, e)} 
                        className="mt-auto w-full h-12 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest relative z-10 transition-colors"
                      >
                        Open Playbook <ArrowUpRight size={16} className="ml-2"/>
                      </Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {ownedAssets.components.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4">Injected UI Power-Ups</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {ownedAssets.components.map(id => {
                  const comp = UI_COMPONENTS.find(c => c.id === id); if(!comp) return null;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-5 rounded-[2rem] border border-white/5 flex flex-col shadow-lg hover:border-cyan-500/30 transition-all group">
                      <div className="aspect-video rounded-xl bg-black overflow-hidden mb-4 border border-white/10"><img src={getImageSrc('component', id, comp)} onError={handleImageError} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt=""/></div>
                      <h3 className="font-black text-white text-sm mb-2 uppercase tracking-tight">{comp.name}</h3>
                      <div className="text-[9px] font-black font-mono text-cyan-400 uppercase mt-auto flex items-center gap-1.5 tracking-widest"><CheckCircle2 size={12}/> Code Unlocked</div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );

  // ==========================================
  // RENDERER: PLAYBOOKS
  // ==========================================
  const renderPlaybooks = () => {
    const allPlaybooks = Object.entries(PLAYBOOKS_DATA);
    const filteredPlaybooks = allPlaybooks.filter(([_, pb]) => !globalSearch || pb.label.toLowerCase().includes(globalSearch.toLowerCase()));

    const unlocked = filteredPlaybooks.filter(([id]) => ownedAssets.playbooks.includes(id));
    const available = filteredPlaybooks.filter(([id]) => !ownedAssets.playbooks.includes(id));

    const renderGrid = (items: [string, any][], isOwned: boolean) => (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map(([id, pb]) => {
          const PbIcon = pb.icon;
          return (
            <NeonCard key={id} glowColor={pb.glowColor.replace("bg-", "")} onClick={(e: any) => { e.stopPropagation(); isOwned ? handleOpenPlaybookReader(id, e) : openInspector(id, 'playbook', e); }}>
               <div className="flex justify-between items-start mb-8 relative z-10 pointer-events-none">
                 <div className={cn("w-16 h-16 rounded-3xl bg-black border border-white/10 flex items-center justify-center shadow-inner", pb.textColor)}>
                    <PbIcon size={32} />
                 </div>
                 {isOwned && <div className="px-4 py-1.5 bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-[10px] font-black tracking-widest uppercase rounded-full">MASTERED</div>}
               </div>
               <h3 className="text-2xl font-black text-white mb-2 relative z-10 uppercase italic tracking-tight pointer-events-none">{pb.label}</h3>
               <p className="text-[10px] font-black font-mono text-zinc-500 uppercase tracking-widest mb-4 relative z-10 pointer-events-none">{pb.category}</p>
               <p className="text-sm text-zinc-400 line-clamp-3 mb-8 leading-relaxed font-medium relative z-10 pointer-events-none">{pb.description}</p>
               
               <div className="flex items-center justify-between border-t border-white/5 pt-6 relative z-10 mt-auto">
                  {!isOwned && <span className="font-black text-2xl text-white pointer-events-none">₹{pb.priceINR}</span>}
                  {isOwned ? (
                    <Button 
                      onClick={(e) => handleOpenPlaybookReader(id, e)} 
                      className="w-full h-12 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/50 rounded-full text-[10px] font-black uppercase tracking-widest transition-all"
                    >
                      OPEN VAULT <ArrowUpRight size={16} className="ml-2"/>
                    </Button>
                  ) : (
                    <span className="text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-full transition-all border border-white/10 text-white hover:bg-white hover:text-black pointer-events-none">
                      INSPECT HACK
                    </span>
                  )}
               </div>
            </NeonCard>
          )
        })}
      </div>
    );

    return (
      <div className="animate-in fade-in duration-500 space-y-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 border-b border-white/5 pb-8">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white flex items-center gap-4 italic">
              Strategy Vault <BookOpen className="text-purple-500" size={40} />
            </h1>
            <p className="text-sm font-medium text-zinc-400">Underground playbooks. Viral scripts. Own the internet. {!hasBaseWebsite && <span className="text-orange-400 font-bold ml-2">*Base Setup Required</span>}</p>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black font-mono bg-purple-500/10 border border-purple-500/20 text-purple-400 px-6 h-10 rounded-full tracking-widest">
            <Star size={14} /> {unlocked.length} MASTERED • {allPlaybooks.length} TOTAL
          </div>
        </div>

        {filteredPlaybooks.length === 0 ? (
           <div className="py-20 text-center text-zinc-500 font-mono text-sm uppercase tracking-widest">No playbooks found.</div>
        ) : (
          <>
            {unlocked.length > 0 && (
              <div className="mb-16">
                <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3 uppercase tracking-tight italic">
                  <CheckCircle2 className="text-emerald-500" size={28} /> Mastered Hacks
                </h2>
                {renderGrid(unlocked, true)}
              </div>
            )}

            <div>
               <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tight italic">Available Exploits</h2>
               {renderGrid(available, false)}
            </div>
          </>
        )}
      </div>
    );
  };

  // ==========================================
  // RENDERER: ADVISOR
  // ==========================================
  const renderAdvisor = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500 w-full max-w-6xl mx-auto">
       <div className="bg-[#0A0B0E] border border-white/5 rounded-[2.5rem] p-2 overflow-hidden shadow-2xl h-fit">
           <PlayerStatusCard userData={userData} />
           
           <div className="p-8 border-t border-white/5 flex items-center gap-6 bg-[#121212] rounded-b-[2rem]">
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-500/50 p-1 bg-black">
                   <img src={AMBER_PROFILE.image} onError={handleImageError} className="w-full h-full object-cover rounded-full" alt="Amber" />
                </div>
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 border-2 border-[#181818] rounded-full flex items-center justify-center shadow-lg"><Cpu size={10} className="text-black" /></div>
              </div>
              <div>
                 <h4 className="text-white font-black uppercase text-lg tracking-tight">{AMBER_PROFILE.name}</h4>
                 <div className="text-[10px] font-black font-mono text-emerald-400 uppercase tracking-widest mt-1 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> {AMBER_PROFILE.role}</div>
              </div>
           </div>
       </div>
       <div className="bg-[#0A0B0E] border border-white/5 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-2xl flex flex-col">
          <h3 className="font-black uppercase tracking-[-1px] text-2xl text-white mb-6 flex items-center gap-3">
            <MessageSquare size={24} className="text-emerald-500" /> Direct Channel
          </h3>
          <p className="text-sm text-zinc-400 font-medium mb-8 leading-relaxed">Custom UI integrations, architecture adjustments, ya playbook advice chahiye? Mujhe direct message bhejein.</p>
          <div className="relative z-10 flex-1 flex flex-col">
            <textarea value={supportMessage} onChange={(e) => setSupportMessage(e.target.value)} placeholder="Type your message to Amber..." className="w-full flex-1 min-h-[150px] bg-black border border-white/10 p-6 text-sm text-emerald-400 font-mono focus:border-emerald-500/50 outline-none resize-none rounded-2xl transition-all placeholder:text-zinc-600 shadow-inner" />
            <Button onClick={handleSendSupportMessage} disabled={isSubmittingSupport || !supportMessage.trim()} className="w-full mt-6 bg-emerald-500 hover:bg-emerald-400 text-black font-black tracking-widest uppercase text-[10px] h-14 rounded-full transition-all shadow-lg">
              {isSubmittingSupport ? <Loader2 className="animate-spin" size={16} /> : <><Send size={16} className="mr-2"/> Send Message</>}
            </Button>
          </div>
       </div>
    </div>
  );

  // ==========================================
  // RENDERER: SETTINGS
  // ==========================================
  const renderSettings = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-[#0A0B0E] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
        <h3 className="text-3xl font-black text-white mb-8 flex items-center gap-4 uppercase tracking-[-1px] italic"><Terminal size={28} className="text-emerald-500" /> Connected Links</h3>
        <div className="border border-white/5 p-6 md:p-8 rounded-3xl bg-[#121212] shadow-inner">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center border border-white/10 shrink-0"><Instagram className="text-emerald-500" size={28} /></div>
            <div className="flex-1 w-full">
              <label className="block font-mono text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Instagram Target</label>
              <div className="flex flex-col sm:flex-row gap-4">
                <Input placeholder="@yourbusiness" className="flex-1 font-mono bg-black border-white/10 text-white h-14 rounded-2xl focus:border-emerald-500/50 transition-colors shadow-inner px-5" />
                <Button className="bg-white text-black hover:bg-zinc-200 font-black text-[10px] uppercase tracking-widest h-14 px-8 rounded-2xl transition-colors shadow-lg">Establish Link</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#0A0B0E] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
         <h3 className="text-3xl font-black text-white mb-8 flex items-center gap-4 uppercase tracking-[-1px] italic"><LockIcon size={28} className="text-red-500" /> Security Override</h3>
         <Button onClick={handleLogout} className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-black border border-red-500/20 font-black uppercase tracking-widest text-[10px] h-14 px-10 rounded-full transition-all">Disconnect Session</Button>
      </div>
    </div>
  );

  // ==========================================
  // RENDERER: PLAYBOOK READER
  // ==========================================
  const renderPlaybookReader = () => {
    if (!activePlaybookReaderId) return null;
    
    const meta = Object.entries(PLAYBOOKS_DATA).find(([k]) => k === activePlaybookReaderId)?.[1] || {
      label: "Tactical Blueprint",
      textColor: "text-cyan-400",
      icon: BookOpen
    };
    const content = PLAYBOOK_DATA[activePlaybookReaderId];
    const ReaderIcon = meta.icon;

    if (!content || !content.modules) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertTriangle size={48} className="text-orange-500 mb-4" />
          <h2 className="text-2xl font-black text-white uppercase">Payload Missing</h2>
          <p className="text-zinc-500 mt-2">Is playbook ka content abhi database mein sync nahi hua hai.</p>
          <Button onClick={() => switchView('PLAYBOOKS')} className="mt-8 bg-white text-black rounded-full hover:bg-zinc-200 text-xs font-black tracking-widest uppercase">Go Back</Button>
        </div>
      );
    }

    return (
      <div className="animate-in fade-in duration-500 space-y-8 max-w-5xl mx-auto">
        <button 
          onClick={() => switchView('PLAYBOOKS')} 
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={14} /> Back to Vault
        </button>
        
        <div className="bg-[#0A0B0E] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-12 border-b border-white/5 pb-8">
            <div className={cn("w-24 h-24 rounded-3xl flex items-center justify-center bg-black border border-white/10 shrink-0", meta?.textColor)}>
              <ReaderIcon size={40} />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-black text-white uppercase italic">{meta?.label}</h1>
              <p className="text-emerald-400 font-mono tracking-widest mt-2 text-sm uppercase flex items-center gap-2">
                <CheckCircle2 size={16} /> Classified Training Modules
              </p>
            </div>
          </div>

          <div className="space-y-16">
            {content.modules.map((mod: any, i: number) => (
              <div key={mod.id}>
                <h2 className="text-2xl font-black text-white mb-8 uppercase border-l-4 border-emerald-500 pl-4">
                  {mod.title}
                </h2>
                
                <div className="space-y-6">
                  {mod.questions?.map((q: any, j: number) => (
                    <div key={q.id} className="bg-[#121212] border border-white/5 p-6 md:p-8 rounded-3xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[40px] rounded-full pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
                      
                      <h3 className="font-bold text-white text-lg mb-6 leading-relaxed"><span className="text-emerald-500 mr-2 font-mono">Q{j+1}.</span> {q.question}</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        {Object.entries(q.options).map(([key, value]) => (
                          <div key={key} className={cn("p-5 rounded-2xl bg-black border text-sm transition-all", q.correctAnswer === key ? "border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.15)] text-emerald-50" : "border-white/10 text-zinc-400")}>
                            <strong className={cn("mr-2 font-black text-lg", q.correctAnswer === key ? "text-emerald-400" : "text-white/50")}>{key}</strong> {value as string}
                          </div>
                        ))}
                      </div>
                      
                      <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl relative z-10">
                        <p className="text-[10px] font-black font-mono text-emerald-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <Zap size={14} className="fill-emerald-400" /> The Strategy Logic
                        </p>
                        <p className="text-sm text-emerald-50 leading-relaxed font-medium">
                          {q.reveal}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ==========================================
  // APP INSPECTOR MODAL UI
  // ==========================================
  const renderAppInspectorModal = () => {
    if (!isInspectorOpen || !selectedItem) return null;
    
    let inspectorData: any = {};
    if(selectedItem.type === 'template') inspectorData = NICHE_DATA[selectedItem.id];
    else if(selectedItem.type === 'marketing') inspectorData = MARKETING_PACKAGES[selectedItem.id];
    else if(selectedItem.type === 'playbook') {
        const pbMeta = Object.entries(PLAYBOOKS_DATA).find(([k]) => k === selectedItem.id)?.[1] || { label: "Playbook", priceINR: 49 };
        const pbContent = PLAYBOOK_DATA[selectedItem.id] || {};
        inspectorData = { ...pbContent, ...pbMeta };
    }
    else inspectorData = UI_COMPONENTS.find(c => c.id === selectedItem.id) || {};

    if(!inspectorData || (!inspectorData.label && !inspectorData.name)) return null;

    const isOwned = 
      (selectedItem.type === 'template' && ownedAssets.templates.includes(selectedItem.id)) ||
      (selectedItem.type === 'marketing' && ownedAssets.marketing.includes(selectedItem.id)) ||
      (selectedItem.type === 'playbook' && ownedAssets.playbooks.includes(selectedItem.id)) ||
      (selectedItem.type === 'component' && ownedAssets.components.includes(selectedItem.id));

    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
        <div className="w-full max-w-4xl bg-[#0A0B0E] border border-white/10 rounded-[2.5rem] flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.8)] max-h-[90vh] overflow-hidden animate-in zoom-in-95 relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
          
          {/* Modal Header */}
          <div className="p-6 md:p-8 flex justify-between items-center border-b border-white/5 bg-[#121212]/50 relative z-10 shrink-0">
            <div className="font-black text-white text-[10px] uppercase tracking-widest font-mono flex items-center gap-3">
              <Blocks size={18} className="text-cyan-500" /> {selectedItem.type === 'component' ? 'Component_Inspector' : selectedItem.type === 'playbook' ? 'Playbook_Overview' : 'App_Inspector'}
            </div>
            <button onClick={() => setIsInspectorOpen(false)} className="text-zinc-500 hover:text-white bg-white/5 hover:bg-white/10 p-2.5 rounded-full transition-colors"><X size={18} /></button>
          </div>
          
          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar relative z-10">
            <div className="flex flex-col md:flex-row gap-12">
               <div className="w-full md:w-1/2 space-y-6 shrink-0">
                 <div className={cn("w-full rounded-3xl overflow-hidden bg-black border border-white/5 relative shadow-inner", selectedItem.type === 'component' ? "aspect-video" : "aspect-square")}>
                   {(selectedItem.type === 'template' || selectedItem.type === 'marketing') ? (
                     <IframePreview id={selectedItem.id} scale={3.5} className="opacity-80" />
                   ) : (
                     <img src={getImageSrc(selectedItem.type, selectedItem.id, inspectorData)} onError={handleImageError} className="w-full h-full object-cover opacity-80" alt="" />
                   )}
                 </div>
                 <div>
                   <h3 className="text-3xl md:text-4xl font-black text-white mb-3 uppercase tracking-tighter italic">{inspectorData.label || inspectorData.name}</h3>
                   <p className="text-sm text-zinc-400 leading-relaxed font-medium">{inspectorData.description || inspectorData.desc}</p>
                 </div>
               </div>
               
               <div className="w-full md:w-1/2 space-y-8">
                  {selectedItem.type === 'component' ? (
                    <div className="bg-black border border-white/5 p-8 rounded-3xl space-y-5 shadow-inner font-mono text-xs text-zinc-400">
                       <h4 className="text-[10px] font-black text-white uppercase tracking-widest border-b border-white/5 pb-4 font-sans flex items-center gap-3"><Code2 size={18} className="text-cyan-500"/> Dependencies</h4>
                       <p className="pl-4 border-l-2 border-white/10">{`> React 18+ / Next.js`}</p><p className="pl-4 border-l-2 border-white/10">{`> Tailwind CSS`}</p><p className="pl-4 border-l-2 border-white/10">{`> Framer Motion`}</p>
                       <p className="text-cyan-400 mt-8 border-t border-white/5 pt-5">{`// 100% Modifiable Source Code included in payload.`}</p>
                    </div>
                  ) : (
                    <div className="bg-black border border-white/5 p-8 rounded-3xl space-y-5 shadow-inner">
                      <h4 className="text-[10px] font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">
                        {selectedItem.type === 'playbook' ? 'Curriculum Includes' : 'Aapko Kya Milega:'}
                      </h4>
                      <ul className="space-y-4">
                        {inspectorData.features?.map((feat: string, i: number) => (
                          <li key={i} className="flex items-start gap-4 text-sm text-zinc-300 font-medium">
                             <CheckCircle2 size={20} className={cn("shrink-0 mt-0.5", selectedItem.type === 'playbook' ? inspectorData.textColor : "text-cyan-500")} /> {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Addons Selection */}
                  {!isOwned && selectedItem.type === 'template' && inspectorData.addons && (
                    <div className="space-y-5 pt-4">
                      <h4 className="text-[10px] font-black text-white flex items-center justify-between uppercase tracking-widest border-b border-white/5 pb-4">
                        Extra Upgrades <span className="text-[9px] text-zinc-500 font-mono bg-white/5 px-3 py-1 rounded-full">Optional</span>
                      </h4>
                      <div className="space-y-3">
                        {inspectorData.addons.map((addon: any) => {
                          const isSelected = activeAddons.has(addon.id);
                          return (
                            <div key={addon.id} onClick={() => toggleAddon(addon.id)} className={cn("p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between group", isSelected ? "bg-[#181818] border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.15)]" : "bg-black border-white/5 hover:border-white/10")}>
                              <div>
                                <div className={cn("text-sm font-black uppercase tracking-tight transition-colors", isSelected ? "text-white" : "text-zinc-400")}>{addon.name}</div>
                                <div className="text-[10px] font-black font-mono text-cyan-400 mt-1.5">+₹{addon.price.toLocaleString()}</div>
                              </div>
                              <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all", isSelected ? "bg-cyan-500 border-cyan-500 text-black" : "border-zinc-700 group-hover:border-zinc-500")}>
                                {isSelected && <CheckCircle2 size={14} strokeWidth={4} />}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Base Setup Warning */}
                  {!isOwned && !hasBaseWebsite && (selectedItem.type === 'component' || selectedItem.type === 'playbook') && (
                     <div className="bg-orange-500/10 border border-orange-500/20 p-5 rounded-2xl mt-8">
                       <p className="text-[10px] font-black font-mono text-orange-400 uppercase tracking-widest leading-relaxed flex items-start gap-2">
                         <AlertTriangle size={16} className="shrink-0"/> <span>Base Setup Required (+₹499). Checkout pe select karein.</span>
                       </p>
                     </div>
                  )}
               </div>
            </div>
          </div>

          {/* Modal Footer (Dynamic CTA) */}
          <div className="p-6 md:p-8 border-t border-white/5 bg-[#121212]/80 flex flex-col sm:flex-row justify-between items-center gap-6 shrink-0 relative z-10 rounded-b-[2.5rem]">
             {isOwned ? (
               <>
                 <div>
                   <div className="text-[10px] font-black font-mono text-emerald-500 uppercase tracking-widest mb-2 flex items-center gap-2"><CheckCircle2 size={16}/> Asset Owned</div>
                   <div className="text-2xl font-black text-white uppercase tracking-tighter italic">Ready for Deployment</div>
                 </div>
                 <Button onClick={() => { setIsInspectorOpen(false); switchView(selectedItem.type === 'playbook' ? 'PLAYBOOKS' : 'PROJECTS'); }} className="w-full sm:w-auto bg-white hover:bg-zinc-200 text-black font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-lg hover:scale-105">
                   {selectedItem.type === 'playbook' ? 'Go to Vault' : 'Manage in Projects'}
                 </Button>
               </>
             ) : (
               <>
                 <div>
                   <div className="text-[10px] font-black font-mono text-zinc-500 uppercase tracking-widest mb-1">Total Payload</div>
                   <div className="text-4xl font-black text-white tracking-tighter">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                 </div>
                 <Button onClick={handleOpenCheckout} className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-105">
                   Proceed to Checkout
                 </Button>
               </>
             )}
          </div>
        </div>
      </div>
    );
  };

  // ==========================================
  // MAIN RENDER
  // ==========================================
  if (loading || booting) {
    return (
      <div className="flex h-screen items-center justify-center bg-black font-mono text-cyan-400 text-sm tracking-[3px] uppercase">
        <Loader2 className="mr-4 animate-spin" size={24} />
        BOOTING EMPIRE CORE v2.4...
      </div>
    );
  }

  return (
    <main className="flex h-screen bg-[#020202] text-zinc-300 font-sans overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200 relative">
      
      {/* Ambient noise */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
      
      {/* ─── LEFT SIDEBAR (NAV MATRIX) ─── */}
      <aside className="w-[280px] flex-col gap-3 p-4 shrink-0 hidden md:flex z-10 bg-transparent border-r border-white/5 relative">
        <div className="bg-[#0A0B0E] rounded-[2.5rem] p-8 flex flex-col gap-6 border border-white/5 mb-2 shadow-lg">
          <div className="flex items-center gap-4 text-white font-black uppercase tracking-tighter text-xl cursor-default">
            <LayoutGrid size={28} className="text-cyan-500" /> <span>Loyalties Core</span>
          </div>
        </div>

        <div className="bg-[#0A0B0E] rounded-[2.5rem] p-5 flex-1 overflow-y-auto flex flex-col border border-white/5 custom-scrollbar shadow-inner relative">
          <div className="space-y-2 mb-8 relative z-10">
            <div className="px-5 py-3 text-[10px] font-black font-mono uppercase tracking-widest text-zinc-600 mb-2">Discovery</div>
            <button onClick={() => switchView('HOME')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'HOME' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><Home size={20} className={activeView === 'HOME' ? "text-cyan-400" : ""}/> Web Apps & Growth</button>
            <button onClick={() => switchView('COMPONENTS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'COMPONENTS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><Component size={20} className={activeView === 'COMPONENTS' ? "text-cyan-400" : ""}/> UI Library</button>
            <button onClick={() => switchView('PLAYBOOKS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'PLAYBOOKS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><BookOpen size={20} className={activeView === 'PLAYBOOKS' ? "text-purple-400" : ""}/> Strategy Playbooks</button>
          </div>

          <div className="space-y-2 mb-8 relative z-10">
             <div className="px-5 py-3 text-[10px] font-black font-mono uppercase tracking-widest text-zinc-600 mb-2">Management</div>
             <button onClick={() => switchView('PROJECTS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'PROJECTS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><FolderGit2 size={20} className={activeView === 'PROJECTS' ? "text-emerald-400" : ""}/> My Projects</button>
             <button onClick={() => switchView('ADVISOR')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'ADVISOR' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><MessageSquare size={20} className={activeView === 'ADVISOR' ? "text-cyan-400" : ""}/> Support Chat</button>
          </div>

          <div className="mt-auto space-y-2 border-t border-white/5 pt-6 relative z-10">
             {isAdmin && <Link href="/overseer" className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all text-orange-500/80 hover:text-orange-500 hover:bg-orange-500/10"><Terminal size={20}/> Root_Access</Link>}
             <button onClick={() => switchView('SETTINGS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'SETTINGS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><Settings size={20}/> System Settings</button>
             <button onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all text-red-500/80 hover:text-red-500 hover:bg-red-500/10"><LogOut size={20}/> Disconnect</button>
          </div>
        </div>
      </aside>

      {/* ─── CENTER CONSOLE ─── */}
      <section className={cn("flex-1 flex flex-col min-w-0 bg-[#0A0B0E]/80 backdrop-blur-3xl rounded-[2.5rem] my-4 mr-4 overflow-y-auto relative scroll-smooth custom-scrollbar transition-all duration-500 border border-white/5 shadow-2xl z-20")}>
        
        {/* Sticky Header with Search */}
        <header className="sticky top-0 z-40 px-6 sm:px-10 py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-black/80 backdrop-blur-2xl border-b border-white/5">
          <div className="flex items-center gap-4 w-full sm:w-1/3">
             <div className="font-black text-white text-xl sm:text-2xl tracking-tighter uppercase italic truncate">
                {activeView.replace('_', ' ')}
             </div>
          </div>
          
          {/* Global Search Bar */}
          {(activeView === 'HOME' || activeView === 'PLAYBOOKS' || activeView === 'COMPONENTS') && (
            <div className="w-full sm:w-1/3 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-hover:text-cyan-400 transition-colors" size={18} />
              <Input 
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="SEARCH ARCHITECTURES, PLAYBOOKS..."
                className="w-full bg-[#121212] border-white/10 text-white font-mono text-xs h-12 pl-12 rounded-full focus:border-cyan-500/50 shadow-inner placeholder:text-zinc-600 transition-all"
              />
            </div>
          )}

          <div className="flex items-center gap-3 sm:gap-6 shrink-0 w-full sm:w-1/3 justify-end">
             <a href={`tel:${SUPPORT_PHONE}`} className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full hover:bg-cyan-500/20 transition-colors cursor-pointer">
                <Phone size={14} className="text-cyan-400" />
                <span className="font-mono text-[10px] text-cyan-400 uppercase font-black tracking-widest">Support</span>
             </a>
             <div className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full cursor-default">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] text-emerald-400 uppercase font-black tracking-widest">Sys_Live</span>
             </div>
             <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#181818] flex items-center justify-center text-white font-black border border-white/10 uppercase shadow-inner text-lg cursor-default">
               {userData?.username?.charAt(0) || "U"}
             </div>
             <button onClick={handleLogout} className="md:hidden h-10 w-10 flex items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-black transition-colors" title="Log Out">
               <LogOut size={16} />
             </button>
          </div>
        </header>

        {/* Dynamic Content Body */}
        <div className="p-6 sm:p-8 md:p-12 pb-40">
           {activeView === 'HOME' && renderHome()}
           {activeView === 'COMPONENTS' && <UILibrary onInspect={(id) => openInspector(id, 'component')} selectedItemId={selectedItem?.type === 'component' ? selectedItem.id : null} />}
           {activeView === 'PLAYBOOKS' && renderPlaybooks()}
           {activeView === 'PROJECTS' && renderProjects()}
           {activeView === 'ADVISOR' && renderAdvisor()}
           {activeView === 'SETTINGS' && renderSettings()}
           {activeView === 'PLAYBOOK_READER' && renderPlaybookReader()}
        </div>
      </section>

      {/* ─── APP INSPECTOR MODAL ─── */}
      {renderAppInspectorModal()}

      {/* ─── CHECKOUT MODAL ─── */}
      {checkoutItem && checkoutCalc.data && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="w-full max-w-xl bg-[#0A0B0E] border border-white/10 rounded-[3rem] flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden max-h-[90dvh] relative">
            <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center shrink-0 bg-[#121212]/50">
              <div className="font-mono text-[10px] font-black uppercase text-white flex items-center gap-3 tracking-widest">
                 {showQR ? <QrCode className="text-cyan-500" size={18} /> : <ShieldCheck className="text-cyan-500" size={18} />}
                 <span>{showQR ? "Payment Gateway" : "Secure Handshake"}</span>
              </div>
              <button onClick={() => setCheckoutItem(null)} className="text-zinc-500 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2.5 rounded-full"><X size={18}/></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
               {!showQR ? (
                 <div className="space-y-10">
                   <div className="space-y-4">
                     <div className="font-mono text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                       <span>Selected Asset</span>
                       {checkoutItem.type === 'template' && <span className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full border border-cyan-500/20 ml-2">LAUNCH PRICE</span>}
                     </div>
                     <div className="bg-black border border-white/5 p-6 rounded-[2rem] flex items-center gap-6 shadow-inner">
                       <div className={cn("relative rounded-2xl overflow-hidden shrink-0 border border-white/10 bg-[#121212]", checkoutItem.type === 'component' ? "w-32 h-20" : "w-24 h-24")}>
                         {(checkoutItem.type === 'template' || checkoutItem.type === 'marketing') ? (
                           <IframePreview id={checkoutItem.id} scale={4} className="opacity-80" />
                         ) : (
                           <img src={getImageSrc(checkoutItem.type, checkoutItem.id, checkoutCalc.data)} onError={handleImageError} alt={checkoutCalc.data.label || checkoutCalc.data.name} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                         )}
                       </div>
                       <div className="flex-1 overflow-hidden">
                         <div className="font-black text-2xl text-white leading-tight truncate uppercase tracking-tight">{checkoutCalc.data.label || checkoutCalc.data.name}</div>
                         <div className="font-mono text-[10px] font-black text-zinc-500 mt-2 uppercase tracking-widest">{checkoutItem.type}</div>
                       </div>
                       <div className="text-right font-mono">
                         {checkoutItem.type === 'template' && <div className="text-xs text-zinc-600 line-through font-bold">₹{checkoutCalc.data.basePrice?.toLocaleString()}</div>}
                         <div className="font-black text-3xl text-cyan-400 tracking-tighter">₹{checkoutItem.type === 'template' ? 499 : checkoutItem.type === 'playbook' ? checkoutCalc.data.priceINR : checkoutCalc.data.price?.toLocaleString()}</div>
                       </div>
                     </div>
                   </div>
                   
                   {!hasBaseWebsite && (checkoutItem.type === 'component' || checkoutItem.type === 'playbook') && (
                      <div className="space-y-4 pt-6 border-t border-white/5">
                         <div className="font-mono text-[10px] text-orange-500 uppercase tracking-widest flex items-center gap-2 font-black">
                           <AlertTriangle size={16}/> Core Architecture Required
                         </div>
                         <div className="bg-orange-500/10 border border-orange-500/20 p-8 rounded-[2rem]">
                           <p className="text-sm text-orange-400/90 mb-6 leading-relaxed font-bold">
                             Aap base website ke bina components ya playbooks deploy nahi kar sakte. Ek base framework chunein (+₹499).
                           </p>
                           <select 
                             value={bundledTemplateId || ""}
                             onChange={(e) => setBundledTemplateId(e.target.value)}
                             className="w-full bg-black border border-orange-500/30 text-white font-black text-sm p-5 rounded-2xl outline-none focus:border-orange-500 shadow-inner uppercase tracking-wide cursor-pointer"
                           >
                             <option value="">Select Base Framework...</option>
                             {Object.entries(NICHE_DATA).map(([id, n]: [string, any]) => (
                               <option key={id} value={id}>{n.label}</option>
                             ))}
                           </select>
                         </div>
                      </div>
                   )}

                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center py-10 animate-in fade-in zoom-in-95">
                   <div className="flex gap-4 mb-10 font-mono">
                     <span className="text-[10px] font-black text-white border border-white/10 bg-black px-5 py-2.5 rounded-full uppercase tracking-widest">GPay</span>
                     <span className="text-[10px] font-black text-white border border-white/10 bg-black px-5 py-2.5 rounded-full uppercase tracking-widest">PhonePe</span>
                     <span className="text-[10px] font-black text-white border border-white/10 bg-black px-5 py-2.5 rounded-full uppercase tracking-widest">Paytm</span>
                   </div>
                   
                   <div className="hidden sm:block bg-white p-5 mx-auto w-fit mb-10 rounded-[2.5rem] border-[10px] border-[#121212] shadow-[0_0_60px_rgba(255,255,255,0.15)]">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+checkoutCalc.totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="UPI QR" className="w-64 h-64 sm:w-72 sm:h-72" />
                   </div>
                   
                   <div className="block sm:hidden w-full mb-8">
                     <a 
                       href={`upi://pay?pa=${MERCHANT.vpa}&pn=${MERCHANT.name}&am=${checkoutCalc.totalINR}&cu=INR&tn=LOYALTIES_DEPLOY`}
                       className="flex items-center justify-center w-full h-16 bg-cyan-500 text-black rounded-full font-black text-xl shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:bg-cyan-400 active:scale-95 transition-all"
                     >
                       Pay ₹{checkoutCalc.totalINR.toLocaleString()} via App
                     </a>
                     <p className="text-[10px] text-zinc-500 mt-4 flex justify-center gap-2 items-center font-mono uppercase tracking-widest font-black">
                       <ZapIcon size={12} className="text-cyan-500"/> Opens GPay, PhonePe, or Paytm
                     </p>
                   </div>
                   
                   <div className="font-mono text-[10px] font-black text-cyan-500 uppercase tracking-widest mb-4 flex items-center gap-2"><LockIcon size={16}/> Encrypted Channel</div>
                   <div className="hidden sm:block text-6xl font-black text-white mb-6 tracking-tighter">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                   <p className="hidden sm:block text-sm font-medium text-zinc-500 text-center max-w-xs leading-relaxed">Apni preferred UPI app se scan karein aur payment complete karein.</p>
                 </div>
               )}
            </div>

            <div className="p-6 md:p-8 bg-[#121212]/80 border-t border-white/5 shrink-0 rounded-b-[3rem]">
               {!showQR ? (
                 <>
                   <div className="flex justify-between items-end mb-8 font-mono">
                     <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Total Payble Amount</div>
                     <div className="text-4xl font-black text-cyan-400 leading-none tracking-tighter">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                   </div>
                   <Button onClick={handleGenerateInvoice} disabled={!isCheckoutValid()} className="w-full h-16 bg-white text-black hover:bg-zinc-200 font-black tracking-widest uppercase rounded-full transition-all text-xs shadow-[0_0_20px_rgba(255,255,255,0.2)] disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:shadow-none hover:scale-105">
                     INITIATE TRANSFER
                   </Button>
                 </>
               ) : (
                 <div className="space-y-4">
                   <Button onClick={handleConfirmPayment} className="w-full h-16 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 font-black tracking-widest uppercase rounded-full transition-all flex items-center justify-center gap-3 text-xs shadow-inner hover:scale-105">
                     <CheckCircle2 size={20} /> PAYMENT DONE
                   </Button>
                   <div className="text-center pt-2">
                     <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-black flex items-center justify-center gap-2">
                       Paid but waiting? 
                       <a href={`tel:${SUPPORT_PHONE}`} className="text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1 bg-cyan-500/10 px-3 py-1.5 rounded-full border border-cyan-500/20">
                         <Phone size={12} /> Call Support
                       </a>
                     </p>
                   </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      )}

      {/* ─── BOTTOM "NOW PLAYING" STATUS BAR ─── */}
      <footer className="fixed bottom-0 left-0 right-0 h-[90px] bg-black/90 border-t border-white/5 px-6 sm:px-8 flex items-center justify-between z-40 backdrop-blur-3xl">
        <div className="flex items-center gap-5 w-[50%] md:w-[30%] min-w-[200px]">
           <div className="bg-[#121212] rounded-2xl overflow-hidden relative border border-white/10 shadow-lg shrink-0 w-16 h-16 flex items-center justify-center">
             <LayoutGrid className="text-zinc-600" size={24} />
           </div>
           <div className="overflow-hidden hidden sm:block">
             <p className="text-base font-black text-white uppercase tracking-tight truncate">Empire Terminal</p>
             <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1.5 font-bold">Node Status: <span className={isLive ? "text-emerald-500" : "text-orange-500"}>{isLive ? "Active" : "Idle"}</span></p>
           </div>
        </div>

        <div className="hidden md:flex flex-col items-center gap-3 w-[40%] max-w-md">
           <div className="flex items-center gap-4 text-zinc-400"><span className="text-[9px] font-black uppercase tracking-widest bg-white/5 px-5 py-2 rounded-full text-zinc-400 border border-white/10 shadow-inner">Network Telemetry</span></div>
           <div className="w-full flex items-center gap-4 text-[10px] font-black text-zinc-500 font-mono uppercase tracking-widest"><Activity size={16} className="text-cyan-500" /><div className="flex-1 h-1.5 bg-[#181818] rounded-full relative overflow-hidden border border-white/5"><div className="absolute top-0 left-0 h-full w-full bg-cyan-500/50 rounded-full animate-pulse shadow-[0_0_15px_rgba(34,211,238,0.5)]" /></div><span>Optimal</span></div>
        </div>

        <div className="flex items-center justify-end gap-6 w-[50%] md:w-[30%] min-w-[200px]">
          {isLive && <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-emerald-400 text-zinc-400 transition-colors p-2 text-[10px] font-black uppercase tracking-widest font-mono border border-transparent hover:border-emerald-500/30 rounded-full bg-white/5 hover:bg-emerald-500/10 px-4" title="Open Site">Deploy Link <ExternalLink size={14} /></a>}
        </div>
      </footer>
    </main>
  );
}