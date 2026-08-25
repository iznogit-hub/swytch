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
  Code2, TrendingUp, ZapIcon, Phone, Filter, Copy, Check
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

const XP_PER_ASSET = 50;
const BASE_LEVEL_XP = 150;
const STREAK_BONUS = 420;

// --- IMAGE RESOLVER & FALLBACK (Zero Placeholders) ---
const getImageSrc = (type: AssetType, id: string, data: any) => {
  if (data && typeof data.imageSrc === 'string' && data.imageSrc.trim() !== '') return data.imageSrc;
  if (data && typeof data.image === 'string' && data.image.trim() !== '') return data.image;

  if (type === 'marketing') {
    if (id === 'starter_pack') return '/images/marketing/social.jpg';
    if (id === 'growth_pack') return '/images/marketing/seo.jpg';
    if (id === 'scale_pack') return '/images/marketing/scale.jpg';
    return `/images/marketing/${id}.jpg`;
  }
  if (type === 'template') {
    const niche = NICHE_DATA[id];
    if (niche && niche.imageSrc) return niche.imageSrc;
    return `/images/sectors/${id}.png`;
  }
  if (type === 'playbook') {
    const pb = PLAYBOOKS_DATA[id];
    if (pb && pb.imageSrc) return pb.imageSrc;
    return `/images/playbooks/thumb (1).jpg`;
  }
  if (type === 'component') {
    const comp = UI_COMPONENTS.find(c => c.id === id);
    if (comp && comp.imageSrc) return comp.imageSrc;
    return "/images/sectors/saas.png";
  }
  return "/images/sectors/saas.png";
};

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  const target = e.target as HTMLImageElement;
  target.src = "/images/sectors/saas.png";
};

// --- PLAYBOOKS DATA ---
const PLAYBOOKS_DATA: Record<string, any> = {
  "app-review": { label: "App Review Guide", category: "Affiliate Growth", imageSrc: "/images/playbooks/thumb (1).jpg", icon: TrendingUp, textColor: "text-indigo-400", glowColor: "bg-indigo-600", description: "Reels par app reviews banayein aur ₹30k-₹50k/month affiliate commission kamayein.", priceINR: 49 },
  "meme-agency": { label: "Meme Marketing Strategy", category: "Social Reach", imageSrc: "/images/playbooks/thumb (2).jpg", icon: Flame, textColor: "text-amber-400", glowColor: "bg-amber-500", description: "Memes se brand banayein. Cult audience banakar promotions ke liye ₹10k-50k charge karein.", priceINR: 49 },
  "cafe-loyalties": { label: "Cafe Loyalty Setup", category: "Local Business", imageSrc: "/images/playbooks/thumb (3).jpg", icon: CreditCard, textColor: "text-emerald-400", glowColor: "bg-emerald-600", description: "Local cafes ke liye WhatsApp loyalty program banayein aur recurring retainers close karein.", priceINR: 49 },
  "cold-dm": { label: "Outbound Lead Gen", category: "Client Acquisition", imageSrc: "/images/playbooks/thumb (4).jpg", icon: Crosshair, textColor: "text-cyan-400", glowColor: "bg-cyan-600", description: "Value-first DMs se foreign clients close karein. High-ticket editing aur design deals.", priceINR: 49 },
  "maps-dominator": { label: "Google Maps Domination", category: "Local SEO", imageSrc: "/images/playbooks/thumb (5).jpg", icon: TargetIcon, textColor: "text-blue-400", glowColor: "bg-blue-600", description: "Local shops ko Google Maps pe #1 rank karwayein aur ₹15k-₹25k per client charge karein.", priceINR: 49 },
  "ghostwriter": { label: "Executive Ghostwriting", category: "Personal Branding", imageSrc: "/images/playbooks/thumb (6).jpg", icon: PenTool, textColor: "text-purple-400", glowColor: "bg-purple-600", description: "Startup founders ke liye content likhein. Unka time bachayein aur high-ticket retainers lein.", priceINR: 49 },
  "event-promo": { label: "Event Promotion Tactics", category: "Events & Hospitality", imageSrc: "/images/playbooks/thumb (7).jpg", icon: Award, textColor: "text-rose-400", glowColor: "bg-rose-600", description: "Clubs aur events ke liye guaranteed footfall laayein. Entry fees aur VIP tables pe commission.", priceINR: 49 },
  "discord-launch": { label: "Community Monetization", category: "Audience Growth", imageSrc: "/images/playbooks/thumb (8).jpg", icon: Users, textColor: "text-emerald-400", glowColor: "bg-emerald-600", description: "High-ticket Discord communities build karein aur setup plus management fees secure karein.", priceINR: 49 }
};

// --- DEVELOPERS ---
const DEVELOPERS = [
  { id: "st33ngy", name: "St33ngy", role: "Empire Founder & Lead Engineer", image: "/avatars/1.jpg", isVerified: true, handle: "st33ngy_n33ga" },
  { id: "amber", name: "Amber", role: "Lead Systems Architect", image: "/avatars/boss_1.jpg", isVerified: true, handle: "loyalties.space" },
  { id: "void", name: "Void Labs", role: "AI & Next.js Core", image: "/avatars/cyber_1.jpg", isVerified: true, handle: "voidlabs" },
  { id: "neon", name: "NeonStack", role: "Cloud & Distributed Storage", image: "/avatars/gold_1.jpg", isVerified: true, handle: "neonstack" }
];

const AMBER_PROFILE = {
  name: "Amber",
  role: "Lead Architect & Developer",
  image: "/avatars/boss_1.jpg",
  status: "Online & Monitoring Nodes"
};

// ============================================================================
// 1. REUSABLE SUB-COMPONENTS
// ============================================================================
const IframePreview = React.memo(({ id, scale = 4, className }: { id: string, scale?: number, className?: string }) => (
  <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
    <div className="origin-top-left pointer-events-none" style={{ width: `${scale * 100}%`, height: `${scale * 100}%`, transform: `scale(${1 / scale})` }}>
      <iframe src={`/niche/${id}/demo`} className="w-full h-full border-none pointer-events-none bg-slate-950" scrolling="no" tabIndex={-1} loading="lazy" title={`Live Preview: ${id}`} />
    </div>
  </div>
));
IframePreview.displayName = "IframePreview";

const ObsidianCard = React.memo(({ children, className = "", onClick }: any) => (
  <div 
    onClick={onClick}
    className={cn(
      "group relative glass-card-hover rounded-3xl border border-white/[0.08] transition-all duration-300 overflow-hidden flex flex-col cursor-pointer",
      className
    )}
  >
    {children}
  </div>
));
ObsidianCard.displayName = "ObsidianCard";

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

  // --- CODE VIEWER MODAL STATE ---
  const [viewingComponentCode, setViewingComponentCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // --- SEARCH & FILTER STATE ---
  const [globalSearch, setGlobalSearch] = useState("");

  // --- OWNED ASSETS ---
  const ownedAssets = useMemo<OwnedAssets>(() => {
    const rawTemplates = Array.isArray((userData?.deployment as any)?.ownedTemplates) ? ((userData?.deployment as any).ownedTemplates as string[]) : [];
    const rawMarketing = Array.isArray((userData?.deployment as any)?.ownedMarketing) ? ((userData?.deployment as any).ownedMarketing as string[]) : [];
    const rawComponents = Array.isArray((userData?.deployment as any)?.ownedComponents) ? ((userData?.deployment as any).ownedComponents as string[]) : [];
    const rawPlaybooks = Array.isArray((userData?.deployment as any)?.ownedPlaybooks) ? ((userData?.deployment as any).ownedPlaybooks as string[]) : [];

    const safeTemplates = [...rawTemplates];
    if (userData?.deployment?.selectedTemplate && (userData?.deployment?.paymentStatus === "verified" || userData?.deployment?.paymentStatus === "pending_verification")) {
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
  const paymentStatus = userData?.deployment?.paymentStatus || (hasBaseWebsite ? "verified" : "idle");
  const isLive = userData?.websiteStatus === "live" && !!userData?.deployment?.vercelUrl;

  // --- GAMIFICATION ---
  const gamification = useMemo(() => {
    const totalAssets = ownedAssets.templates.length + ownedAssets.marketing.length + ownedAssets.playbooks.length + ownedAssets.components.length;
    const level = Math.max(1, Math.floor(totalAssets / 2) + 1);
    const maxXP = level * BASE_LEVEL_XP;
    const xp = ((totalAssets + 1) * XP_PER_ASSET) % maxXP;
    const progress = Math.min(100, Math.round((xp / maxXP) * 100));
    const streak = Math.min(14, totalAssets + 3);
    const points = totalAssets * 500 + 1337 + (streak * STREAK_BONUS);

    return { level, xp, maxXP, progress, streak, points, totalAssets };
  }, [ownedAssets]);

  // --- EFFECTS ---
  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 500);
    return () => clearTimeout(timer);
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

  const handleOpenCheckout = useCallback(() => {
    play("click"); 
    setCheckoutItem(selectedItem); 
    setShowQR(false); 
    setIsInspectorOpen(false);
  }, [selectedItem, play]);

  const handleGenerateInvoice = useCallback(() => { play("success"); setShowQR(true); }, [play]);

  // 🚀 INSTANT VERIFICATION & FULL LOOP PAYMENT HANDLER
  const handleConfirmPayment = async () => {
    play("success"); 
    setShowQR(false);
    
    const deploymentUpdate: any = { 
      paymentStatus: "verified", 
      status: "building",
      startTime: Date.now(),
      adminFeedback: `> [AMBER]: Payment verified successfully.\n> [AMBER]: Node initialized and assets linked to your account.\n> [AMBER]: You can now customize your site parameters in My Projects.`
    };
    
    if (checkoutItem!.type === 'marketing') {
      deploymentUpdate.ownedMarketing = Array.from(new Set([...ownedAssets.marketing, checkoutItem!.id])); 
    } else if (checkoutItem!.type === 'template') { 
      deploymentUpdate.selectedTemplate = checkoutItem!.id;
      deploymentUpdate.ownedTemplates = Array.from(new Set([...ownedAssets.templates, checkoutItem!.id])); 
      deploymentUpdate.selectedAddons = Array.from(activeAddons);
      deploymentUpdate.ownedComponents = Array.from(new Set([...ownedAssets.components, ...Array.from(activeMicroAddons)]));
    } else if (checkoutItem!.type === 'component') {
      deploymentUpdate.ownedComponents = Array.from(new Set([...ownedAssets.components, checkoutItem!.id]));
      if (!hasBaseWebsite && bundledTemplateId) {
        deploymentUpdate.selectedTemplate = bundledTemplateId;
        deploymentUpdate.ownedTemplates = Array.from(new Set([...ownedAssets.templates, bundledTemplateId]));
      }
    } else if (checkoutItem!.type === 'playbook') {
      deploymentUpdate.ownedPlaybooks = Array.from(new Set([...ownedAssets.playbooks, checkoutItem!.id]));
      if (!hasBaseWebsite && bundledTemplateId) {
        deploymentUpdate.selectedTemplate = bundledTemplateId;
        deploymentUpdate.ownedTemplates = Array.from(new Set([...ownedAssets.templates, bundledTemplateId]));
      }
    }
    
    await updateDeployment(deploymentUpdate);
    setCheckoutItem(null);
    toast.success("PAYMENT VERIFIED & ASSET UNLOCKED!", { 
      description: "Compiled directly to your Projects Hub." 
    });

    // Automatically navigate to Projects to show the user their new asset!
    setActiveView('PROJECTS');
  };

  const handleSendSupportMessage = useCallback(async () => {
    if (!supportMessage.trim()) return;
    setIsSubmittingSupport(true); play("click");
    try { 
      await commitFeedback(supportMessage); 
      setSupportMessage(""); 
      play("success"); 
      toast.success("MESSAGE SENT TO ARCHITECT", { description: "Amber will respond to your console shortly." }); 
    } 
    catch (e) { toast.error("FAILED TO SEND"); } 
    finally { setIsSubmittingSupport(false); }
  }, [supportMessage, commitFeedback, play]);

  const handleLogout = useCallback(async () => {
    play("click");
    await signOut(auth);
    router.push("/");
  }, [play, router]);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    play("success");
    toast.success("CODE COPIED TO CLIPBOARD");
    setTimeout(() => setCopiedCode(false), 2000);
  };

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
      const base = data?.basePrice || 4999; 
      const addons = Array.from(activeAddons).reduce((sum, id) => { const a = data?.addons?.find((a: any) => a.id === id); return sum + (a ? a.price : 0); }, 0);
      total = base + addons;
    } else if (checkoutItem.type === 'playbook') {
      const pbKey = Object.keys(PLAYBOOKS_DATA).find(k => k === checkoutItem.id);
      data = pbKey ? PLAYBOOKS_DATA[pbKey] : { priceINR: 49, label: "Strategic Playbook" };
      total = data.priceINR || 49;
    } else {
      data = UI_COMPONENTS.find(c => c.id === checkoutItem.id);
      total = data?.price || 149;
    }
    return { data, totalINR: total };
  }, [checkoutItem, activeAddons]);

  const isCheckoutValid = () => true;

  // --- FILTERED DATA ---
  const filteredTemplates = useMemo(() => Object.entries(NICHE_DATA).filter(([_, niche]: [string, any]) => !globalSearch || niche.label.toLowerCase().includes(globalSearch.toLowerCase())), [globalSearch]);
  const filteredMarketing = useMemo(() => Object.entries(MARKETING_PACKAGES).filter(([_, pkg]: [string, any]) => !globalSearch || pkg.label.toLowerCase().includes(globalSearch.toLowerCase())), [globalSearch]);

  // ==========================================
  // RENDERER: HOME / DISCOVERY
  // ==========================================
  const renderHome = () => {
    const primaryOwnedId = ownedAssets.templates[0] || ownedAssets.marketing[0];
    const primaryOwnedType = ownedAssets.templates[0] ? 'template' : 'marketing';
    const primaryOwnedData = primaryOwnedType === 'template' && primaryOwnedId ? NICHE_DATA[primaryOwnedId] : primaryOwnedType === 'marketing' && primaryOwnedId ? MARKETING_PACKAGES[primaryOwnedId] : null;

    return (
      <div className="animate-in fade-in duration-500 space-y-12">
        {/* GAMIFICATION HUD */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between shadow-2xl relative overflow-hidden border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 blur-[90px] pointer-events-none" />
          
          <div className="flex items-center gap-5 z-10">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-2xl font-extrabold shadow-xl shadow-indigo-500/25 font-display">
                {gamification.level}
              </div>
              <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-md">
                <Crown size={10} /> LVL
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">Commander Dashboard</h1>
                <div className="flex items-center gap-1 text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 rounded-full text-xs font-bold font-mono">
                  <Flame size={14} className="fill-amber-400" />
                  <span>{gamification.streak}D STREAK</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-medium flex items-center gap-2">
                <span>Loyalty Power:</span>
                <span className="text-sm font-bold text-indigo-400 font-mono">{gamification.points.toLocaleString()} PTS</span>
                <Sparkles size={13} className="text-amber-400" />
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-md w-full z-10">
            <div className="flex justify-between text-xs font-semibold mb-2 text-slate-400">
              <span className="font-display">Level {gamification.level} Progression</span>
              <span className="font-mono text-indigo-300">{gamification.xp} / {gamification.maxXP} XP</span>
            </div>
            <div className="h-3 bg-slate-900/90 rounded-full overflow-hidden border border-white/10 p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 rounded-full transition-all duration-700 ease-out shadow-sm"
                style={{ width: `${gamification.progress}%` }}
              />
            </div>
            <div className="text-[10px] text-right mt-1.5 text-slate-400 font-mono">Next level unlock: <span className="text-indigo-400 font-bold">{gamification.maxXP - gamification.xp} XP</span></div>
          </div>

          <div className="flex items-center gap-5 text-xs z-10">
            <div className="text-center">
              <div className="text-2xl font-extrabold text-white font-display">{gamification.totalAssets}</div>
              <div className="text-[10px] text-slate-400 uppercase font-mono tracking-wider mt-0.5">Owned Assets</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div className="flex flex-col gap-2">
              <div className="px-3.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-1.5 text-emerald-400 text-xs font-bold font-mono">
                <Trophy size={13} /> {ownedAssets.playbooks.length} Playbooks
              </div>
              <div className="px-3.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-1.5 text-indigo-300 text-xs font-bold font-mono">
                <Star size={13} /> {ownedAssets.components.length} Power-Ups
              </div>
            </div>
          </div>
        </div>

        {/* DYNAMIC TOP ASSET SHOWCASE */}
        {hasBaseWebsite && primaryOwnedData && (
          <section className="relative rounded-3xl overflow-hidden glass-card p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 border border-indigo-500/30 shadow-2xl">
             <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[100px] pointer-events-none" />
             <div className="relative w-44 h-44 md:w-56 md:h-56 shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-xl">
               <img src={getImageSrc(primaryOwnedType, primaryOwnedId, primaryOwnedData)} alt="" onError={handleImageError} className="w-full h-full object-cover" />
             </div>
             <div className="relative z-10 flex-1 space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  {isLive ? (
                    <><CheckCircle2 size={14} className="text-emerald-400" /><span className="text-xs font-bold text-emerald-400 font-mono">LIVE PRODUCTION NODE</span></>
                  ) : (
                    <><ShieldCheck size={14} className="text-indigo-400" /><span className="text-xs font-bold text-indigo-300 font-mono">ACTIVE DEPLOYMENT NODE</span></>
                  )}
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white font-display tracking-tight">{primaryOwnedData.label}</h2>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
                  {primaryOwnedData.description}
                </p>
                
                <div className="flex flex-wrap gap-3 pt-2">
                  {isLive ? (
                    <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="h-11 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-xl transition-all shadow-lg flex items-center gap-2">
                      Open Live Website <ExternalLink size={14} />
                    </a>
                  ) : (
                    <Link href={`/niche/${primaryOwnedId}`} className="h-11 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs rounded-xl transition-all shadow-lg flex items-center gap-2">
                      <Settings size={14} /> Configure Website Parameters
                    </Link>
                  )}
                  <button onClick={() => switchView('PROJECTS')} className="h-11 px-6 glass-card hover:bg-white/[0.08] text-slate-200 font-semibold text-xs rounded-xl transition-all border border-white/10">
                    View Empire Hub
                  </button>
                </div>
             </div>
          </section>
        )}

        {/* ─── FULL ARCHITECTURES ─── */}
        <section>
          <div className="flex items-center justify-between mb-8 border-b border-white/[0.08] pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <LayoutGrid className="text-indigo-400" size={26} /> Industry Frameworks
            </h2>
            <span className="text-xs text-slate-400 font-mono">{filteredTemplates.length} Solutions Available</span>
          </div>
          
          {filteredTemplates.length === 0 ? (
            <div className="py-16 text-center text-slate-500 text-sm">No frameworks found matching your query.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map(([id, niche]: [string, any]) => {
                const isOwned = ownedAssets.templates.includes(id);
                
                return (
                  <ObsidianCard key={id} onClick={(e: any) => openInspector(id, 'template', e)}>
                    <div className="relative h-48 overflow-hidden bg-slate-900 shrink-0 border-b border-white/[0.08]">
                      <img 
                        src={getImageSrc('template', id, niche)} 
                        alt={niche.label} 
                        onError={handleImageError}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-85 group-hover:opacity-100" 
                      />
                      
                      <div className="absolute top-3 left-3 z-20">
                         <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-indigo-300 border border-indigo-500/30 font-mono">
                           {niche.category}
                         </span>
                      </div>
                      
                      <div className="absolute top-3 right-3 z-20">
                         {isOwned && (
                           <span className="bg-emerald-500 text-black text-[10px] font-black uppercase px-2.5 py-1 rounded-lg shadow-lg font-mono">
                             OWNED
                           </span>
                         )}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 font-display group-hover:text-indigo-400 transition-colors leading-snug">{niche.label}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mb-6 leading-relaxed">
                        {niche.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-white/[0.08] mt-auto">
                        <div className="flex flex-col">
                           <span className="text-[10px] text-slate-400 font-mono uppercase">Setup Cost</span>
                           <span className="text-2xl font-extrabold text-white font-display">₹{niche.basePrice ? niche.basePrice.toLocaleString() : "4,999"}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link 
                            href={`/niche/${id}/demo`}
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center justify-center h-10 px-3.5 rounded-xl text-xs font-semibold transition-all bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10"
                          >
                            <ExternalLink size={14} className="mr-1" /> Demo
                          </Link>
                          <button 
                            onClick={(e) => { e.stopPropagation(); openInspector(id, 'template', e); }}
                            className={cn(
                              "h-10 px-5 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer", 
                              isOwned ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30" : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
                            )}
                          >
                            {isOwned ? 'Configure' : 'Inspect'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </ObsidianCard>
                );
              })}
            </div>
          )}
        </section>

        {/* GROWTH PACKAGES */}
        <section className="pt-8 border-t border-white/[0.08]">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <TrendingUp className="text-emerald-400" size={26} /> Growth Retainers & Services
            </h2>
          </div>
          
          {filteredMarketing.length === 0 ? (
             <div className="py-16 text-center text-slate-500 text-sm">No packages found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMarketing.map(([id, pkg]: [string, any]) => (
                <ObsidianCard key={id} className="p-6 md:flex-row gap-6 items-center md:items-start" onClick={(e: any) => openInspector(id, 'marketing', e)}>
                  <div className="relative w-32 h-32 shrink-0 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shadow-lg">
                    <img src={getImageSrc('marketing', id, pkg)} onError={handleImageError} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between h-full space-y-2">
                    <div>
                      <div className="text-[10px] font-bold text-indigo-400 uppercase font-mono tracking-widest mb-1">Growth Engine</div>
                      <h3 className="text-2xl font-bold text-white font-display">{pkg.label}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mt-1">{pkg.description}</p>
                    </div>
                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                      <span className="text-2xl font-extrabold text-white font-display">₹{pkg.price.toLocaleString()}</span>
                      <button onClick={(e) => { e.stopPropagation(); openInspector(id, 'marketing', e); }} className={cn("px-5 py-2.5 rounded-xl text-xs font-bold transition-all", ownedAssets.marketing.includes(id) ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white")}>
                        {ownedAssets.marketing.includes(id) ? 'Active' : 'Inspect'}
                      </button>
                    </div>
                  </div>
                </ObsidianCard>
              ))}
            </div>
          )}
        </section>

        {/* DEVELOPER PARTNERS */}
        <section className="pt-8 border-t border-white/[0.08]">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Crown className="text-amber-400" size={26} /> Developer Network
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEVELOPERS.map((dev) => (
              <div key={dev.id} className="glass-card p-6 rounded-3xl border border-white/[0.08] flex flex-col items-center text-center group hover:border-indigo-500/30 transition-colors">
                <div className="relative w-20 h-20 mb-4 rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-md">
                    <img src={dev.image} alt={dev.name} onError={handleImageError} className="w-full h-full object-cover" />
                    {dev.isVerified && <div className="absolute top-1 right-1 bg-emerald-500 text-black w-5 h-5 rounded-full flex items-center justify-center text-xs"><CheckCircle2 size={12} strokeWidth={3} /></div>}
                </div>
                
                <h3 className="text-white font-bold text-base font-display">{dev.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{dev.role}</p>
                
                {dev.handle && (
                  <a href={`https://instagram.com/${dev.handle}`} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-1.5 bg-white/[0.04] hover:bg-indigo-500/20 text-indigo-300 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border border-white/[0.08]">
                    <Instagram size={13} className="text-pink-400" /> @{dev.handle}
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
  // RENDERER: PROJECTS (MY EMPIRE HUB)
  // ==========================================
  const renderProjects = () => (
    <div className="animate-in fade-in duration-500 space-y-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display flex items-center gap-4">
            My Empire Hub <FolderGit2 className="text-indigo-400" size={36} />
          </h1>
          <p className="text-xs font-medium text-slate-400">Manage live deployments, configure parameters, and review unlocked power-ups.</p>
        </div>
      </div>

      {/* LEAD ARCHITECT BANNER */}
      <div className="glass-card border border-indigo-500/30 p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/15 blur-[80px] rounded-full pointer-events-none" />
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-indigo-500/50 shadow-xl shadow-indigo-500/20 bg-slate-900">
             <img src={AMBER_PROFILE.image} onError={handleImageError} className="w-full h-full object-cover" alt="Amber" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-emerald-500 border-2 border-[#08090e] rounded-full flex items-center justify-center text-black shadow-md">
            <Cpu size={14} strokeWidth={2.5} />
          </div>
        </div>
        <div className="flex-1 text-center sm:text-left z-10 space-y-1">
          <div className="text-[10px] font-bold font-mono text-indigo-300 uppercase tracking-widest flex items-center justify-center sm:justify-start gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> YOUR ASSIGNED LEAD ARCHITECT
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">{AMBER_PROFILE.name}</h3>
          <p className="text-xs text-slate-400 font-medium">{AMBER_PROFILE.role} • {AMBER_PROFILE.status}</p>
        </div>
        <div className="z-10 w-full sm:w-auto">
           <Button onClick={() => switchView('ADVISOR')} className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs h-12 rounded-xl transition-all shadow-lg shadow-indigo-500/20 px-8">
             Message Amber
           </Button>
        </div>
      </div>

      {/* DEVELOPER SYNC & TERMINAL LOGS */}
      <div className="glass-card border border-white/[0.08] p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-xl">
         <div className="flex items-center justify-between mb-4 border-b border-white/[0.08] pb-4">
            <h4 className="text-sm font-bold text-white font-display flex items-center gap-2.5">
              <Terminal size={18} className="text-emerald-400"/> Developer Sync & Live Feed
            </h4>
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Handshake Active
            </span>
         </div>
         <div className="bg-[#050609] p-5 rounded-2xl border border-white/[0.06] font-mono text-xs text-emerald-400 leading-relaxed whitespace-pre-wrap shadow-inner">
            {userData?.deployment?.adminFeedback || (
              paymentStatus === "verified" || hasBaseWebsite
                ? `> System ready. Active nodes verified.\n> Developer sync status: Connected.\n> All purchased modules and frameworks accessible.`
                : `> No active website node detected.\n> Select an industry framework from Discovery to initiate setup.`
            )}
         </div>
      </div>

      {!hasActivePlan ? (
        <div className="glass-card rounded-3xl p-12 text-center flex flex-col items-center shadow-xl border border-white/[0.08]">
          <FolderGit2 size={48} className="text-slate-600 mb-4" />
          <h3 className="text-2xl font-bold text-white font-display mb-2">No Active Deployments Yet</h3>
          <p className="text-slate-400 mb-8 text-sm max-w-md">Browse our industry frameworks or growth retainers to launch your high-converting online presence.</p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => switchView('HOME')} className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs h-12 px-8 rounded-xl shadow-lg">
              Browse Frameworks
            </Button>
            <a href={`tel:${SUPPORT_PHONE}`} className="flex items-center justify-center glass-card hover:bg-white/[0.08] text-slate-200 font-semibold text-xs h-12 px-8 rounded-xl border border-white/10">
              <Phone size={14} className="mr-2 text-indigo-400" /> Talk to Developer
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          
          {/* OWNED WEBSITES */}
          {ownedAssets.templates.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white font-display mb-6 border-b border-white/[0.08] pb-3 flex items-center gap-2">
                Active Website Deployments
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.templates.map(id => {
                  const niche = NICHE_DATA[id]; if(!niche) return null;
                  return (
                    <div key={id} className="glass-card p-6 rounded-3xl border border-white/[0.08] hover:border-indigo-500/40 flex flex-col shadow-xl transition-all group">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-18 h-18 rounded-2xl bg-slate-900 overflow-hidden shrink-0 border border-white/10 shadow-md">
                           <img src={getImageSrc('template', id, niche)} onError={handleImageError} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-white text-lg font-display leading-tight">{niche.label}</h3>
                          <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 font-mono">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"/> 
                            <span>{isLive ? "LIVE NODE" : "READY FOR CONFIG"}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/[0.08] mt-auto flex flex-col gap-2.5">
                        {isLive && userData?.deployment?.vercelUrl && (
                          <a href={userData.deployment.vercelUrl} target="_blank" rel="noopener noreferrer" className="w-full h-11 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-xl flex items-center justify-center text-xs font-bold transition-all">
                            Open Live Site <ExternalLink size={14} className="ml-1.5" />
                          </a>
                        )}
                        <Link href={`/niche/${id}`} className="w-full h-11 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl flex items-center justify-center text-xs font-bold transition-all shadow-md">
                           <Settings size={14} className="mr-1.5"/> Configure Brand & Domain
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* OWNED MARKETING */}
          {ownedAssets.marketing.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white font-display mb-6 border-b border-white/[0.08] pb-3">Active Growth Retainers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.marketing.map(id => {
                  const pkg = MARKETING_PACKAGES[id]; if(!pkg) return null;
                  return (
                    <div key={id} className="glass-card p-6 rounded-3xl border border-white/[0.08] flex flex-col shadow-xl">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center shrink-0 border border-white/10 overflow-hidden">
                          <img src={getImageSrc('marketing', id, pkg)} onError={handleImageError} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-lg font-display">{pkg.label}</h3>
                          <div className="text-xs text-emerald-400 font-mono mt-1">Growth Protocol Active</div>
                        </div>
                      </div>
                      <Button onClick={() => switchView('ADVISOR')} className="mt-auto w-full h-11 glass-card hover:bg-white/[0.08] text-slate-200 rounded-xl text-xs font-semibold border border-white/10">
                        Request Growth Report
                      </Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* UNLOCKED PLAYBOOKS */}
          {ownedAssets.playbooks.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white font-display mb-6 border-b border-white/[0.08] pb-3">Unlocked Business Playbooks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedAssets.playbooks.map(id => {
                  const pb = PLAYBOOKS_DATA[id] || { label: "Playbook", icon: BookOpen, category: "Knowledge Base" };
                  const PbIcon = pb.icon;
                  return (
                    <div key={id} className="glass-card p-6 rounded-3xl border border-white/[0.08] flex flex-col shadow-xl">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center shrink-0">
                           <PbIcon size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-base font-display">{pb.label}</h3>
                          <div className="text-xs text-slate-400 font-mono mt-0.5">{pb.category}</div>
                        </div>
                      </div>
                      <Button 
                        onClick={(e) => handleOpenPlaybookReader(id, e)} 
                        className="mt-auto w-full h-11 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                      >
                        Launch Interactive Reader <ArrowUpRight size={14} className="ml-1.5"/>
                      </Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* UNLOCKED COMPONENTS */}
          {ownedAssets.components.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white font-display mb-6 border-b border-white/[0.08] pb-3">Unlocked UI Power-Ups & Code</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {ownedAssets.components.map(id => {
                  const comp = UI_COMPONENTS.find(c => c.id === id); if(!comp) return null;
                  return (
                    <div key={id} className="glass-card p-5 rounded-3xl border border-white/[0.08] flex flex-col shadow-xl">
                      <div className="aspect-video rounded-2xl bg-slate-900 overflow-hidden mb-3 border border-white/10">
                        <img src={getImageSrc('component', id, comp)} onError={handleImageError} className="w-full h-full object-cover" alt=""/>
                      </div>
                      <h3 className="font-bold text-white text-sm font-display mb-1 truncate">{comp.name}</h3>
                      <div className="text-xs font-mono text-emerald-400 mb-3 flex items-center gap-1"><CheckCircle2 size={12}/> Ready to Use</div>
                      <Button 
                        onClick={() => setViewingComponentCode(comp.name)}
                        className="mt-auto w-full h-9 bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 rounded-xl text-xs font-semibold border border-white/10"
                      >
                        <Code2 size={12} className="mr-1 text-indigo-400" /> View Code
                      </Button>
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
            <ObsidianCard key={id} onClick={(e: any) => { e.stopPropagation(); isOwned ? handleOpenPlaybookReader(id, e) : openInspector(id, 'playbook', e); }}>
               <div className="p-6 flex flex-col h-full">
                 <div className="flex justify-between items-start mb-6">
                   <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shadow-lg">
                      <PbIcon size={26} />
                   </div>
                   {isOwned && <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold rounded-full">UNLOCKED</div>}
                 </div>
                 <h3 className="text-xl font-bold text-white mb-1 font-display">{pb.label}</h3>
                 <p className="text-xs font-mono font-bold text-indigo-400 uppercase mb-3">{pb.category}</p>
                 <p className="text-xs text-slate-400 line-clamp-3 mb-6 leading-relaxed">{pb.description}</p>
                 
                 <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 mt-auto">
                    {!isOwned && <span className="font-extrabold text-2xl text-emerald-400 font-display">₹{pb.priceINR}</span>}
                    {isOwned ? (
                      <Button 
                        onClick={(e) => handleOpenPlaybookReader(id, e)} 
                        className="w-full h-11 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                      >
                        Open Playbook <ArrowUpRight size={14} className="ml-1.5"/>
                      </Button>
                    ) : (
                      <span className="text-xs font-bold px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-indigo-600 text-slate-200 hover:text-white transition-all border border-white/10">
                        Unlock Strategy
                      </span>
                    )}
                 </div>
               </div>
            </ObsidianCard>
          )
        })}
      </div>
    );

    return (
      <div className="animate-in fade-in duration-300 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4 border-b border-white/[0.08] pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display flex items-center gap-3">
              Business Playbooks <BookOpen className="text-indigo-400" size={36} />
            </h1>
            <p className="text-xs font-medium text-slate-400">Step-by-step tactics, scripts, and high-ticket growth formulas.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-4 py-2 rounded-full font-mono">
            <Star size={14} className="text-amber-400" /> {unlocked.length} Unlocked • {allPlaybooks.length} Total
          </div>
        </div>

        {filteredPlaybooks.length === 0 ? (
           <div className="py-16 text-center text-slate-500 text-sm">No playbooks found.</div>
        ) : (
          <>
            {unlocked.length > 0 && (
              <div className="mb-10">
                <h2 className="text-xl font-bold text-white font-display mb-4 flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-400" size={22} /> My Unlocked Playbooks
                </h2>
                {renderGrid(unlocked, true)}
              </div>
            )}

            <div>
               <h2 className="text-xl font-bold text-white font-display mb-4">Available Strategic Playbooks</h2>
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
       <div className="glass-card rounded-3xl p-3 shadow-xl h-fit border border-white/[0.08]">
           <PlayerStatusCard userData={userData} />
           
           <div className="p-6 border-t border-white/[0.08] flex items-center gap-4 bg-white/[0.02] rounded-b-2xl mt-2">
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/10 bg-slate-900 p-0.5">
                   <img src={AMBER_PROFILE.image} onError={handleImageError} className="w-full h-full object-cover rounded-xl" alt="Amber" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-[#08090e] rounded-full flex items-center justify-center shadow-md"><Cpu size={9} className="text-black" /></div>
              </div>
              <div>
                 <h4 className="text-white font-bold text-base font-display">{AMBER_PROFILE.name}</h4>
                 <div className="text-xs text-emerald-400 font-mono mt-0.5 flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> {AMBER_PROFILE.status}</div>
              </div>
           </div>
       </div>
       <div className="glass-card rounded-3xl p-8 shadow-xl flex flex-col border border-white/[0.08]">
          <h3 className="font-bold text-2xl text-white font-display mb-2 flex items-center gap-2.5">
            <MessageSquare size={22} className="text-indigo-400" /> Direct Architect Line
          </h3>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">Need custom website modifications, copy updates, or setup consultation? Send a direct message to our developer team.</p>
          <div className="relative z-10 flex-1 flex flex-col">
            <textarea value={supportMessage} onChange={(e) => setSupportMessage(e.target.value)} placeholder="Type your query or instruction here for the engineering team..." className="w-full flex-1 min-h-[160px] bg-[#050609] border border-white/10 p-5 text-xs text-white focus:border-indigo-500 outline-none resize-none rounded-2xl transition-all placeholder:text-slate-600 font-mono" />
            <Button onClick={handleSendSupportMessage} disabled={isSubmittingSupport || !supportMessage.trim()} className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs h-12 rounded-xl transition-all shadow-lg disabled:opacity-50">
              {isSubmittingSupport ? <Loader2 className="animate-spin" size={16} /> : <><Send size={14} className="mr-2"/> Transmit Message</>}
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
      <div className="glass-card rounded-3xl p-8 shadow-xl border border-white/[0.08]">
        <h3 className="text-2xl font-bold text-white font-display mb-6 flex items-center gap-3"><Terminal size={22} className="text-indigo-400" /> Connected Socials & Brand</h3>
        <div className="border border-white/[0.06] p-6 rounded-2xl bg-white/[0.02]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center border border-pink-500/20 shrink-0"><Instagram className="text-pink-400" size={22} /></div>
            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-slate-300 mb-2">Instagram Business Handle</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input placeholder="@yourbusiness" className="flex-1 bg-[#050609] border-white/10 text-white text-xs h-11 rounded-xl focus:border-indigo-500 transition-colors px-4 font-mono" />
                <Button onClick={() => toast.success("HANDLE SAVED")} className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs h-11 px-6 rounded-xl shadow-md">Save Handle</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="glass-card rounded-3xl p-8 shadow-xl border border-white/[0.08]">
         <h3 className="text-2xl font-bold text-white font-display mb-4 flex items-center gap-3"><LockIcon size={22} className="text-rose-500" /> Account Controls</h3>
         <p className="text-xs text-slate-400 mb-6">Disconnect current authentication session from this device.</p>
         <Button onClick={handleLogout} className="bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/30 font-bold text-xs h-12 px-8 rounded-xl transition-all">Sign Out Account</Button>
      </div>
    </div>
  );

  // ==========================================
  // RENDERER: PLAYBOOK READER
  // ==========================================
  const renderPlaybookReader = () => {
    if (!activePlaybookReaderId) return null;
    
    const meta = PLAYBOOKS_DATA[activePlaybookReaderId] || {
      label: "Strategic Business Playbook",
      icon: BookOpen
    };
    const content = PLAYBOOK_DATA[activePlaybookReaderId] || PLAYBOOK_DATA["app-review"] || {};
    const ReaderIcon = meta.icon;

    return (
      <div className="animate-in fade-in duration-300 space-y-6 max-w-4xl mx-auto">
        <button 
          onClick={() => switchView('PLAYBOOKS')} 
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors font-semibold glass-card px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={14} /> Back to Playbooks Hub
        </button>
        
        <div className="glass-card rounded-3xl p-8 md:p-10 shadow-2xl border border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-8 border-b border-white/[0.08] pb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 shrink-0 shadow-lg">
              <ReaderIcon size={32} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">{meta?.label}</h1>
              <p className="text-xs font-semibold text-emerald-400 mt-1.5 flex items-center gap-1.5 font-mono">
                <CheckCircle2 size={14} /> Verified Playbook Curriculum
              </p>
            </div>
          </div>

          <div className="space-y-10">
            {content.modules?.map((mod: any, i: number) => (
              <div key={mod.id || i}>
                <h2 className="text-xl font-bold text-white font-display mb-6 border-l-4 border-indigo-500 pl-4">
                  {mod.title}
                </h2>
                
                <div className="space-y-6">
                  {mod.questions?.map((q: any, j: number) => (
                    <div key={q.id || j} className="bg-[#050609] border border-white/[0.08] p-6 rounded-2xl shadow-inner">
                      <h3 className="font-bold text-white text-sm mb-4 leading-relaxed font-display"><span className="text-indigo-400 mr-2 font-mono">Q{j+1}.</span> {q.question}</h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                        {Object.entries(q.options || {}).map(([key, value]) => (
                          <div key={key} className={cn("p-4 rounded-xl text-xs transition-all border", q.correctAnswer === key ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300 font-semibold" : "border-white/[0.06] bg-white/[0.02] text-slate-400")}>
                            <strong className={cn("mr-1.5 font-bold text-sm font-mono", q.correctAnswer === key ? "text-emerald-400" : "text-slate-500")}>{key}.</strong> {value as string}
                          </div>
                        ))}
                      </div>
                      
                      <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                        <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5 font-mono">
                          <Zap size={14} className="fill-indigo-400" /> Strategic Breakthrough
                        </p>
                        <p className="text-xs text-slate-300 leading-relaxed font-medium">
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
        const pbMeta = PLAYBOOKS_DATA[selectedItem.id] || { label: "Playbook", priceINR: 49 };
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
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
        <div className="w-full max-w-4xl glass-card border border-white/10 rounded-3xl flex flex-col shadow-2xl max-h-[90vh] overflow-hidden animate-in zoom-in-95 relative text-slate-100">
          
          {/* Modal Header */}
          <div className="p-6 flex justify-between items-center border-b border-white/[0.08] bg-white/[0.02] shrink-0">
            <div className="font-bold text-white text-xs font-mono uppercase tracking-wider flex items-center gap-2">
              <Blocks size={18} className="text-indigo-400" /> {selectedItem.type === 'component' ? 'Component Inspector' : selectedItem.type === 'playbook' ? 'Playbook Blueprint' : 'Architecture Inspector'}
            </div>
            <button onClick={() => setIsInspectorOpen(false)} className="text-slate-400 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] p-2 rounded-full transition-colors"><X size={16} /></button>
          </div>
          
          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
            <div className="flex flex-col md:flex-row gap-8">
               <div className="w-full md:w-1/2 space-y-4 shrink-0">
                 <div className={cn("w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/10 relative shadow-lg", selectedItem.type === 'component' ? "aspect-video" : "aspect-square")}>
                   {(selectedItem.type === 'template' || selectedItem.type === 'marketing') ? (
                     <IframePreview id={selectedItem.id} scale={3.5} className="opacity-90" />
                   ) : (
                     <img src={getImageSrc(selectedItem.type, selectedItem.id, inspectorData)} onError={handleImageError} className="w-full h-full object-cover" alt="" />
                   )}
                 </div>
                 <div>
                   <h3 className="text-2xl font-extrabold text-white font-display mb-2">{inspectorData.label || inspectorData.name}</h3>
                   <p className="text-xs text-slate-400 leading-relaxed">{inspectorData.description || inspectorData.desc}</p>
                 </div>
               </div>
               
               <div className="w-full md:w-1/2 space-y-6">
                  {selectedItem.type === 'component' ? (
                    <div className="bg-[#050609] border border-white/10 p-6 rounded-2xl space-y-3 text-xs text-slate-300 font-mono">
                       <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/[0.08] pb-3 flex items-center gap-2"><Code2 size={16} className="text-indigo-400"/> Technical Specs</h4>
                       <p className="pl-3 border-l-2 border-indigo-500 text-slate-300">{`React 19 / Next.js 16 Component`}</p>
                       <p className="pl-3 border-l-2 border-indigo-500 text-slate-300">{`Tailwind CSS v4 & Framer Motion Ready`}</p>
                       <p className="pl-3 border-l-2 border-indigo-500 text-slate-300">{`Zero external bloated runtime libraries`}</p>
                       <p className="text-emerald-400 font-semibold mt-4 border-t border-white/[0.08] pt-3">{`100% Modifiable Source Code included.`}</p>
                    </div>
                  ) : (
                    <div className="bg-[#050609] border border-white/10 p-6 rounded-2xl space-y-4">
                      <h4 className="text-xs font-bold text-white font-display uppercase tracking-wider border-b border-white/[0.08] pb-3">
                        {selectedItem.type === 'playbook' ? 'Included Modules' : 'Package Capabilities:'}
                      </h4>
                      <ul className="space-y-3">
                        {inspectorData.features?.map((feat: string, i: number) => (
                          <li key={i} className="flex items-start gap-3 text-xs text-slate-200 font-medium">
                             <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-400" /> {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Addons Selection */}
                  {!isOwned && selectedItem.type === 'template' && inspectorData.addons && (
                    <div className="space-y-4 pt-2">
                      <h4 className="text-xs font-bold text-white font-display flex items-center justify-between uppercase tracking-wider border-b border-white/[0.08] pb-3">
                        Optional Add-ons <span className="text-[10px] text-indigo-300 bg-indigo-500/10 px-2.5 py-0.5 rounded-full font-mono">POWER-UPS</span>
                      </h4>
                      <div className="space-y-2.5">
                        {inspectorData.addons.map((addon: any) => {
                          const isSelected = activeAddons.has(addon.id);
                          return (
                            <div key={addon.id} onClick={() => toggleAddon(addon.id)} className={cn("p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between group", isSelected ? "bg-indigo-500/15 border-indigo-500/40 shadow-lg" : "bg-white/[0.02] border-white/[0.06] hover:border-white/20")}>
                              <div>
                                <div className={cn("text-xs font-bold transition-colors font-display", isSelected ? "text-indigo-300" : "text-white")}>{addon.name}</div>
                                <div className="text-xs font-mono font-bold text-emerald-400 mt-0.5">+₹{addon.price.toLocaleString()}</div>
                              </div>
                              <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center transition-all", isSelected ? "bg-indigo-600 border-indigo-500 text-white" : "border-white/20")}>
                                {isSelected && <Check size={12} strokeWidth={3} />}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
               </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-white/[0.08] bg-white/[0.02] flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
             {isOwned ? (
               <>
                 <div>
                   <div className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1.5"><CheckCircle2 size={16}/> Asset Unlocked</div>
                   <div className="text-lg font-bold text-white font-display">Active in your Empire Hub</div>
                 </div>
                 <Button onClick={() => { setIsInspectorOpen(false); switchView(selectedItem.type === 'playbook' ? 'PLAYBOOKS' : 'PROJECTS'); }} className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs h-12 px-8 rounded-xl transition-all shadow-lg">
                   {selectedItem.type === 'playbook' ? 'Open in Reader' : 'Manage in Projects'}
                 </Button>
               </>
             ) : (
               <>
                 <div>
                   <div className="text-xs font-mono text-slate-400">Total Investment</div>
                   <div className="text-3xl font-extrabold text-emerald-400 font-display">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                 </div>
                 <Button onClick={handleOpenCheckout} className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs h-12 px-8 rounded-xl transition-all shadow-xl shadow-indigo-500/25">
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
      <div className="flex h-screen items-center justify-center bg-[#08090e] text-indigo-400 text-sm font-mono">
        <Loader2 className="mr-3 animate-spin" size={24} />
        Initializing Empire Hub...
      </div>
    );
  }

  return (
    <main className="flex h-screen bg-[#08090e] text-slate-100 font-sans overflow-hidden selection:bg-indigo-600 selection:text-white relative">
      
      {/* ─── LEFT SIDEBAR ─── */}
      <aside className="w-[280px] flex-col gap-3 p-4 shrink-0 hidden md:flex z-10 glass-panel border-r border-white/[0.08] relative">
        <div className="glass-card rounded-2xl p-5 flex flex-col gap-3 border border-white/[0.08] mb-2 shadow-lg">
          <Link href="/" className="flex items-center gap-3 text-white font-bold text-lg cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-inner group-hover:scale-105 transition-transform">
              <LayoutGrid size={20} />
            </div>
            <div>
              <div className="font-display font-extrabold text-base leading-none text-white">Loyalties Network</div>
              <div className="text-[10px] text-indigo-400 font-mono mt-1">EMPIRE OS v3.2</div>
            </div>
          </Link>
        </div>

        <div className="glass-card rounded-2xl p-3 flex-1 overflow-y-auto flex flex-col border border-white/[0.08] custom-scrollbar shadow-lg relative">
          <div className="space-y-1 mb-6 relative z-10">
            <div className="px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">Discovery</div>
            <button onClick={() => switchView('HOME')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer", activeView === 'HOME' ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md" : "hover:text-white hover:bg-white/[0.04] text-slate-400")}><Home size={18} className={activeView === 'HOME' ? "text-indigo-400" : ""}/> Web Apps & Growth</button>
            <button onClick={() => switchView('COMPONENTS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer", activeView === 'COMPONENTS' ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md" : "hover:text-white hover:bg-white/[0.04] text-slate-400")}><Component size={18} className={activeView === 'COMPONENTS' ? "text-indigo-400" : ""}/> UI Power-Ups</button>
            <button onClick={() => switchView('PLAYBOOKS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer", activeView === 'PLAYBOOKS' ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md" : "hover:text-white hover:bg-white/[0.04] text-slate-400")}><BookOpen size={18} className={activeView === 'PLAYBOOKS' ? "text-indigo-400" : ""}/> Strategy Playbooks</button>
          </div>

          <div className="space-y-1 mb-6 relative z-10">
             <div className="px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">Management</div>
             <button onClick={() => switchView('PROJECTS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer", activeView === 'PROJECTS' ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md" : "hover:text-white hover:bg-white/[0.04] text-slate-400")}><FolderGit2 size={18} className={activeView === 'PROJECTS' ? "text-emerald-400" : ""}/> My Projects Hub</button>
             <button onClick={() => switchView('ADVISOR')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer", activeView === 'ADVISOR' ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md" : "hover:text-white hover:bg-white/[0.04] text-slate-400")}><MessageSquare size={18} className={activeView === 'ADVISOR' ? "text-indigo-400" : ""}/> Architect Chat</button>
          </div>

          <div className="mt-auto space-y-1 border-t border-white/[0.08] pt-4 relative z-10">
             {isAdmin && <Link href="/overseer" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-amber-400 hover:bg-amber-500/10 transition-all border border-amber-500/20"><Terminal size={18}/> Admin Overseer</Link>}
             <button onClick={() => switchView('SETTINGS')} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer", activeView === 'SETTINGS' ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md" : "hover:text-white hover:bg-white/[0.04] text-slate-400")}><Settings size={18}/> Account Settings</button>
             <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer"><LogOut size={18}/> Sign Out</button>
          </div>
        </div>
      </aside>

      {/* ─── CENTER CONSOLE ─── */}
      <section className="flex-1 flex flex-col min-w-0 bg-[#0c101a]/70 rounded-3xl my-3 mr-3 overflow-y-auto relative scroll-smooth custom-scrollbar transition-all duration-300 border border-white/[0.08] shadow-2xl z-20">
        
        {/* Sticky Header with Search */}
        <header className="sticky top-0 z-40 px-6 sm:px-10 py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#08090e]/85 backdrop-blur-xl border-b border-white/[0.08]">
          <div className="flex items-center gap-4 w-full sm:w-1/3">
             <div className="font-extrabold text-white text-xl sm:text-2xl font-display tracking-tight capitalize truncate">
                {activeView.toLowerCase().replace('_', ' ')}
             </div>
          </div>
          
          {/* Global Search Bar */}
          {(activeView === 'HOME' || activeView === 'PLAYBOOKS' || activeView === 'COMPONENTS') && (
            <div className="w-full sm:w-1/3 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-indigo-400 transition-colors" size={16} />
              <Input 
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search frameworks, playbooks, tools..."
                className="w-full bg-[#050609] border-white/10 text-white text-xs h-11 pl-10 rounded-full focus:border-indigo-500 placeholder:text-slate-500 transition-all font-mono"
              />
            </div>
          )}

          <div className="flex items-center gap-3 sm:gap-4 shrink-0 w-full sm:w-1/3 justify-end">
             <a href={`tel:${SUPPORT_PHONE}`} className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full hover:bg-indigo-500/20 transition-colors cursor-pointer">
                <Phone size={14} className="text-indigo-400" />
                <span className="text-xs text-indigo-300 font-semibold font-mono">Direct Support</span>
             </a>
             <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full cursor-default">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-emerald-400 font-semibold font-mono">System Live</span>
             </div>
             <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold font-display text-base shadow-md cursor-default">
               {userData?.username?.charAt(0) || "C"}
             </div>
             <button onClick={handleLogout} className="md:hidden h-10 w-10 flex items-center justify-center rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 transition-colors" title="Log Out">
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
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-xl glass-card border border-white/10 rounded-3xl flex flex-col shadow-2xl overflow-hidden max-h-[90dvh] relative text-slate-100">
            <div className="p-6 border-b border-white/[0.08] flex justify-between items-center shrink-0 bg-white/[0.02]">
              <div className="text-xs font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
                 {showQR ? <QrCode className="text-indigo-400" size={18} /> : <ShieldCheck className="text-indigo-400" size={18} />}
                 <span>{showQR ? "Payment Gateway" : "Secure Checkout"}</span>
              </div>
              <button onClick={() => setCheckoutItem(null)} className="text-slate-400 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] p-2 rounded-full transition-colors"><X size={16}/></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
               {!showQR ? (
                 <div className="space-y-6">
                   <div className="space-y-3">
                     <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                       <span>Selected Asset</span>
                     </div>
                     <div className="bg-[#050609] border border-white/10 p-5 rounded-2xl flex items-center gap-5">
                       <div className={cn("relative rounded-xl overflow-hidden shrink-0 border border-white/10 bg-slate-900", checkoutItem.type === 'component' ? "w-24 h-16" : "w-18 h-18")}>
                         {(checkoutItem.type === 'template' || checkoutItem.type === 'marketing') ? (
                           <IframePreview id={checkoutItem.id} scale={4} className="opacity-90" />
                         ) : (
                           <img src={getImageSrc(checkoutItem.type, checkoutItem.id, checkoutCalc.data)} onError={handleImageError} alt={checkoutCalc.data.label || checkoutCalc.data.name} className="absolute inset-0 w-full h-full object-cover" />
                         )}
                       </div>
                       <div className="flex-1 overflow-hidden">
                         <div className="font-bold text-lg text-white font-display truncate">{checkoutCalc.data.label || checkoutCalc.data.name}</div>
                         <div className="text-xs font-mono font-semibold text-indigo-400 mt-0.5 capitalize">{checkoutItem.type}</div>
                       </div>
                       <div className="text-right">
                         <div className="font-extrabold text-2xl text-emerald-400 font-display">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                       </div>
                     </div>
                   </div>

                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center py-6 text-center">
                   <div className="flex gap-2.5 mb-6">
                     <span className="text-xs font-semibold text-slate-300 border border-white/10 bg-white/[0.04] px-4 py-1.5 rounded-full">GPay</span>
                     <span className="text-xs font-semibold text-slate-300 border border-white/10 bg-white/[0.04] px-4 py-1.5 rounded-full">PhonePe</span>
                     <span className="text-xs font-semibold text-slate-300 border border-white/10 bg-white/[0.04] px-4 py-1.5 rounded-full">Paytm</span>
                   </div>
                   
                   <div className="bg-white p-4 mx-auto w-fit mb-6 rounded-3xl border border-white/20 shadow-2xl">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+checkoutCalc.totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="UPI QR" className="w-52 h-52 sm:w-60 sm:h-60" />
                   </div>
                   
                   <div className="text-xs font-bold text-indigo-400 mb-2 flex items-center gap-1.5 font-mono"><LockIcon size={14}/> 256-Bit Encrypted Transfer</div>
                   <div className="text-4xl font-extrabold text-white font-display mb-3">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                   <p className="text-xs text-slate-400 text-center max-w-xs leading-relaxed">Scan with any UPI app to complete instant payment or test confirmation below.</p>
                 </div>
               )}
            </div>

            <div className="p-6 bg-white/[0.02] border-t border-white/[0.08] shrink-0">
               {!showQR ? (
                 <>
                   <div className="flex justify-between items-end mb-6">
                     <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Total Amount</div>
                     <div className="text-3xl font-extrabold text-emerald-400 font-display">₹{checkoutCalc.totalINR.toLocaleString()}</div>
                   </div>
                   <Button onClick={handleGenerateInvoice} disabled={!isCheckoutValid()} className="w-full h-12 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xl shadow-indigo-500/25 cursor-pointer">
                     Generate Payment Gateway
                   </Button>
                 </>
               ) : (
                 <div className="space-y-3">
                   <Button onClick={handleConfirmPayment} className="w-full h-12 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/25 cursor-pointer">
                     <CheckCircle2 size={18} /> I Have Completed Payment (Verify Now)
                   </Button>
                   <div className="text-center pt-1">
                     <a href={`tel:${SUPPORT_PHONE}`} className="text-xs text-indigo-400 hover:underline font-semibold inline-flex items-center gap-1">
                       <Phone size={12} /> Call Developer Support
                     </a>
                   </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      )}

      {/* ─── CODE VIEWER MODAL ─── */}
      {viewingComponentCode && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-2xl glass-card border border-white/10 rounded-3xl flex flex-col shadow-2xl overflow-hidden max-h-[85vh]">
            <div className="p-6 border-b border-white/[0.08] flex justify-between items-center bg-white/[0.02]">
              <div className="flex items-center gap-2 text-white font-display font-bold text-sm">
                <Code2 size={18} className="text-indigo-400" />
                <span>{viewingComponentCode} Source Code</span>
              </div>
              <button onClick={() => setViewingComponentCode(null)} className="text-slate-400 hover:text-white p-1.5 rounded-full bg-white/[0.05]">
                <X size={16} />
              </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto bg-[#050609] custom-scrollbar">
              <pre className="font-mono text-xs text-indigo-300 leading-relaxed whitespace-pre-wrap">
{`// ⚡ ${viewingComponentCode} — Ready for Next.js / Tailwind v4
import React from 'react';
import { motion } from 'framer-motion';

export function ${viewingComponentCode.replace(/\s+/g, '')}() {
  return (
    <div className="relative p-8 rounded-3xl glass-card border border-white/10 overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600/10 blur-[60px] pointer-events-none" />
      <h3 className="text-2xl font-bold font-display text-white mb-2">
        ${viewingComponentCode}
      </h3>
      <p className="text-xs text-slate-400 leading-relaxed">
        High-performance modular component engineered by Loyalties Network.
      </p>
    </div>
  );
}`}
              </pre>
            </div>

            <div className="p-4 border-t border-white/[0.08] bg-white/[0.02] flex justify-between items-center">
              <span className="text-xs text-slate-400 font-mono">React 19 / TSX Compatible</span>
              <Button onClick={() => handleCopyCode(`// ${viewingComponentCode}\nimport React from 'react';`)} className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs font-bold px-6 h-10 rounded-xl">
                {copiedCode ? <><Check size={14} className="mr-1.5" /> Copied!</> : <><Copy size={14} className="mr-1.5" /> Copy Code</>}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ─── BOTTOM STATUS BAR ─── */}
      <footer className="fixed bottom-0 left-0 right-0 h-[70px] glass-panel border-t border-white/[0.08] px-6 flex items-center justify-between z-40 shadow-2xl">
        <div className="flex items-center gap-4">
           <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-xl text-indigo-400 shrink-0 w-11 h-11 flex items-center justify-center shadow-inner">
             <LayoutGrid size={20} />
           </div>
           <div className="hidden sm:block">
             <p className="text-sm font-bold text-white font-display">Loyalties Studio</p>
             <p className="text-xs text-slate-400 font-mono">Status: <span className={isLive ? "text-emerald-400 font-bold" : "text-indigo-400 font-bold"}>{isLive ? "Live Production" : "Workspace Ready"}</span></p>
           </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          {isLive && userData?.deployment?.vercelUrl && (
            <a href={userData.deployment.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/30 transition-colors" title="Open Site">
              Open Website <ExternalLink size={14} />
            </a>
          )}
        </div>
      </footer>
    </main>
  );
}