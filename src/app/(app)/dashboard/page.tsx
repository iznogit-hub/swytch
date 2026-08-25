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

const NeonCard = React.memo(({ children, glowColor = "purple", className = "", onClick }: any) => (
  <div 
    onClick={onClick}
    className={cn(
      "group relative bg-white rounded-2xl border border-slate-200 transition-all duration-300 overflow-hidden flex flex-col shadow-xs hover:shadow-md hover:border-[#9146FF]/40 cursor-pointer",
      className
    )}
  >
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
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-[#F0E6FF] text-[#9146FF] border border-purple-200 flex items-center justify-center text-2xl font-black shadow-xs">
                {gamification.level}
              </div>
              <div className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-px rounded-full flex items-center gap-px shadow-xs">
                <Crown size={10} /> LV
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex items-baseline gap-2">
                <h1 className="text-2xl font-extrabold text-[#1F1F23] tracking-tight">Client Dashboard</h1>
                <div className="flex items-center gap-1 text-amber-500">
                  <Flame size={18} />
                  <span className="text-sm font-bold">{gamification.streak}</span>
                </div>
              </div>
              <p className="text-xs text-[#6B6B76] font-medium flex items-center gap-2">
                <span>Loyalty Points:</span>
                <span className="text-sm font-bold text-[#1F1F23]">{gamification.points.toLocaleString()}</span>
                <Sparkles size={14} className="text-amber-500" />
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-md w-full">
            <div className="flex justify-between text-xs font-semibold mb-1.5 text-slate-500">
              <span>Level {gamification.level}</span>
              <span>{gamification.xp} / {gamification.maxXP} XP</span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div 
                className="h-full bg-[#9146FF] transition-all duration-700 ease-out"
                style={{ width: `${gamification.progress}%` }}
              />
            </div>
            <div className="text-[10px] text-center mt-1 text-[#9146FF] font-semibold">Next level unlock: {gamification.maxXP - gamification.xp} XP</div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="text-center">
              <div className="text-[#9146FF] font-extrabold text-2xl">{gamification.totalAssets}</div>
              <div className="text-[10px] text-slate-500 font-semibold mt-0.5">Assets Owned</div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex flex-col gap-1.5">
              <div className="px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-1.5 text-emerald-700 text-xs font-semibold">
                <Trophy size={12} /> {ownedAssets.playbooks.length} Playbooks
              </div>
              <div className="px-3 py-1 bg-purple-50 border border-purple-200 rounded-lg flex items-center gap-1.5 text-[#9146FF] text-xs font-semibold">
                <Star size={12} /> {ownedAssets.components.length} Power-Ups
              </div>
            </div>
          </div>
        </div>

        {/* DYNAMIC TOP ASSET SHOWCASE */}
        {hasBaseWebsite && primaryOwnedData && (
          <section className="relative rounded-2xl overflow-hidden border border-purple-200 bg-white shadow-xs flex flex-col md:flex-row items-center gap-6 p-6 md:p-8 w-full">
             <div className="relative w-40 h-40 md:w-52 md:h-52 shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
               <img src={getImageSrc(primaryOwnedType, primaryOwnedId, primaryOwnedData)} alt="" onError={handleImageError} className="w-full h-full object-cover" />
             </div>
             <div className="relative z-10 flex-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full mb-3">
                  {isLive ? (
                    <><CheckCircle2 size={14} className="text-emerald-600" /><span className="text-xs font-bold text-emerald-700">Website Live</span></>
                  ) : paymentStatus === "pending_verification" ? (
                    <><AlertTriangle size={14} className="text-amber-600" /><span className="text-xs font-bold text-amber-700">Verification Pending</span></>
                  ) : (
                    <><ShieldCheck size={14} className="text-[#9146FF]" /><span className="text-xs font-bold text-[#9146FF]">Framework Ready</span></>
                  )}
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#1F1F23] mb-1">{primaryOwnedData.label}</h2>
                <p className="text-xs text-[#6B6B76] font-semibold mb-5">
                  Type: {primaryOwnedType === 'marketing' ? 'Growth Package' : 'Web Framework'}
                </p>
                
                <div className="flex gap-3 max-w-sm">
                  {isLive ? (
                    <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center h-11 bg-[#9146FF] hover:bg-[#772CE8] text-white font-semibold text-xs rounded-lg transition-colors shadow-xs">
                      Open Live Site <ArrowUpRight size={16} className="ml-1.5" />
                    </a>
                  ) : (
                    <button onClick={() => switchView('PROJECTS')} className="flex-1 flex items-center justify-center h-11 bg-white border border-slate-200 hover:bg-slate-50 text-[#1F1F23] font-semibold text-xs rounded-lg transition-colors shadow-xs">
                      <Settings size={16} className="mr-2" /> Manage Project
                    </button>
                  )}
                </div>
             </div>
          </section>
        )}

        {/* ─── FULL ARCHITECTURES ─── */}
        <section>
          <div className="flex items-center justify-between mb-6 border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold text-[#1F1F23] flex items-center gap-2"><LayoutGrid className="text-[#9146FF]" size={22} /> Industry Frameworks</h2>
          </div>
          
          {filteredTemplates.length === 0 ? (
            <div className="py-16 text-center text-[#6B6B76] text-sm">No frameworks found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map(([id, niche]: [string, any]) => {
                const isOwned = ownedAssets.templates.includes(id);
                
                return (
                  <NeonCard key={id} glowColor="purple" className="p-0 overflow-hidden flex flex-col group h-full" onClick={(e: any) => openInspector(id, 'template', e)}>
                    <div className="relative h-44 overflow-hidden bg-slate-100 shrink-0 border-b border-slate-200">
                      <img 
                        src={getImageSrc('template', id, niche)} 
                        alt={niche.label} 
                        onError={handleImageError}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      
                      <div className="absolute top-3 left-3 z-20">
                         <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-white/90 text-[#1F1F23] border border-slate-200 shadow-xs">
                           {niche.category}
                         </span>
                      </div>
                      
                      <div className="absolute top-3 right-3 z-20">
                         {isOwned && <span className="bg-emerald-600 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-md shadow-xs">OWNED</span>}
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1 bg-white">
                      <h3 className="text-lg font-bold text-[#1F1F23] mb-1 group-hover:text-[#9146FF] transition-colors">{niche.label}</h3>
                      <p className="text-xs text-[#6B6B76] line-clamp-2 mb-4 leading-relaxed">
                        {niche.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                        <div className="flex flex-col">
                           <span className="text-xl font-bold text-[#1F1F23]">₹{niche.basePrice ? niche.basePrice.toLocaleString() : "499"}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link 
                            href={`/niche/${id}/demo`}
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center justify-center h-9 px-3.5 rounded-lg text-xs font-semibold transition-colors bg-slate-100 hover:bg-slate-200 text-[#1F1F23]"
                          >
                            <ExternalLink size={14} className="mr-1" /> Demo
                          </Link>
                          <button 
                            onClick={(e) => { e.stopPropagation(); openInspector(id, 'template', e); }}
                            className={cn("h-9 px-4 rounded-lg text-xs font-semibold transition-colors", isOwned ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-[#9146FF] text-white hover:bg-[#772CE8]")}
                          >
                            {isOwned ? 'Manage' : 'Inspect'}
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

        {/* GROWTH PACKAGES */}
        <section className="pt-8 border-t border-slate-200 mt-10">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
            <h2 className="text-2xl font-bold text-[#1F1F23] flex items-center gap-2"><TrendingUp className="text-emerald-600" size={22} /> Growth Services</h2>
          </div>
          
          {filteredMarketing.length === 0 ? (
             <div className="py-16 text-center text-[#6B6B76] text-sm">No packages found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMarketing.map(([id, pkg]: [string, any]) => (
                <NeonCard key={id} glowColor="purple" className="p-5 md:flex-row gap-5 items-center md:items-start" onClick={(e: any) => openInspector(id, 'marketing', e)}>
                  <div className="relative w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img src={getImageSrc('marketing', id, pkg)} onError={handleImageError} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      <div className="text-[10px] font-bold text-[#9146FF] uppercase mb-1">Growth Tier</div>
                      <h3 className="text-xl font-bold text-[#1F1F23] mb-1">{pkg.label}</h3>
                      <p className="text-xs text-[#6B6B76] mb-3 line-clamp-2 leading-relaxed">{pkg.description}</p>
                    </div>
                    <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-lg font-bold text-[#1F1F23]">₹{pkg.price.toLocaleString()}</span>
                      <button onClick={(e) => { e.stopPropagation(); openInspector(id, 'marketing', e); }} className={cn("px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors", ownedAssets.marketing.includes(id) ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-[#9146FF] text-white hover:bg-[#772CE8]")}>
                        {ownedAssets.marketing.includes(id) ? 'Deployed' : 'Inspect'}
                      </button>
                    </div>
                  </div>
                </NeonCard>
              ))}
            </div>
          )}
        </section>

        {/* DEVELOPER PARTNERS */}
        <section className="pt-10 border-t border-slate-200 mt-10">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
            <h2 className="text-2xl font-bold text-[#1F1F23] flex items-center gap-2">
              <Crown className="text-amber-500" size={22} /> Developer Network
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEVELOPERS.map((dev) => (
              <div key={dev.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center text-center">
                <div className="relative w-20 h-20 mb-3 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src={dev.image} alt={dev.name} onError={handleImageError} className="w-full h-full object-cover" />
                    {dev.isVerified && <div className="absolute top-1 right-1 bg-emerald-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs"><CheckCircle2 size={12} /></div>}
                </div>
                
                <h3 className="text-[#1F1F23] font-bold text-base">{dev.name}</h3>
                <p className="text-xs text-[#6B6B76] mt-0.5">{dev.role}</p>
                
                {dev.handle && (
                  <a href={`https://instagram.com/${dev.handle}`} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-1.5 bg-slate-100 hover:bg-[#F0E6FF] text-[#9146FF] px-3 py-1 rounded-full text-xs font-semibold transition-colors">
                    <Instagram size={12} /> @{dev.handle}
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
        <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-2xl relative overflow-hidden shadow-xs">
           <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500" />
           <div className="flex items-center justify-between mb-4 pl-2 border-b border-slate-200 pb-4">
              <h4 className="text-sm font-bold text-[#1F1F23] flex items-center gap-2">
                <Terminal size={18} className="text-emerald-600"/> Developer Sync & Updates
              </h4>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">System Live</span>
           </div>
           <p className="text-xs text-slate-600 font-mono leading-relaxed pl-2 whitespace-pre-wrap">
              {userData?.deployment?.adminFeedback || (
                paymentStatus === "verified" 
                  ? `> Payment verified. Assets unlocked.\n> Integrating source code into your workspace.\n> All modules functional and ready.`
                  : `> Waiting for payment verification.\n> Payment request received. Verifying transaction...`
              )}
           </p>
           {(!userData?.deployment?.adminFeedback && paymentStatus !== "verified") && (
             <div className="mt-4 pl-2">
               <a href={`tel:${SUPPORT_PHONE}`} className="inline-flex items-center gap-2 text-xs font-semibold text-[#9146FF] bg-[#F0E6FF] px-4 py-2 rounded-full border border-purple-200 hover:bg-purple-100 transition-colors">
                  <Phone size={14} /> Call Support to Expedite Verification
               </a>
             </div>
           )}
        </div>
      )}

      {!hasActivePlan ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center flex flex-col items-center shadow-xs mt-8">
          <FolderGit2 size={48} className="text-slate-300 mb-4" />
          <h3 className="text-2xl font-bold text-[#1F1F23] mb-2">No Active Website Yet</h3>
          <p className="text-slate-500 mb-6 text-sm max-w-md">Select a website framework or growth package to get started.</p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={() => switchView('HOME')} className="bg-[#9146FF] text-white hover:bg-[#772CE8] font-bold text-xs h-11 px-8 rounded-xl transition-all shadow-xs">Browse Frameworks</Button>
            <a href={`tel:${SUPPORT_PHONE}`} className="flex items-center justify-center bg-slate-100 text-[#1F1F23] hover:bg-slate-200 font-semibold text-xs h-11 px-8 rounded-xl transition-all border border-slate-200">
              <Phone size={14} className="mr-2" /> Talk to Support
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {ownedAssets.templates.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#1F1F23] mb-6 border-b border-slate-200 pb-3 flex items-center gap-2">
                Active Website <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">LIVE</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.templates.map(id => {
                  const niche = NICHE_DATA[id]; if(!niche) return null;
                  return (
                    <div key={id} className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#9146FF]/40 flex flex-col shadow-xs transition-all group">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                           <img src={getImageSrc('template', id, niche)} onError={handleImageError} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#1F1F23] text-base">{niche.label}</h3>
                          <div className="text-xs font-semibold text-emerald-600 flex items-center gap-1.5 mt-1"><div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"/> Status: {paymentStatus}</div>
                        </div>
                      </div>
                      <Link href={`/niche/${id}`} className="mt-auto w-full h-10 bg-slate-100 hover:bg-[#9146FF] hover:text-white text-[#1F1F23] rounded-lg flex items-center justify-center text-xs font-semibold transition-colors border border-slate-200">
                         <Settings size={14} className="mr-1.5"/> Manage Setup
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {ownedAssets.marketing.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#1F1F23] mb-6 border-b border-slate-200 pb-3">Active Growth Retainers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.marketing.map(id => {
                  const pkg = MARKETING_PACKAGES[id]; if(!pkg) return null;
                  return (
                    <div key={id} className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col shadow-xs">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200 overflow-hidden">
                          <img src={getImageSrc('marketing', id, pkg)} onError={handleImageError} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#1F1F23] text-base">{pkg.label}</h3>
                          <div className="text-xs text-emerald-600 font-semibold mt-1">Monthly Service Active</div>
                        </div>
                      </div>
                      <Button className="mt-auto w-full h-10 bg-slate-100 hover:bg-slate-200 text-[#1F1F23] rounded-lg text-xs font-semibold border border-slate-200 transition-colors">View Reports</Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {ownedAssets.playbooks.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#1F1F23] mb-6 border-b border-slate-200 pb-3">Unlocked Playbooks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.playbooks.map(id => {
                  const pb = Object.entries(PLAYBOOKS_DATA).find(([k]) => k === id)?.[1] || { label: "Playbook", glowColor: "bg-purple-600", icon: BookOpen, textColor: "text-[#9146FF]", category: "Knowledge Base" };
                  const PbIcon = pb.icon;
                  return (
                    <div key={id} className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col shadow-xs">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-14 h-14 rounded-xl bg-[#F0E6FF] text-[#9146FF] flex items-center justify-center shrink-0 border border-purple-200">
                           <PbIcon size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#1F1F23] text-base">{pb.label}</h3>
                          <div className="text-xs text-slate-500 font-semibold mt-0.5">{pb.category}</div>
                        </div>
                      </div>
                      <Button 
                        onClick={(e) => handleOpenPlaybookReader(id, e)} 
                        className="mt-auto w-full h-10 bg-[#9146FF] hover:bg-[#772CE8] text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        Open Playbook <ArrowUpRight size={14} className="ml-1.5"/>
                      </Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {ownedAssets.components.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#1F1F23] mb-6 border-b border-slate-200 pb-3">Unlocked UI Components</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {ownedAssets.components.map(id => {
                  const comp = UI_COMPONENTS.find(c => c.id === id); if(!comp) return null;
                  return (
                    <div key={id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col shadow-xs">
                      <div className="aspect-video rounded-xl bg-slate-100 overflow-hidden mb-3 border border-slate-200"><img src={getImageSrc('component', id, comp)} onError={handleImageError} className="w-full h-full object-cover" alt=""/></div>
                      <h3 className="font-bold text-[#1F1F23] text-sm mb-1">{comp.name}</h3>
                      <div className="text-xs font-semibold text-emerald-600 mt-auto flex items-center gap-1"><CheckCircle2 size={12}/> Code Unlocked</div>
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
            <NeonCard key={id} glowColor="purple" onClick={(e: any) => { e.stopPropagation(); isOwned ? handleOpenPlaybookReader(id, e) : openInspector(id, 'playbook', e); }}>
               <div className="p-6 flex flex-col h-full bg-white">
                 <div className="flex justify-between items-start mb-6">
                   <div className="w-14 h-14 rounded-2xl bg-[#F0E6FF] border border-purple-200 text-[#9146FF] flex items-center justify-center shadow-xs">
                      <PbIcon size={24} />
                   </div>
                   {isOwned && <div className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-full">UNLOCKED</div>}
                 </div>
                 <h3 className="text-xl font-bold text-[#1F1F23] mb-1">{pb.label}</h3>
                 <p className="text-xs font-semibold text-[#9146FF] uppercase mb-3">{pb.category}</p>
                 <p className="text-xs text-[#6B6B76] line-clamp-3 mb-6 leading-relaxed">{pb.description}</p>
                 
                 <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                    {!isOwned && <span className="font-bold text-xl text-[#1F1F23]">₹{pb.priceINR}</span>}
                    {isOwned ? (
                      <Button 
                        onClick={(e) => handleOpenPlaybookReader(id, e)} 
                        className="w-full h-10 bg-[#9146FF] hover:bg-[#772CE8] text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        Open Playbook <ArrowUpRight size={14} className="ml-1.5"/>
                      </Button>
                    ) : (
                      <span className="text-xs font-semibold px-4 py-2 rounded-lg bg-slate-100 text-[#1F1F23] hover:bg-[#9146FF] hover:text-white transition-colors">
                        Inspect
                      </span>
                    )}
                 </div>
               </div>
            </NeonCard>
          )
        })}
      </div>
    );

    return (
      <div className="animate-in fade-in duration-300 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1F1F23] flex items-center gap-3">
              Business Playbooks <BookOpen className="text-[#9146FF]" size={32} />
            </h1>
            <p className="text-xs font-medium text-[#6B6B76]">Step-by-step tactics, scripts, and growth formulas.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold bg-[#F0E6FF] border border-purple-200 text-[#9146FF] px-4 py-2 rounded-full">
            <Star size={14} /> {unlocked.length} Unlocked • {allPlaybooks.length} Total
          </div>
        </div>

        {filteredPlaybooks.length === 0 ? (
           <div className="py-16 text-center text-[#6B6B76] text-sm">No playbooks found.</div>
        ) : (
          <>
            {unlocked.length > 0 && (
              <div className="mb-10">
                <h2 className="text-xl font-bold text-[#1F1F23] mb-4 flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-600" size={22} /> My Playbooks
                </h2>
                {renderGrid(unlocked, true)}
              </div>
            )}

            <div>
               <h2 className="text-xl font-bold text-[#1F1F23] mb-4">Available Playbooks</h2>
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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-300 w-full max-w-5xl mx-auto">
       <div className="bg-white border border-slate-200 rounded-3xl p-2 shadow-xs h-fit">
           <PlayerStatusCard userData={userData} />
           
           <div className="p-6 border-t border-slate-200 flex items-center gap-4 bg-slate-50 rounded-b-2xl">
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-200 bg-slate-100 p-0.5">
                   <img src={AMBER_PROFILE.image} onError={handleImageError} className="w-full h-full object-cover rounded-full" alt="Amber" />
                </div>
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center shadow-xs"><Cpu size={8} className="text-white" /></div>
              </div>
              <div>
                 <h4 className="text-[#1F1F23] font-bold text-base">{AMBER_PROFILE.name}</h4>
                 <div className="text-xs text-emerald-600 font-semibold mt-0.5 flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> {AMBER_PROFILE.role}</div>
              </div>
           </div>
       </div>
       <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xs flex flex-col">
          <h3 className="font-bold text-xl text-[#1F1F23] mb-4 flex items-center gap-2">
            <MessageSquare size={20} className="text-[#9146FF]" /> Direct Support Channel
          </h3>
          <p className="text-xs text-[#6B6B76] mb-6 leading-relaxed">Need custom website modifications or setup support? Send a direct message to our developer team.</p>
          <div className="relative z-10 flex-1 flex flex-col">
            <textarea value={supportMessage} onChange={(e) => setSupportMessage(e.target.value)} placeholder="Write your query or message here..." className="w-full flex-1 min-h-[140px] bg-[#F7F7F8] border border-slate-200 p-4 text-xs text-[#1F1F23] focus:border-[#9146FF] outline-none resize-none rounded-xl transition-all placeholder:text-slate-400" />
            <Button onClick={handleSendSupportMessage} disabled={isSubmittingSupport || !supportMessage.trim()} className="w-full mt-4 bg-[#9146FF] hover:bg-[#772CE8] text-white font-bold text-xs h-11 rounded-xl transition-all shadow-xs">
              {isSubmittingSupport ? <Loader2 className="animate-spin" size={16} /> : <><Send size={14} className="mr-2"/> Send Message</>}
            </Button>
          </div>
       </div>
    </div>
  );

  // ==========================================
  // RENDERER: SETTINGS
  // ==========================================
  const renderSettings = () => (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xs">
        <h3 className="text-2xl font-bold text-[#1F1F23] mb-6 flex items-center gap-3"><Terminal size={22} className="text-[#9146FF]" /> Social Links</h3>
        <div className="border border-slate-200 p-6 rounded-2xl bg-[#F7F7F8]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-200 shrink-0"><Instagram className="text-pink-500" size={22} /></div>
            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-[#1F1F23] mb-2">Instagram Profile</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input placeholder="@yourbusiness" className="flex-1 bg-white border-slate-200 text-[#1F1F23] text-xs h-11 rounded-xl focus:border-[#9146FF] transition-colors shadow-xs px-4" />
                <Button className="bg-[#9146FF] text-white hover:bg-[#772CE8] font-bold text-xs h-11 px-6 rounded-xl transition-colors shadow-xs">Save Handle</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xs">
         <h3 className="text-2xl font-bold text-[#1F1F23] mb-4 flex items-center gap-3"><LockIcon size={22} className="text-rose-600" /> Account Controls</h3>
         <Button onClick={handleLogout} className="bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 font-bold text-xs h-11 px-8 rounded-xl transition-all">Sign Out Account</Button>
      </div>
    </div>
  );

  // ==========================================
  // RENDERER: PLAYBOOK READER
  // ==========================================
  const renderPlaybookReader = () => {
    if (!activePlaybookReaderId) return null;
    
    const meta = Object.entries(PLAYBOOKS_DATA).find(([k]) => k === activePlaybookReaderId)?.[1] || {
      label: "Business Guide",
      textColor: "text-[#9146FF]",
      icon: BookOpen
    };
    const content = PLAYBOOK_DATA[activePlaybookReaderId];
    const ReaderIcon = meta.icon;

    if (!content || !content.modules) {
      return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <AlertTriangle size={40} className="text-amber-500 mb-3" />
          <h2 className="text-xl font-bold text-[#1F1F23]">Content Pending Sync</h2>
          <p className="text-xs text-[#6B6B76] mt-1">This playbook content will be available shortly.</p>
          <Button onClick={() => switchView('PLAYBOOKS')} className="mt-6 bg-[#9146FF] text-white rounded-xl hover:bg-[#772CE8] text-xs font-bold px-6 h-10">Go Back</Button>
        </div>
      );
    }

    return (
      <div className="animate-in fade-in duration-300 space-y-6 max-w-4xl mx-auto">
        <button 
          onClick={() => switchView('PLAYBOOKS')} 
          className="flex items-center gap-1.5 text-xs text-[#6B6B76] hover:text-[#1F1F23] transition-colors font-semibold bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs"
        >
          <ArrowLeft size={14} /> Back to Playbooks
        </button>
        
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-8 border-b border-slate-200 pb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-[#F0E6FF] border border-purple-200 text-[#9146FF] shrink-0">
              <ReaderIcon size={32} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1F23]">{meta?.label}</h1>
              <p className="text-xs font-semibold text-emerald-600 mt-1 flex items-center gap-1.5">
                <CheckCircle2 size={14} /> Official Playbook Curriculum
              </p>
            </div>
          </div>

          <div className="space-y-10">
            {content.modules.map((mod: any, i: number) => (
              <div key={mod.id}>
                <h2 className="text-lg font-bold text-[#1F1F23] mb-6 border-l-4 border-[#9146FF] pl-3">
                  {mod.title}
                </h2>
                
                <div className="space-y-5">
                  {mod.questions?.map((q: any, j: number) => (
                    <div key={q.id} className="bg-[#F7F7F8] border border-slate-200 p-6 rounded-2xl">
                      <h3 className="font-bold text-[#1F1F23] text-sm mb-4 leading-relaxed"><span className="text-[#9146FF] mr-1.5">Q{j+1}.</span> {q.question}</h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                        {Object.entries(q.options).map(([key, value]) => (
                          <div key={key} className={cn("p-4 rounded-xl bg-white border text-xs transition-all", q.correctAnswer === key ? "border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold" : "border-slate-200 text-slate-600")}>
                            <strong className={cn("mr-1.5 font-bold text-sm", q.correctAnswer === key ? "text-emerald-700" : "text-slate-400")}>{key}.</strong> {value as string}
                          </div>
                        ))}
                      </div>
                      
                      <div className="p-4 bg-[#F0E6FF] border border-purple-200 rounded-xl">
                        <p className="text-xs font-bold text-[#9146FF] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                          <Zap size={14} className="fill-[#9146FF]" /> Strategy Breakdown
                        </p>
                        <p className="text-xs text-purple-950 leading-relaxed font-medium">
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
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-3xl flex flex-col shadow-xl max-h-[90vh] overflow-hidden animate-in zoom-in-95 relative text-[#1F1F23]">
          
          {/* Modal Header */}
          <div className="p-6 flex justify-between items-center border-b border-slate-200 bg-slate-50 relative z-10 shrink-0">
            <div className="font-bold text-[#1F1F23] text-xs flex items-center gap-2">
              <Blocks size={18} className="text-[#9146FF]" /> {selectedItem.type === 'component' ? 'Component Inspector' : selectedItem.type === 'playbook' ? 'Playbook Overview' : 'Framework Inspector'}
            </div>
            <button onClick={() => setIsInspectorOpen(false)} className="text-slate-400 hover:text-[#1F1F23] bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors"><X size={16} /></button>
          </div>
          
          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar relative z-10">
            <div className="flex flex-col md:flex-row gap-8">
               <div className="w-full md:w-1/2 space-y-4 shrink-0">
                 <div className={cn("w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 relative shadow-xs", selectedItem.type === 'component' ? "aspect-video" : "aspect-square")}>
                   {(selectedItem.type === 'template' || selectedItem.type === 'marketing') ? (
                     <IframePreview id={selectedItem.id} scale={3.5} className="opacity-90" />
                   ) : (
                     <img src={getImageSrc(selectedItem.type, selectedItem.id, inspectorData)} onError={handleImageError} className="w-full h-full object-cover" alt="" />
                   )}
                 </div>
                 <div>
                   <h3 className="text-2xl font-extrabold text-[#1F1F23] mb-2">{inspectorData.label || inspectorData.name}</h3>
                   <p className="text-xs text-[#6B6B76] leading-relaxed">{inspectorData.description || inspectorData.desc}</p>
                 </div>
               </div>
               
               <div className="w-full md:w-1/2 space-y-6">
                  {selectedItem.type === 'component' ? (
                    <div className="bg-[#F7F7F8] border border-slate-200 p-6 rounded-2xl space-y-3 text-xs text-[#6B6B76]">
                       <h4 className="text-xs font-bold text-[#1F1F23] uppercase tracking-wider border-b border-slate-200 pb-3 flex items-center gap-2"><Code2 size={16} className="text-[#9146FF]"/> Dependencies</h4>
                       <p className="pl-3 border-l-2 border-[#9146FF]">{`React 18+ / Next.js`}</p>
                       <p className="pl-3 border-l-2 border-[#9146FF]">{`Tailwind CSS`}</p>
                       <p className="pl-3 border-l-2 border-[#9146FF]">{`Framer Motion`}</p>
                       <p className="text-[#9146FF] font-semibold mt-4 border-t border-slate-200 pt-3">{`100% Modifiable Source Code included.`}</p>
                    </div>
                  ) : (
                    <div className="bg-[#F7F7F8] border border-slate-200 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-[#1F1F23] uppercase tracking-wider border-b border-slate-200 pb-3">
                        {selectedItem.type === 'playbook' ? 'Curriculum Includes' : 'Package Features:'}
                      </h4>
                      <ul className="space-y-3">
                        {inspectorData.features?.map((feat: string, i: number) => (
                          <li key={i} className="flex items-start gap-3 text-xs text-[#1F1F23] font-semibold">
                             <CheckCircle2 size={16} className={cn("shrink-0 mt-0.5", selectedItem.type === 'playbook' ? inspectorData.textColor : "text-emerald-600")} /> {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Addons Selection */}
                  {!isOwned && selectedItem.type === 'template' && inspectorData.addons && (
                    <div className="space-y-4 pt-2">
                      <h4 className="text-xs font-bold text-[#1F1F23] flex items-center justify-between uppercase tracking-wider border-b border-slate-200 pb-3">
                        Optional Add-ons <span className="text-[10px] text-[#9146FF] bg-[#F0E6FF] px-2.5 py-0.5 rounded-full font-semibold">Upgrades</span>
                      </h4>
                      <div className="space-y-2">
                        {inspectorData.addons.map((addon: any) => {
                          const isSelected = activeAddons.has(addon.id);
                          return (
                            <div key={addon.id} onClick={() => toggleAddon(addon.id)} className={cn("p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between group", isSelected ? "bg-[#F0E6FF] border-purple-300 shadow-xs" : "bg-white border-slate-200 hover:border-slate-300")}>
                              <div>
                                <div className={cn("text-xs font-bold transition-colors", isSelected ? "text-[#9146FF]" : "text-[#1F1F23]")}>{addon.name}</div>
                                <div className="text-xs font-semibold text-[#9146FF] mt-0.5">+₹{addon.price.toLocaleString()}</div>
                              </div>
                              <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center transition-all", isSelected ? "bg-[#9146FF] border-[#9146FF] text-white" : "border-slate-300")}>
                                {isSelected && <CheckCircle2 size={12} strokeWidth={3} />}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Base Setup Warning */}
                  {!isOwned && !hasBaseWebsite && (selectedItem.type === 'component' || selectedItem.type === 'playbook') && (
                     <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl mt-4">
                       <p className="text-xs font-semibold text-amber-800 flex items-start gap-2">
                         <AlertTriangle size={16} className="shrink-0 text-amber-600"/> <span>Base Setup Required (+₹499). Select during checkout.</span>
                       </p>
                     </div>
                  )}
               </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0 relative z-10">
             {isOwned ? (
               <>
                 <div>
                   <div className="text-xs font-bold text-emerald-600 flex items-center gap-1.5"><CheckCircle2 size={16}/> Asset Owned</div>
                   <div className="text-lg font-bold text-[#1F1F23]">Available in your dashboard</div>
                 </div>
                 <Button onClick={() => { setIsInspectorOpen(false); switchView(selectedItem.type === 'playbook' ? 'PLAYBOOKS' : 'PROJECTS'); }} className="w-full sm:w-auto bg-[#9146FF] hover:bg-[#772CE8] text-white font-bold text-xs h-11 px-8 rounded-xl transition-all shadow-xs">
                   {selectedItem.type === 'playbook' ? 'View in Vault' : 'Manage Project'}
                 </Button>
               </>
             ) : (
               <>
                 <div>
                   <div className="text-xs font-semibold text-slate-500">Total Price</div>
                   <div className="text-3xl font-extrabold text-[#9146FF]">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                 </div>
                 <Button onClick={handleOpenCheckout} className="w-full sm:w-auto bg-[#9146FF] hover:bg-[#772CE8] text-white font-bold text-xs h-11 px-8 rounded-xl transition-all shadow-xs">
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
      <div className="flex h-screen items-center justify-center bg-[#F7F7F8] text-[#9146FF] text-sm font-semibold">
        <Loader2 className="mr-3 animate-spin" size={24} />
        Loading Dashboard...
      </div>
    );
  }

  return (
    <main className="flex h-screen bg-[#F7F7F8] text-[#1F1F23] font-sans overflow-hidden selection:bg-[#9146FF] selection:text-white relative">
      
      {/* ─── LEFT SIDEBAR ─── */}
      <aside className="w-[280px] flex-col gap-3 p-4 shrink-0 hidden md:flex z-10 bg-white border-r border-slate-200 relative">
        <div className="bg-[#F7F7F8] rounded-2xl p-6 flex flex-col gap-4 border border-slate-200 mb-2 shadow-xs">
          <div className="flex items-center gap-3 text-[#1F1F23] font-bold text-lg cursor-default">
            <LayoutGrid size={24} className="text-[#9146FF]" /> <span>Loyalties Core</span>
          </div>
        </div>

        <div className="bg-[#F7F7F8] rounded-2xl p-4 flex-1 overflow-y-auto flex flex-col border border-slate-200 custom-scrollbar shadow-xs relative">
          <div className="space-y-1.5 mb-6 relative z-10">
            <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Discovery</div>
            <button onClick={() => switchView('HOME')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all", activeView === 'HOME' ? "bg-[#F0E6FF] text-[#9146FF] shadow-xs" : "hover:text-[#1F1F23] hover:bg-slate-200/60 text-slate-600")}><Home size={18} className={activeView === 'HOME' ? "text-[#9146FF]" : ""}/> Web Apps & Growth</button>
            <button onClick={() => switchView('COMPONENTS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all", activeView === 'COMPONENTS' ? "bg-[#F0E6FF] text-[#9146FF] shadow-xs" : "hover:text-[#1F1F23] hover:bg-slate-200/60 text-slate-600")}><Component size={18} className={activeView === 'COMPONENTS' ? "text-[#9146FF]" : ""}/> UI Library</button>
            <button onClick={() => switchView('PLAYBOOKS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all", activeView === 'PLAYBOOKS' ? "bg-[#F0E6FF] text-[#9146FF] shadow-xs" : "hover:text-[#1F1F23] hover:bg-slate-200/60 text-slate-600")}><BookOpen size={18} className={activeView === 'PLAYBOOKS' ? "text-[#9146FF]" : ""}/> Strategy Playbooks</button>
          </div>

          <div className="space-y-1.5 mb-6 relative z-10">
             <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Management</div>
             <button onClick={() => switchView('PROJECTS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all", activeView === 'PROJECTS' ? "bg-[#F0E6FF] text-[#9146FF] shadow-xs" : "hover:text-[#1F1F23] hover:bg-slate-200/60 text-slate-600")}><FolderGit2 size={18} className={activeView === 'PROJECTS' ? "text-emerald-600" : ""}/> My Projects</button>
             <button onClick={() => switchView('ADVISOR')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all", activeView === 'ADVISOR' ? "bg-[#F0E6FF] text-[#9146FF] shadow-xs" : "hover:text-[#1F1F23] hover:bg-slate-200/60 text-slate-600")}><MessageSquare size={18} className={activeView === 'ADVISOR' ? "text-[#9146FF]" : ""}/> Support Chat</button>
          </div>

          <div className="mt-auto space-y-1.5 border-t border-slate-200 pt-4 relative z-10">
             {isAdmin && <Link href="/overseer" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-orange-600 hover:bg-orange-50 transition-all"><Terminal size={18}/> Admin Portal</Link>}
             <button onClick={() => switchView('SETTINGS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all", activeView === 'SETTINGS' ? "bg-[#F0E6FF] text-[#9146FF] shadow-xs" : "hover:text-[#1F1F23] hover:bg-slate-200/60 text-slate-600")}><Settings size={18}/> Account Settings</button>
             <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-all"><LogOut size={18}/> Sign Out</button>
          </div>
        </div>
      </aside>

      {/* ─── CENTER CONSOLE ─── */}
      <section className={cn("flex-1 flex flex-col min-w-0 bg-white rounded-2xl my-3 mr-3 overflow-y-auto relative scroll-smooth custom-scrollbar transition-all duration-300 border border-slate-200 shadow-sm z-20")}>
        
        {/* Sticky Header with Search */}
        <header className="sticky top-0 z-40 px-6 sm:px-10 py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className="flex items-center gap-4 w-full sm:w-1/3">
             <div className="font-extrabold text-[#1F1F23] text-xl sm:text-2xl tracking-tight capitalize truncate">
                {activeView.toLowerCase().replace('_', ' ')}
             </div>
          </div>
          
          {/* Global Search Bar */}
          {(activeView === 'HOME' || activeView === 'PLAYBOOKS' || activeView === 'COMPONENTS') && (
            <div className="w-full sm:w-1/3 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-[#9146FF] transition-colors" size={16} />
              <Input 
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search frameworks, playbooks..."
                className="w-full bg-[#F7F7F8] border-slate-200 text-[#1F1F23] text-xs h-10 pl-10 rounded-full focus:border-[#9146FF] placeholder:text-slate-400 transition-all"
              />
            </div>
          )}

          <div className="flex items-center gap-3 sm:gap-4 shrink-0 w-full sm:w-1/3 justify-end">
             <a href={`tel:${SUPPORT_PHONE}`} className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#F0E6FF] border border-purple-200 rounded-full hover:bg-purple-100 transition-colors cursor-pointer">
                <Phone size={14} className="text-[#9146FF]" />
                <span className="text-xs text-[#9146FF] font-semibold">Support</span>
             </a>
             <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full cursor-default">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-emerald-700 font-semibold">System Active</span>
             </div>
             <div className="h-10 w-10 rounded-full bg-[#F0E6FF] text-[#9146FF] flex items-center justify-center font-bold border border-purple-200 text-base shadow-xs cursor-default">
               {userData?.username?.charAt(0) || "U"}
             </div>
             <button onClick={handleLogout} className="md:hidden h-10 w-10 flex items-center justify-center rounded-full bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 transition-colors" title="Log Out">
               <LogOut size={16} />
             </button>
          </div>
        </header>

        {/* Dynamic Content Body */}
        <div className="p-6 sm:p-8 md:p-10 pb-36">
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
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-white border border-slate-200 rounded-3xl flex flex-col shadow-xl overflow-hidden max-h-[90dvh] relative text-[#1F1F23]">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center shrink-0 bg-slate-50">
              <div className="text-xs font-bold text-[#1F1F23] flex items-center gap-2">
                 {showQR ? <QrCode className="text-[#9146FF]" size={18} /> : <ShieldCheck className="text-[#9146FF]" size={18} />}
                 <span>{showQR ? "Payment Gateway" : "Secure Checkout"}</span>
              </div>
              <button onClick={() => setCheckoutItem(null)} className="text-slate-400 hover:text-[#1F1F23] bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors"><X size={16}/></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
               {!showQR ? (
                 <div className="space-y-6">
                   <div className="space-y-3">
                     <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                       <span>Selected Item</span>
                     </div>
                     <div className="bg-[#F7F7F8] border border-slate-200 p-5 rounded-2xl flex items-center gap-5">
                       <div className={cn("relative rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-white", checkoutItem.type === 'component' ? "w-28 h-18" : "w-20 h-20")}>
                         {(checkoutItem.type === 'template' || checkoutItem.type === 'marketing') ? (
                           <IframePreview id={checkoutItem.id} scale={4} className="opacity-90" />
                         ) : (
                           <img src={getImageSrc(checkoutItem.type, checkoutItem.id, checkoutCalc.data)} onError={handleImageError} alt={checkoutCalc.data.label || checkoutCalc.data.name} className="absolute inset-0 w-full h-full object-cover" />
                         )}
                       </div>
                       <div className="flex-1 overflow-hidden">
                         <div className="font-bold text-xl text-[#1F1F23] truncate">{checkoutCalc.data.label || checkoutCalc.data.name}</div>
                         <div className="text-xs font-semibold text-[#9146FF] mt-1 capitalize">{checkoutItem.type}</div>
                       </div>
                       <div className="text-right">
                         <div className="font-bold text-2xl text-[#9146FF]">₹{checkoutItem.type === 'template' ? 499 : checkoutItem.type === 'playbook' ? checkoutCalc.data.priceINR : checkoutCalc.data.price?.toLocaleString()}</div>
                       </div>
                     </div>
                   </div>
                   
                   {!hasBaseWebsite && (checkoutItem.type === 'component' || checkoutItem.type === 'playbook') && (
                      <div className="space-y-3 pt-4 border-t border-slate-200">
                         <div className="text-xs font-bold text-amber-600 flex items-center gap-2">
                           <AlertTriangle size={16}/> Base Framework Required
                         </div>
                         <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
                           <p className="text-xs text-amber-800 mb-4 font-medium leading-relaxed">
                             Select a base website template to bundle with your order (+₹499).
                           </p>
                           <select 
                             value={bundledTemplateId || ""}
                             onChange={(e) => setBundledTemplateId(e.target.value)}
                             className="w-full bg-white border border-amber-300 text-[#1F1F23] font-semibold text-xs p-3 rounded-xl outline-none focus:border-[#9146FF] shadow-xs cursor-pointer"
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
                 <div className="flex flex-col items-center justify-center py-6">
                   <div className="flex gap-3 mb-6">
                     <span className="text-xs font-semibold text-[#1F1F23] border border-slate-200 bg-slate-100 px-4 py-2 rounded-full">GPay</span>
                     <span className="text-xs font-semibold text-[#1F1F23] border border-slate-200 bg-slate-100 px-4 py-2 rounded-full">PhonePe</span>
                     <span className="text-xs font-semibold text-[#1F1F23] border border-slate-200 bg-slate-100 px-4 py-2 rounded-full">Paytm</span>
                   </div>
                   
                   <div className="bg-white p-4 mx-auto w-fit mb-6 rounded-2xl border border-slate-200 shadow-md">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+checkoutCalc.totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="UPI QR" className="w-56 h-56 sm:w-64 sm:h-64" />
                   </div>
                   
                   <div className="text-xs font-bold text-[#9146FF] mb-2 flex items-center gap-2"><LockIcon size={14}/> 256-Bit Encrypted Transfer</div>
                   <div className="text-4xl font-extrabold text-[#1F1F23] mb-4">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                   <p className="text-xs text-slate-500 text-center max-w-xs leading-relaxed">Scan with GPay, PhonePe, or Paytm to complete instant payment.</p>
                 </div>
               )}
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-200 shrink-0">
               {!showQR ? (
                 <>
                   <div className="flex justify-between items-end mb-6">
                     <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Payable</div>
                     <div className="text-3xl font-extrabold text-[#9146FF]">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                   </div>
                   <Button onClick={handleGenerateInvoice} disabled={!isCheckoutValid()} className="w-full h-12 bg-[#9146FF] text-white hover:bg-[#772CE8] font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm disabled:opacity-50">
                     Proceed to Payment
                   </Button>
                 </>
               ) : (
                 <div className="space-y-3">
                   <Button onClick={handleConfirmPayment} className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm">
                     <CheckCircle2 size={18} /> I Have Completed Payment
                   </Button>
                   <div className="text-center pt-1">
                     <a href={`tel:${SUPPORT_PHONE}`} className="text-xs text-[#9146FF] hover:underline font-semibold inline-flex items-center gap-1">
                       <Phone size={12} /> Call Developer Support
                     </a>
                   </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      )}

      {/* ─── BOTTOM STATUS BAR ─── */}
      <footer className="fixed bottom-0 left-0 right-0 h-[70px] bg-white border-t border-slate-200 px-6 flex items-center justify-between z-40 shadow-md">
        <div className="flex items-center gap-4">
           <div className="bg-[#F0E6FF] rounded-xl text-[#9146FF] shrink-0 w-12 h-12 flex items-center justify-center border border-purple-200">
             <LayoutGrid size={20} />
           </div>
           <div className="hidden sm:block">
             <p className="text-sm font-bold text-[#1F1F23]">Loyalties Dashboard</p>
             <p className="text-xs text-slate-500">Status: <span className={isLive ? "text-emerald-600 font-semibold" : "text-amber-600 font-semibold"}>{isLive ? "Website Live" : "Setup Active"}</span></p>
           </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          {isLive && (
            <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-[#9146FF] hover:text-[#772CE8] bg-[#F0E6FF] px-4 py-2 rounded-full border border-purple-200 transition-colors" title="Open Site">
              Open Website <ExternalLink size={14} />
            </a>
          )}
        </div>
      </footer>
    </main>
  );
}