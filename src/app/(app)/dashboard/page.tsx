"use client";

import React, { useState, useEffect } from "react";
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
  Code2,
  TrendingUp,
  ZapIcon,
  Phone // Imported Phone Icon for Call Intents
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

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties_Network" };
const SUPPORT_PHONE = "+919638812047";

// ============================================================================
// 0. HELPER: LIVE IFRAME PREVIEW
// ============================================================================
const IframePreview = ({ id, scale = 4, className }: { id: string, scale?: number, className?: string }) => (
  <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
    <div 
      className="origin-top-left pointer-events-none" 
      style={{ width: `${scale * 100}%`, height: `${scale * 100}%`, transform: `scale(${1 / scale})` }}
    >
      <iframe 
        src={`/niche/${id}/demo`} 
        className="w-full h-full border-none pointer-events-none bg-black" 
        scrolling="no" 
        tabIndex={-1} 
      />
    </div>
  </div>
);

// ============================================================================
// 1. PLAYBOOKS METADATA (For Dashboard Grid)
// ============================================================================
const PLAYBOOKS_DATA: Record<string, any> = {
  "instagram-algorithm-hacker": {
    label: "IG Viral Blueprint", category: "Social Growth", imageSrc: "/images/playbooks/thumb (6).jpg",
    icon: TrendingUp, textColor: "text-purple-500", borderColor: "border-purple-500/50", glowColor: "bg-purple-600",
    description: "Trick the Reels algorithm to push your content to the Explore page and gain followers fast using psychological hooks.",
    features: ["The 3-Second Rule", "Micro-Trend Audio", "Loop Hack Strategy", "Shadowban Evasion"], priceINR: 49, upsellItem: "Secret Hashtag Formula"
  },
  "micro-influencer-blueprint": {
    label: "Local Influencer", category: "Networking", imageSrc: "/images/playbooks/thumb (21).jpg",
    icon: Camera, textColor: "text-rose-500", borderColor: "border-rose-500/50", glowColor: "bg-rose-600",
    description: "Use a small, highly targeted local following to get free food, clothes, and VIP entry at cafes and clubs in your city.",
    features: ["Profile Authority Setup", "Local Networking Hacks", "The 'Free Meal' Pitch", "Portfolio Building"], priceINR: 49, upsellItem: "Brand Pitch Scripts"
  },
  "youtube-shorts-domination": {
    label: "Faceless YouTube", category: "Video Creation", imageSrc: "/images/playbooks/thumb (3).jpg",
    icon: Video, textColor: "text-red-500", borderColor: "border-red-500/50", glowColor: "bg-red-600",
    description: "The exact upload timing and title structures to guarantee massive views on every Short and unlock Partner Program revenue.",
    features: ["Click-Through Optimization", "Retention Graph Analysis", "Title Clickbaiting", "Algorithm Pushing"], priceINR: 29, upsellItem: "Thumbnail Clickbait Guide"
  },
  "meme-marketing-agency": {
    label: "Meme Page Empire", category: "Social Growth", imageSrc: "/images/playbooks/thumb (4).jpg",
    icon: Share2, textColor: "text-yellow-400", borderColor: "border-yellow-400/50", glowColor: "bg-yellow-500",
    description: "Create viral memes for local brands and charge them for the organic traffic and cult-like community you drive.",
    features: ["Trend Hijacking", "Niche Identification", "Shoutout Monetization", "Content Scraping"], priceINR: 49, upsellItem: "Monetization Cheatsheet"
  },
  "local-cafe-loyalties": {
    label: "Cafe SaaS Setup", category: "Local Business", imageSrc: "/images/playbooks/thumb (5).jpg",
    icon: CreditCard, textColor: "text-emerald-500", borderColor: "border-emerald-500/50", glowColor: "bg-emerald-600",
    description: "Build simple WhatsApp loyalty programs for local cafes to keep customers coming back, and charge a monthly retainer.",
    features: ["Retention Psychology", "Owner Pitching", "Basic Web App Routing", "QR Code Deployment"], priceINR: 49, upsellItem: "Plug-and-Play System"
  },
  "google-maps-dominator": {
    label: "Google Maps SEO", category: "Local Search", imageSrc: "/images/playbooks/thumb (16).jpg",
    icon: TargetIcon, textColor: "text-cyan-400", borderColor: "border-cyan-400/50", glowColor: "bg-cyan-500",
    description: "Rank local dhabas and salons #1 on Google Maps search results to drive foot traffic and charge them a monthly fee.",
    features: ["Keyword Injection", "Citation Building", "Review Automation Hacks", "Local Verification"], priceINR: 49, upsellItem: "Local SEO Checklist"
  },
  "swiggy-zomato-optimizer": {
    label: "Zomato Optimizer", category: "E-Commerce", imageSrc: "/images/playbooks/thumb (23).jpg",
    icon: Smartphone, textColor: "text-orange-500", borderColor: "border-orange-500/50", glowColor: "bg-orange-600",
    description: "Rewrite menu descriptions and upload aesthetic photos to instantly double a restaurant's online Swiggy/Zomato orders.",
    features: ["Conversion Rate Copy", "Menu Psychology", "Smartphone Photography", "Pricing Strategy"], priceINR: 29, upsellItem: "High-Converting Words List"
  },
  "whatsapp-broadcast-marketing": {
    label: "WhatsApp Marketing", category: "Direct Sales", imageSrc: "/images/playbooks/thumb (7).jpg",
    icon: MessageSquare, textColor: "text-green-500", borderColor: "border-green-500/50", glowColor: "bg-green-600",
    description: "Help clothing shops sell out their stock in minutes using highly targeted, psychological WhatsApp broadcast lists.",
    features: ["List Building Hacks", "Anti-Spam Formatting", "FOMO Triggers", "Direct Sales Copy"], priceINR: 29, upsellItem: "Sales Message Templates"
  },
  "qr-code-promo-hustle": {
    label: "QR Print Agency", category: "Offline Arbitrage", imageSrc: "/images/playbooks/thumb (2).jpg",
    icon: Zap, textColor: "text-fuchsia-500", borderColor: "border-fuchsia-500/50", glowColor: "bg-fuchsia-600",
    description: "Generate and print custom QR code menus and discount flyers for technologically illiterate shop owners.",
    features: ["Dynamic QR Generation", "Canva Poster Design", "Print Arbitrage", "Sales Pitching"], priceINR: 29, upsellItem: "Canva Flyer Templates"
  },
  "stealth-affiliate-marketing": {
    label: "Stealth Affiliate", category: "Passive Income", imageSrc: "/images/playbooks/thumb (10).jpg",
    icon: Layers, textColor: "text-indigo-400", borderColor: "border-indigo-400/50", glowColor: "bg-indigo-500",
    description: "Drop Amazon and Flipkart links in viral YouTube and Instagram comments to make passive income without creating content.",
    features: ["High-Ticket Product Hunting", "Comment Formatting", "Link Cloaking", "Trend Spotting"], priceINR: 49, upsellItem: "High-Commission Products"
  },
  "telegram-deals-empire": {
    label: "Telegram Deals", category: "Community E-com", imageSrc: "/images/playbooks/thumb (12).jpg",
    icon: Megaphone, textColor: "text-sky-400", borderColor: "border-sky-400/50", glowColor: "bg-sky-500",
    description: "Scrape pricing errors and massive flash sales, post them in a private Telegram channel, and take a massive affiliate cut.",
    features: ["Channel Architecture", "Deal Scraping Tactics", "Urgency Marketing", "Member Acquisition"], priceINR: 49, upsellItem: "Automated Scraper Guide"
  },
  "theme-page-flipper": {
    label: "Theme Page Flipper", category: "Account Trading", imageSrc: "/images/playbooks/thumb (11).jpg",
    icon: Rss, textColor: "text-lime-400", borderColor: "border-lime-400/50", glowColor: "bg-lime-500",
    description: "Use aggressive follow/unfollow and shoutout marketing to grow niche pages rapidly and sell the accounts for a premium.",
    features: ["Niche Selection", "Growth Hacking", "Safe Automation", "Account Valuation"], priceINR: 29, upsellItem: "Shadowban Evasion Guide"
  },
  "app-review-hacker": {
    label: "App Review Hustle", category: "Gig Arbitrage", imageSrc: "/images/playbooks/thumb (9).jpg",
    icon: Award, textColor: "text-zinc-400", borderColor: "border-zinc-400/50", glowColor: "bg-zinc-500",
    description: "Organize groups to provide legitimate early reviews and beta feedback for desperate new startup apps.",
    features: ["Startup Outreach", "Feedback Formatting", "Team Organization", "Review Guidelines"], priceINR: 29, upsellItem: "Outreach Email Templates"
  },
  "influencer-dm-closer": {
    label: "DM Closer", category: "High-Ticket Sales", imageSrc: "/images/playbooks/thumb (14).jpg",
    icon: Users, textColor: "text-teal-400", borderColor: "border-teal-400/50", glowColor: "bg-teal-500",
    description: "Manage DMs for mid-tier creators, negotiate their brand deals, and keep 15% of the cash for closing the deal.",
    features: ["Inbound Triage", "Brand Negotiation Strategies", "Contract Basics", "Pricing Psychology"], priceINR: 49, upsellItem: "Negotiation Scripts"
  },
  "viral-linkedin-storytelling": {
    label: "LinkedIn Ghostwriter", category: "B2B Copywriting", imageSrc: "/images/playbooks/thumb (30).jpg",
    icon: Briefcase, textColor: "text-blue-500", borderColor: "border-blue-500/50", glowColor: "bg-blue-600",
    description: "Write fake-deep corporate stories that go viral and get HR recruiters begging to hire you for remote internships.",
    features: ["The 'Broetry' Format", "Inbound Lead Gen", "Executive Ghostwriting Basics", "Engagement Pods"], priceINR: 29, upsellItem: "50 Viral Hook Templates"
  },
  "ghostwriter-for-founders": {
    label: "Founder Ghostwriter", category: "Twitter Copywriting", imageSrc: "/images/playbooks/thumb (15).jpg",
    icon: PenTool, textColor: "text-indigo-500", borderColor: "border-indigo-500/50", glowColor: "bg-indigo-600",
    description: "Write viral tweets and LinkedIn posts for busy local politicians or startup founders who don't have time to post.",
    features: ["Tone Imitation", "Thread Formatting", "Content Scheduling", "Client Reporting"], priceINR: 49, upsellItem: "30-Day Content Calendar"
  },
  "resume-portfolio-glowup": {
    label: "Resume Hacker", category: "Career Services", imageSrc: "/images/playbooks/thumb (8).jpg",
    icon: FileText, textColor: "text-blue-400", borderColor: "border-blue-400/50", glowColor: "bg-blue-500",
    description: "Design highly aesthetic, marketing-focused resumes that guarantee you pass the HR screen and land remote interviews.",
    features: ["ATS Algorithm Beating", "Action-Verb Phrasing", "Visual Hierarchy", "Portfolio Hosting"], priceINR: 29, upsellItem: "ATS Premium Templates"
  },
  "cold-dm-lead-gen": {
    label: "Cold DM Mastery", category: "Outbound Sales", imageSrc: "/images/playbooks/thumb (13).jpg",
    icon: Crosshair, textColor: "text-red-500", borderColor: "border-red-500/50", glowColor: "bg-red-600",
    description: "Use Instagram and Twitter DMs to find foreign clients who need cheap graphic design or editing, earning in dollars.",
    features: ["Value-First Pitching", "Lead Scraping", "Follow-Up Cadences", "Closing the Call"], priceINR: 49, upsellItem: "Cold DM Swipe File"
  },
  "event-promo-agent": {
    label: "Event Promoter", category: "Offline Hustle", imageSrc: "/images/playbooks/thumb (20).jpg",
    icon: Megaphone, textColor: "text-pink-500", borderColor: "border-pink-500/50", glowColor: "bg-pink-600",
    description: "Get paid by local clubs and fest organizers to market their events and guarantee massive foot traffic via your network.",
    features: ["FOMO Marketing", "Network Leveraging", "Commission Negotiation", "Ticket Hacking"], priceINR: 29, upsellItem: "FOMO Marketing Guide"
  },
  "discord-launch-marketer": {
    label: "Discord Architect", category: "Web3 & Gaming", imageSrc: "/images/playbooks/thumb (19).jpg",
    icon: MessageSquare, textColor: "text-purple-400", borderColor: "border-purple-400/50", glowColor: "bg-purple-500",
    description: "Market and hype up new Discord servers for gaming clans or crypto projects before they launch to the public.",
    features: ["Hype Generation", "Invite Contests", "Bot Configuration", "Server Structuring"], priceINR: 29, upsellItem: "Server Hype Blueprint"
  }
};

const DEVELOPERS = [
  { id: "loyalties", name: "Loyalties Core", role: "Elite Infrastructure", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400", isVerified: true },
  { id: "void", name: "Void Labs", role: "AI & Automation", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400", isVerified: true },
  { id: "neon", name: "NeonStack", role: "E-Commerce", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400", isVerified: true },
  { id: "creator_os", name: "CreatorOS", role: "Media & Social", image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=400", isVerified: true }
];

const AMBER_PROFILE = {
  name: "Amber",
  role: "Lead Developer & System Architect",
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
  status: "Online"
};

type ViewState = 'HOME' | 'COMPONENTS' | 'PLAYBOOKS' | 'PROJECTS' | 'SETTINGS' | 'ADVISOR' | 'PLAYBOOK_READER';

export default function DashboardSPA() {
  // ==========================================
  // STATE & HOOKS
  // ==========================================
  const { userData, loading, isAdmin, updateDeployment, commitFeedback } = useAuth();
  const { play } = useSfx();
  const router = useRouter();
  
  const [activeView, setActiveView] = useState<ViewState>('HOME');
  const [booting, setBooting] = useState(true);
  const [liveViewers, setLiveViewers] = useState(12402);
  
  const [selectedItem, setSelectedItem] = useState<{id: string, type: 'template' | 'marketing' | 'component' | 'playbook'}>({ id: "tech", type: "template" });
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [activeAddons, setActiveAddons] = useState<Set<string>>(new Set());
  const [activeMicroAddons, setActiveMicroAddons] = useState<Set<string>>(new Set()); 
  
  const [checkoutItem, setCheckoutItem] = useState<{ id: string, type: 'marketing' | 'template' | 'component' | 'playbook' } | null>(null);
  const [showQR, setShowQR] = useState(false);
  const [bundledTemplateId, setBundledTemplateId] = useState<string | null>(null); 

  const [supportMessage, setSupportMessage] = useState("");
  const [isSubmittingSupport, setIsSubmittingSupport] = useState(false);
  
  const [activePlaybookReaderId, setActivePlaybookReaderId] = useState<string | null>(null);

  // --- OWNED ITEMS LOGIC ---
  const isLive = userData?.websiteStatus === "live" && !!userData?.deployment?.vercelUrl;
  const paymentStatus = userData?.deployment?.paymentStatus || "idle";
  
  const rawOwnedTemplates = Array.isArray((userData?.deployment as any)?.ownedTemplates) ? (userData?.deployment as any).ownedTemplates : [];
  const rawOwnedMarketing = Array.isArray((userData?.deployment as any)?.ownedMarketing) ? (userData?.deployment as any).ownedMarketing : [];
  const rawOwnedComponents = Array.isArray((userData?.deployment as any)?.ownedComponents) ? (userData?.deployment as any).ownedComponents : [];
  const rawOwnedPlaybooks = Array.isArray((userData?.deployment as any)?.ownedPlaybooks) ? (userData?.deployment as any).ownedPlaybooks : [];
  
  const allOwnedTemplates = [...new Set([...rawOwnedTemplates])];
  const allOwnedMarketing = [...new Set([...rawOwnedMarketing])];
  const allOwnedComponents = [...new Set([...rawOwnedComponents])];
  const allOwnedPlaybooks = [...new Set([...rawOwnedPlaybooks])];
  
  const hasBaseWebsite = allOwnedTemplates.length > 0 || allOwnedMarketing.length > 0;
  const hasActivePlan = hasBaseWebsite || allOwnedPlaybooks.length > 0 || allOwnedComponents.length > 0;

  const activeContextId = allOwnedTemplates[0] || allOwnedMarketing[0] || allOwnedPlaybooks[0] || allOwnedComponents[0] || null;
  const activeContextType: 'template' | 'marketing' | 'playbook' | 'component' | null = 
    allOwnedTemplates[0] ? 'template' : (allOwnedMarketing[0] ? 'marketing' : (allOwnedPlaybooks[0] ? 'playbook' : (allOwnedComponents[0] ? 'component' : null)));

  const activeContextData = 
    activeContextType === 'marketing' && activeContextId ? MARKETING_PACKAGES[activeContextId] : 
    activeContextType === 'template' && activeContextId ? NICHE_DATA[activeContextId] : 
    activeContextType === 'playbook' && activeContextId ? PLAYBOOKS_DATA[activeContextId] : 
    activeContextType === 'component' && activeContextId ? UI_COMPONENTS.find(c => c.id === activeContextId) : null;

  const primaryOwnedId = allOwnedMarketing[0] || allOwnedTemplates[0];
  const primaryOwnedType = allOwnedMarketing[0] ? 'marketing' : 'template';
  const primaryOwnedData = primaryOwnedType === 'marketing' && primaryOwnedId ? MARKETING_PACKAGES[primaryOwnedId] : primaryOwnedType === 'template' && primaryOwnedId ? NICHE_DATA[primaryOwnedId] : null;

  // ─── GAMIFICATION COMPUTED VALUES ───
  const totalOwnedAssets = allOwnedTemplates.length + allOwnedMarketing.length + allOwnedPlaybooks.length + allOwnedComponents.length;
  const loyaltyLevel = Math.max(1, Math.floor(totalOwnedAssets / 2) + 1);
  const maxXPForLevel = loyaltyLevel * 120;
  const currentXP = (totalOwnedAssets * 35) % maxXPForLevel;
  const xpProgress = Math.min(100, Math.round((currentXP / maxXPForLevel) * 100));
  const streakDays = Math.min(7, totalOwnedAssets + 3);
  const loyaltyPoints = totalOwnedAssets * 420 + 1337;

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800);
    const viewerInterval = setInterval(() => setLiveViewers(prev => prev + Math.floor(Math.random() * 50) - 20), 3000);
    return () => { clearTimeout(timer); clearInterval(viewerInterval); };
  }, []);

  // ==========================================
  // EVENT HANDLERS
  // ==========================================
  const switchView = (view: ViewState) => {
    play("click"); setActiveView(view); setIsInspectorOpen(false); 
  };

  const openInspector = (id: string, type: 'template' | 'marketing' | 'component' | 'playbook', e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); setSelectedItem({ id, type }); setActiveAddons(new Set()); setActiveMicroAddons(new Set()); setBundledTemplateId(null);
    if (activeView !== 'HOME' && activeView !== 'COMPONENTS' && activeView !== 'PLAYBOOKS') {
      switchView(type === 'component' ? 'COMPONENTS' : type === 'playbook' ? 'PLAYBOOKS' : 'HOME'); 
    }
    setIsInspectorOpen(true);
  };

  const handleOpenPlaybookReader = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActivePlaybookReaderId(id);
    switchView('PLAYBOOK_READER');
  };

  const toggleAddon = (addonId: string) => setActiveAddons(prev => { const next = new Set(prev); next.has(addonId) ? next.delete(addonId) : next.add(addonId); return next; });
  const toggleMicroAddon = (compId: string) => setActiveMicroAddons(prev => { const next = new Set(prev); next.has(compId) ? next.delete(compId) : next.add(compId); return next; });

  const handleOpenCheckout = () => {
    if (hasBaseWebsite && selectedItem.type !== 'component' && selectedItem.type !== 'playbook') {
        const proceed = window.confirm("You have an active plan. New purchase will replace current node. Proceed?");
        if (!proceed) return;
    }
    play("click"); setCheckoutItem(selectedItem); setShowQR(false); setIsInspectorOpen(false);
  };

  const handleGenerateInvoice = () => { play("success"); setShowQR(true); };

  const handleConfirmPayment = async () => {
    play("success"); setShowQR(false);
    const deploymentUpdate: any = { paymentStatus: "pending_verification", startTime: Date.now() };
    
    if (checkoutItem!.type === 'marketing') { 
      deploymentUpdate.ownedMarketing = [...allOwnedMarketing, checkoutItem!.id]; 
    } else if (checkoutItem!.type === 'template') { 
      deploymentUpdate.ownedTemplates = [...allOwnedTemplates, checkoutItem!.id]; 
      deploymentUpdate.selectedAddons = Array.from(activeAddons);
      deploymentUpdate.ownedComponents = Array.from(activeMicroAddons);
    } else if (checkoutItem!.type === 'component') {
      deploymentUpdate.ownedComponents = [...allOwnedComponents, checkoutItem!.id];
      if (!hasBaseWebsite && bundledTemplateId) deploymentUpdate.ownedTemplates = [...allOwnedTemplates, bundledTemplateId];
    } else if (checkoutItem!.type === 'playbook') {
      deploymentUpdate.ownedPlaybooks = [...allOwnedPlaybooks, checkoutItem!.id];
      if (!hasBaseWebsite && bundledTemplateId) deploymentUpdate.ownedTemplates = [...allOwnedTemplates, bundledTemplateId];
    }
    
    await updateDeployment(deploymentUpdate);
    setCheckoutItem(null);
    toast.success("PAYMENT RECEIVED", { description: "Asset compiled to your Projects." });
  };

  const handleSendSupportMessage = async () => {
    if (!supportMessage.trim()) return;
    setIsSubmittingSupport(true); play("click");
    try { await commitFeedback(supportMessage); setSupportMessage(""); play("success"); toast.success("MESSAGE SENT"); } 
    catch (e) { toast.error("FAILED TO SEND"); } finally { setIsSubmittingSupport(false); }
  };

  const handleLogout = async () => {
    play("click");
    await signOut(auth);
    router.push("/");
  };

  // ==========================================
  // CHECKOUT MATH 
  // ==========================================
  let checkoutData: any = null;
  let totalINR: number = 0;
  
  if (checkoutItem) {
    if (checkoutItem.type === 'marketing') {
      checkoutData = MARKETING_PACKAGES[checkoutItem.id];
      totalINR = checkoutData.price; 
    } else if (checkoutItem.type === 'template') {
      checkoutData = NICHE_DATA[checkoutItem.id];
      const baseINR = 499; 
      const addonsINR = Array.from(activeAddons).reduce((sum, addonId) => { const addon = checkoutData.addons?.find((a: any) => a.id === addonId); return sum + (addon ? addon.price : 0); }, 0);
      const microAddonsINR = Array.from(activeMicroAddons).reduce((sum, compId) => { const comp = UI_COMPONENTS.find(c => c.id === compId); return sum + (comp ? comp.price : 0); }, 0);
      totalINR = baseINR + addonsINR + microAddonsINR;
    } else if (checkoutItem.type === 'playbook') {
      checkoutData = PLAYBOOKS_DATA[checkoutItem.id];
      totalINR = checkoutData.priceINR;
      if (!hasBaseWebsite) totalINR += 499;
    } else {
      checkoutData = UI_COMPONENTS.find(c => c.id === checkoutItem.id);
      totalINR = checkoutData?.price || 0;
      if (!hasBaseWebsite) totalINR += 499;
    }
  }

  const isCheckoutValid = () => {
     if (!hasBaseWebsite && (checkoutItem?.type === 'component' || checkoutItem?.type === 'playbook') && !bundledTemplateId) {
         return false;
     }
     return true;
  };

  // ==========================================
  // RENDERER: HOME / VAULT
  // ==========================================
  const renderHome = () => (
    <div className="animate-in fade-in duration-500 space-y-12">
      {/* HERO HUD */}
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between bg-gradient-to-r from-[#1a1428] to-[#121212] border border-cyan-500/30 rounded-3xl p-8 shadow-[0_0_40px_-10px] shadow-cyan-600/20">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-400 flex items-center justify-center text-3xl font-black text-white shadow-[0_0_25px_-5px] shadow-cyan-400">
              {loyaltyLevel}
            </div>
            <div className="absolute -top-1 -right-1 bg-emerald-400 text-[10px] font-bold px-2 py-px rounded-full flex items-center gap-px text-black">
              <Crown size={12} /> LV
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase italic">APNA EMPIRE</h1>
              <div className="flex items-center gap-1 text-amber-400">
                <Flame size={22} />
                <span className="font-mono text-xl font-bold">{streakDays}</span>
              </div>
            </div>
            <p className="text-zinc-400 font-medium flex items-center gap-2">
              <span className="font-mono text-emerald-400">LOYALTY POINTS</span>
              <span className="text-2xl font-black text-white">{loyaltyPoints.toLocaleString()}</span>
              <Sparkles size={18} className="text-yellow-400" />
            </p>
          </div>
        </div>

        {/* XP BAR */}
        <div className="flex-1 max-w-md w-full">
          <div className="flex justify-between text-xs font-mono mb-2 text-zinc-400 font-bold tracking-widest">
            <span>LVL {loyaltyLevel}</span>
            <span>{currentXP} / {maxXPForLevel} XP</span>
          </div>
          <div className="h-3 bg-black/60 rounded-3xl overflow-hidden border border-white/10 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 transition-all duration-700"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
          <div className="text-[10px] font-mono text-center mt-2 text-purple-400 font-bold tracking-widest">NEXT UNLOCK: {maxXPForLevel - currentXP} XP</div>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <div className="text-center">
            <div className="text-cyan-400 font-black text-3xl">{totalOwnedAssets}</div>
            <div className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 font-bold mt-1">Assets Owned</div>
          </div>
          <div className="h-9 w-px bg-white/10" />
          <div className="flex flex-col gap-2">
            <div className="px-4 py-1.5 bg-black/40 border border-emerald-400/30 rounded-2xl flex items-center gap-2 text-emerald-400 text-[10px] font-black tracking-widest uppercase">
              <Trophy size={14} /> {allOwnedPlaybooks.length} Playbooks
            </div>
            <div className="px-4 py-1.5 bg-black/40 border border-cyan-400/30 rounded-2xl flex items-center gap-2 text-cyan-400 text-[10px] font-black tracking-widest uppercase">
              <Star size={14} /> {allOwnedComponents.length} Power-Ups
            </div>
          </div>
        </div>
      </div>

      {hasBaseWebsite && primaryOwnedData && (
        <section className="relative rounded-3xl overflow-hidden border border-cyan-400/30 bg-gradient-to-br from-[#181818] to-[#0f0f1a] shadow-2xl flex flex-col md:flex-row items-center gap-8 p-8 md:p-12 w-full">
           <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#22d3ee20_10%,transparent)]" />
           <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-3xl overflow-hidden border-2 border-white/10 bg-black shadow-[0_0_60px_-10px] shadow-cyan-500/40">
             {primaryOwnedType === 'template' ? (
               <IframePreview id={primaryOwnedId!} scale={4} className="opacity-80 hover:opacity-100 transition-opacity duration-500 scale-110" />
             ) : (
               <img src={primaryOwnedData.imageSrc} alt="" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500 scale-110" />
             )}
             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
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
                  <Link href={`/niche/${primaryOwnedId}`} className="flex-1 flex items-center justify-center h-14 bg-transparent border-2 border-white/30 hover:border-white text-white font-black tracking-widest uppercase rounded-3xl transition-all hover:shadow-[0_0_25px_-5px] hover:shadow-white">
                    <Settings size={20} className="mr-3" /> MANAGE NODE
                  </Link>
                )}
              </div>
           </div>
        </section>
      )}

      {/* DAILY QUESTS */}
      <div className="bg-[#121212] border border-white/5 rounded-[2rem] p-8 shadow-inner">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black tracking-tighter text-white flex items-center gap-3 uppercase italic"><TargetIcon size={28} className="text-pink-400" /> Daily Hustle Quests</h2>
          <div className="text-[10px] font-black font-mono bg-pink-400/10 text-pink-400 px-5 h-8 rounded-3xl flex items-center tracking-widest border border-pink-500/20">3/3 COMPLETED • +420 XP</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-black border border-emerald-400/20 rounded-2xl p-5 flex gap-4 items-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-400/10 flex items-center justify-center text-emerald-400"><CheckCircle2 size={24} /></div>
            <div className="flex-1">
              <p className="font-black text-white text-sm uppercase">Unlock 1 new playbook</p>
              <p className="text-[10px] font-mono text-zinc-500 font-bold mt-1 tracking-widest">+140 XP • Completed today</p>
            </div>
          </div>
          <div className="bg-black border border-amber-400/20 rounded-2xl p-5 flex gap-4 items-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/10 flex items-center justify-center text-amber-400"><ZapIcon size={24} /></div>
            <div className="flex-1">
              <p className="font-black text-white text-sm uppercase">Inspect 2 architectures</p>
              <p className="text-[10px] font-mono text-zinc-500 font-bold mt-1 tracking-widest">+120 XP • Completed today</p>
            </div>
          </div>
          <div className="bg-black border border-purple-400/20 rounded-2xl p-5 flex gap-4 items-center">
            <div className="w-12 h-12 rounded-2xl bg-purple-400/10 flex items-center justify-center text-purple-400"><Sword size={24} /></div>
            <div className="flex-1">
              <p className="font-black text-white text-sm uppercase">Share empire link</p>
              <p className="text-[10px] font-mono text-zinc-500 font-bold mt-1 tracking-widest">+160 XP • Completed today</p>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-end justify-between mb-8 border-b border-white/5 pb-4">
          <h2 className="text-3xl font-black tracking-tighter text-white flex items-center gap-3 uppercase italic"><LayoutGrid className="text-cyan-400" size={28} /> Full Architectures</h2>
          <span className="text-[10px] font-black text-zinc-500 px-5 h-8 rounded-3xl bg-white/5 flex items-center uppercase tracking-widest">RARE • EPIC • LEGENDARY</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Object.entries(NICHE_DATA).map(([id, niche]: [string, any], index: number) => {
            const isOwned = allOwnedTemplates.includes(id);
            const rarity = index % 3 === 0 ? "LEGENDARY" : index % 2 === 0 ? "EPIC" : "RARE";
            const rarityColor = rarity === "LEGENDARY" ? "text-amber-400" : rarity === "EPIC" ? "text-purple-400" : "text-cyan-400";
            
            return (
              <div 
                key={id} 
                onClick={(e) => openInspector(id, 'template', e)} 
                className="group relative bg-[#0A0B0E] p-4 rounded-[2rem] border border-white/5 hover:border-white/20 hover:bg-[#121212] transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer"
              >
                <div className="relative aspect-[4/3] mb-4 shadow-inner rounded-2xl overflow-hidden bg-black border border-white/10 group-hover:border-cyan-500/50 transition-colors">
                  
                  {/* LIVE IFRAME PREVIEW INSTEAD OF IMAGE */}
                  <IframePreview id={id} scale={4} className="opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 pointer-events-none" />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                  
                  <div className={cn("absolute top-3 right-3 text-[9px] font-black uppercase px-3 py-1 rounded-3xl bg-black/80 backdrop-blur-md border border-white/10 z-20 shadow-lg pointer-events-none", rarityColor)}>
                    {rarity}
                  </div>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-3xl opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300 z-30 shadow-2xl">
                    <Link href={`/niche/${id}/demo`} onClick={(e) => e.stopPropagation()} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 text-zinc-300 hover:text-white transition-colors"><Eye size={16} /></Link>
                    <div className="w-px h-5 bg-white/10 mx-1" />
                    <button onClick={(e) => { e.stopPropagation(); openInspector(id, 'template', e); }} className={cn("text-[10px] font-black px-4 h-9 rounded-full transition-all", isOwned ? "bg-emerald-400 text-black" : "bg-white text-black")}>
                      {isOwned ? 'OWNED' : '₹499'}
                    </button>
                  </div>
                </div>
                <h3 className="text-white font-black truncate text-sm mb-1 uppercase tracking-tight relative z-20 group-hover:text-cyan-400 transition-colors pointer-events-none">{niche.label}</h3>
                <p className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest truncate relative z-20 pointer-events-none">{niche.category.split('/')[0]}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="pt-8 border-t border-white/5">
        <div className="flex items-end justify-between mb-8 pb-4 border-b border-white/5">
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3"><TrendingUp className="text-emerald-400" size={28} /> Growth Packages</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(MARKETING_PACKAGES).map(([id, pkg]: [string, any]) => (
            <div key={id} onClick={(e) => openInspector(id, 'marketing', e)} className="bg-[#0A0B0E] p-6 rounded-3xl cursor-pointer group border border-white/5 hover:border-emerald-500/30 transition-all duration-300 flex flex-col md:flex-row gap-6 items-center md:items-start shadow-lg hover:shadow-[0_0_30px_-10px] hover:shadow-emerald-500">
              <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0 shadow-inner rounded-2xl overflow-hidden bg-black border border-white/10 group-hover:border-emerald-500/50 transition-colors">
                <IframePreview id={id} scale={5} className="opacity-80 group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                   <Link href={`/niche/${id}/demo`} onClick={(e) => e.stopPropagation()} className="mb-2 bg-black/80 text-white p-2 rounded-full hover:text-emerald-400 pointer-events-auto shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                     <Eye size={16} />
                   </Link>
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
                  <span className={cn("px-4 py-2 rounded-3xl text-[9px] font-black uppercase tracking-widest transition-colors", allOwnedMarketing.includes(id) ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50" : "bg-white text-black hover:bg-emerald-500")}>
                    {allOwnedMarketing.includes(id) ? 'DEPLOYED' : 'INSPECT'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-8 border-t border-white/5">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Legendary Partners</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {DEVELOPERS.map((dev) => (
            <div key={dev.id} className="bg-[#0A0B0E] p-6 rounded-[2rem] transition-all duration-300 group relative flex flex-col items-center text-center border border-white/5 hover:border-cyan-400/30 shadow-lg hover:-translate-y-2">
              <div className="relative w-28 h-28 mb-5 rounded-3xl overflow-hidden shadow-inner bg-black border border-white/10 ring-4 ring-transparent group-hover:ring-cyan-400/20 transition-all">
                  <img src={dev.image} alt={dev.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                  {dev.isVerified && <div className="absolute -top-1 -right-1 bg-emerald-400 text-black w-8 h-8 rounded-full flex items-center justify-center shadow-lg"><CheckCircle2 size={16} /></div>}
              </div>
              <h3 className="text-white font-black truncate w-full flex items-center justify-center gap-1.5 text-lg uppercase tracking-tight group-hover:text-cyan-400 transition-colors">
                {dev.name}
              </h3>
              <p className="text-[10px] font-black uppercase font-mono text-zinc-500 mt-1 tracking-widest">{dev.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  // ==========================================
  // RENDERER: PLAYBOOKS (Knowledge Vault)
  // ==========================================
  const renderPlaybooks = () => {
    const unlocked = Object.entries(PLAYBOOKS_DATA).filter(([id]) => allOwnedPlaybooks.includes(id));
    const available = Object.entries(PLAYBOOKS_DATA).filter(([id]) => !allOwnedPlaybooks.includes(id));

    const renderGrid = (items: [string, any][], isOwned: boolean) => (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map(([id, pb]) => (
          <div key={id} onClick={(e) => { e.stopPropagation(); isOwned ? handleOpenPlaybookReader(id, e) : openInspector(id, 'playbook', e); }} className={cn("p-8 rounded-[2.5rem] bg-gradient-to-br from-[#0A0B0E] to-[#121212] border transition-all duration-500 group relative overflow-hidden cursor-pointer shadow-xl", selectedItem.id === id && activeView === 'PLAYBOOKS' ? "border-purple-500/50 scale-[1.02]" : "border-white/5 hover:border-white/20 hover:-translate-y-2", pb.glowColor.replace("bg-", "hover:shadow-"))}>
             <div className={cn("absolute -top-10 -right-10 w-48 h-48 blur-[80px] rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none", pb.glowColor)} />
             
             <div className="flex justify-between items-start mb-8 relative z-10 pointer-events-none">
               <div className={cn("w-16 h-16 rounded-3xl bg-black border border-white/10 flex items-center justify-center shadow-inner", pb.textColor)}><pb.icon size={32} /></div>
               {isOwned && <div className="px-4 py-1.5 bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-[10px] font-black tracking-widest uppercase rounded-full">MASTERED</div>}
             </div>
             
             <h3 className="text-2xl font-black text-white mb-2 relative z-10 uppercase italic tracking-tight pointer-events-none">{pb.label}</h3>
             <p className="text-[10px] font-black font-mono text-zinc-500 uppercase tracking-widest mb-4 relative z-10 pointer-events-none">{pb.category}</p>
             <p className="text-sm text-zinc-400 line-clamp-3 mb-8 leading-relaxed font-medium relative z-10 pointer-events-none">{pb.description}</p>
             
             <div className="flex items-center justify-between border-t border-white/5 pt-6 relative z-10">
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
          </div>
        ))}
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
            <Star size={14} /> {unlocked.length} MASTERED • {Object.keys(PLAYBOOKS_DATA).length} TOTAL
          </div>
        </div>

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
      </div>
    );
  };

  // ==========================================
  // RENDERER: PLAYBOOK READER (Course View)
  // ==========================================
  const renderPlaybookReader = () => {
    if (!activePlaybookReaderId) return null;
    
    const meta = PLAYBOOKS_DATA[activePlaybookReaderId];
    const content = PLAYBOOK_DATA[activePlaybookReaderId];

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
              {meta && <meta.icon size={40} />}
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-black text-white uppercase italic">{meta?.label || "Tactical Blueprint"}</h1>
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
  // RENDERER: PROJECTS (Owned Items & Status)
  // ==========================================
  const renderProjects = () => (
    <div className="animate-in fade-in duration-500 space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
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
               <img src={AMBER_PROFILE.image} className="w-full h-full object-cover" alt="Amber" />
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
          
          {/* === LOCATION B: EMPTY STATE CALL INTENT === */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => switchView('HOME')} className="bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-lg">Vault Dekhein</Button>
            <a href={`tel:${SUPPORT_PHONE}`} className="flex items-center justify-center bg-[#121212] text-white hover:bg-white/10 font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-inner border border-white/10">
              <Phone size={16} className="mr-2" /> Talk to Advisor
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-16">
          {allOwnedTemplates.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4 flex items-center gap-3">
                Deployed Architectures <span className="text-[10px] text-emerald-400 font-black font-mono tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">LIVE</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allOwnedTemplates.map(id => {
                  const niche = NICHE_DATA[id]; if(!niche) return null;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-6 rounded-[2rem] border border-white/5 hover:border-emerald-500/30 flex flex-col shadow-lg transition-all group">
                      <div className="flex items-center gap-5 mb-6">
                        <div className="w-20 h-20 rounded-2xl bg-black overflow-hidden shrink-0 border border-white/10 relative">
                           {/* LIVE IFRAME PREVIEW FOR DEPLOYED ARCHITECTURE */}
                           <IframePreview id={id} scale={5} className="opacity-80 group-hover:opacity-100 transition-opacity" />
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

          {allOwnedMarketing.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4">Active Protocols</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allOwnedMarketing.map(id => {
                  const pkg = MARKETING_PACKAGES[id]; if(!pkg) return null;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-6 rounded-[2rem] border border-white/5 flex flex-col shadow-lg hover:border-emerald-500/30 transition-all group">
                      <div className="flex items-center gap-5 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center shrink-0 border border-white/10"><pkg.icon className="text-zinc-400 group-hover:text-emerald-400 transition-colors" size={28} /></div>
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

          {allOwnedPlaybooks.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4">Unlocked Playbooks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allOwnedPlaybooks.map(id => {
                  const pb = PLAYBOOKS_DATA[id]; if(!pb) return null;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-6 rounded-[2rem] border border-white/5 flex flex-col shadow-lg relative overflow-hidden hover:border-purple-500/30 transition-all group">
                      <div className={cn("absolute -top-10 -right-10 w-32 h-32 blur-[60px] rounded-full opacity-10", pb.glowColor)} />
                      <div className="flex items-center gap-5 mb-8 relative z-10">
                        <div className={cn("w-16 h-16 rounded-2xl bg-black flex items-center justify-center shrink-0 border border-white/10", pb.textColor)}><pb.icon size={28} /></div>
                        <div>
                          <h3 className="font-black text-white uppercase tracking-tight text-lg leading-tight">{pb.label}</h3>
                          <div className="text-[9px] font-black font-mono text-zinc-500 uppercase mt-2 tracking-widest">Knowledge Base</div>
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

          {allOwnedComponents.length > 0 && (
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-8 border-b border-white/5 pb-4">Injected UI Power-Ups</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {allOwnedComponents.map(id => {
                  const comp = UI_COMPONENTS.find(c => c.id === id); if(!comp) return null;
                  return (
                    <div key={id} className="bg-[#0A0B0E] p-5 rounded-[2rem] border border-white/5 flex flex-col shadow-lg hover:border-cyan-500/30 transition-all group">
                      <div className="aspect-video rounded-xl bg-black overflow-hidden mb-4 border border-white/10"><img src={comp.imageSrc} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" /></div>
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
  // RENDERER: PROFILE & ADVISOR
  // ==========================================
  const renderAdvisor = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500 w-full max-w-6xl mx-auto">
       <div className="bg-[#0A0B0E] border border-white/5 rounded-[2.5rem] p-2 overflow-hidden shadow-2xl h-fit">
           <PlayerStatusCard userData={userData} />
           
           {/* Amber Connection Info */}
           <div className="p-8 border-t border-white/5 flex items-center gap-6 bg-[#121212] rounded-b-[2rem]">
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-500/50 p-1 bg-black">
                   <img src={AMBER_PROFILE.image} className="w-full h-full object-cover rounded-full" alt="Amber" />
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
         <Button onClick={() => signOut(auth)} className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-black border border-red-500/20 font-black uppercase tracking-widest text-[10px] h-14 px-10 rounded-full transition-all">Disconnect Session</Button>
      </div>
    </div>
  );

  // ==========================================
  // APP INSPECTOR MODAL UI
  // ==========================================
  const renderAppInspectorModal = () => {
    if (!isInspectorOpen || !selectedItem) return null;
    
    let inspectorData: any;
    if(selectedItem.type === 'template') inspectorData = NICHE_DATA[selectedItem.id];
    else if(selectedItem.type === 'marketing') inspectorData = MARKETING_PACKAGES[selectedItem.id];
    else if(selectedItem.type === 'playbook') {
        const pb = Object.entries(PLAYBOOKS_DATA).find(([k]) => k === selectedItem.id)?.[1];
        if (pb) inspectorData = { ...PLAYBOOK_DATA[selectedItem.id], ...pb };
    }
    else inspectorData = UI_COMPONENTS.find(c => c.id === selectedItem.id);

    if(!inspectorData) return null;

    // Check if the currently inspected item is ALREADY OWNED
    const isOwned = 
      (selectedItem.type === 'template' && allOwnedTemplates.includes(selectedItem.id)) ||
      (selectedItem.type === 'marketing' && allOwnedMarketing.includes(selectedItem.id)) ||
      (selectedItem.type === 'playbook' && allOwnedPlaybooks.includes(selectedItem.id)) ||
      (selectedItem.type === 'component' && allOwnedComponents.includes(selectedItem.id));

    let inspectorTotal = 0;
    if (selectedItem.type === 'template') inspectorTotal = 499 + Array.from(activeAddons).reduce((sum, id) => sum + (inspectorData.addons?.find((a:any) => a.id === id)?.price || 0), 0);
    else if (selectedItem.type === 'playbook') inspectorTotal = inspectorData.priceINR;
    else inspectorTotal = inspectorData.price;

    if (!hasBaseWebsite && (selectedItem.type === 'component' || selectedItem.type === 'playbook') && !isOwned) {
      inspectorTotal += 499;
    }

    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
        <div className="w-full max-w-4xl bg-[#0A0B0E] border border-white/10 rounded-[2.5rem] flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.8)] max-h-[90vh] overflow-hidden animate-in zoom-in-95 relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="p-6 md:p-8 flex justify-between items-center border-b border-white/5 bg-[#121212]/50 relative z-10">
            <div className="font-black text-white text-[10px] uppercase tracking-widest font-mono flex items-center gap-3">
              <Blocks size={18} className="text-emerald-500" /> {selectedItem.type === 'component' ? 'Component_Inspector' : selectedItem.type === 'playbook' ? 'Playbook_Overview' : 'App_Inspector'}
            </div>
            <button onClick={() => setIsInspectorOpen(false)} className="text-zinc-500 hover:text-white bg-white/5 hover:bg-white/10 p-2.5 rounded-full transition-colors"><X size={18} /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar relative z-10">
            <div className="flex flex-col md:flex-row gap-12">
               <div className="w-full md:w-1/2 space-y-6">
                 <div className={cn("w-full rounded-3xl overflow-hidden bg-black border border-white/5 relative shadow-inner", selectedItem.type === 'component' ? "aspect-video" : "aspect-square")}>
                   {(selectedItem.type === 'template' || selectedItem.type === 'marketing') ? (
                     <IframePreview id={selectedItem.id} scale={3.5} className="opacity-80" />
                   ) : (
                     <img src={inspectorData.imageSrc} className="w-full h-full object-cover opacity-80" alt="" />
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
                       <h4 className="text-[10px] font-black text-white uppercase tracking-widest border-b border-white/5 pb-4 font-sans flex items-center gap-3"><Code2 size={18} className="text-emerald-500"/> Dependencies</h4>
                       <p className="pl-4 border-l-2 border-white/10">{`> React 18+ / Next.js`}</p><p className="pl-4 border-l-2 border-white/10">{`> Tailwind CSS`}</p><p className="pl-4 border-l-2 border-white/10">{`> Framer Motion`}</p>
                       <p className="text-emerald-400 mt-8 border-t border-white/5 pt-5">{`// 100% Modifiable Source Code included in payload.`}</p>
                    </div>
                  ) : (
                    <div className="bg-black border border-white/5 p-8 rounded-3xl space-y-5 shadow-inner">
                      <h4 className="text-[10px] font-black text-white uppercase tracking-widest border-b border-white/5 pb-4">
                        {selectedItem.type === 'playbook' ? 'Curriculum Includes' : 'Aapko Kya Milega:'}
                      </h4>
                      <ul className="space-y-4">
                        {inspectorData.features?.map((feat: string, i: number) => (
                          <li key={i} className="flex items-start gap-4 text-sm text-zinc-300 font-medium">
                             <CheckCircle2 size={20} className={cn("shrink-0 mt-0.5", selectedItem.type === 'playbook' ? inspectorData.textColor : "text-emerald-500")} /> {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {!isOwned && selectedItem.type === 'template' && inspectorData.addons && (
                    <div className="space-y-5 pt-4">
                      <h4 className="text-[10px] font-black text-white flex items-center justify-between uppercase tracking-widest border-b border-white/5 pb-4">
                        Extra Upgrades <span className="text-[9px] text-zinc-500 font-mono bg-white/5 px-3 py-1 rounded-full">Optional</span>
                      </h4>
                      <div className="space-y-3">
                        {inspectorData.addons.map((addon: any) => {
                          const isSelected = activeAddons.has(addon.id);
                          return (
                            <div key={addon.id} onClick={() => toggleAddon(addon.id)} className={cn("p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between group", isSelected ? "bg-[#181818] border-emerald-500/50 shadow-lg" : "bg-black border-white/5 hover:border-white/10")}>
                              <div>
                                <div className={cn("text-sm font-black uppercase tracking-tight transition-colors", isSelected ? "text-white" : "text-zinc-300")}>{addon.name}</div>
                                <div className="text-[10px] font-black font-mono text-emerald-400 mt-1.5">+₹{addon.price.toLocaleString()}</div>
                              </div>
                              <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all", isSelected ? "bg-emerald-500 border-emerald-500 text-black" : "border-zinc-700")}>
                                {isSelected && <CheckCircle2 size={14} strokeWidth={4} />}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Warning inside inspector if base website is required */}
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

          {/* DYNAMIC FOOTER based on Ownership */}
          {isOwned ? (
            <div className="p-6 md:p-8 border-t border-white/5 bg-[#121212]/80 flex flex-col sm:flex-row justify-between items-center gap-6 shrink-0 relative z-10 rounded-b-[2.5rem]">
               <div>
                 <div className="text-[10px] font-black font-mono text-emerald-500 uppercase tracking-widest mb-2 flex items-center gap-2"><CheckCircle2 size={16}/> Asset Owned</div>
                 <div className="text-2xl font-black text-white uppercase tracking-tighter italic">Ready for Deployment</div>
               </div>
               <Button onClick={() => { setIsInspectorOpen(false); switchView(selectedItem.type === 'playbook' ? 'PLAYBOOKS' : 'PROJECTS'); }} className="w-full sm:w-auto bg-white hover:bg-zinc-200 text-black font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-lg hover:scale-105">
                 {selectedItem.type === 'playbook' ? 'Go to Vault' : 'Manage in Projects'}
               </Button>
            </div>
          ) : (
            <div className="p-6 md:p-8 border-t border-white/5 bg-[#121212]/80 flex flex-col sm:flex-row justify-between items-center gap-6 shrink-0 relative z-10 rounded-b-[2.5rem]">
               <div>
                 <div className="text-[10px] font-black font-mono text-zinc-500 uppercase tracking-widest mb-1">Total Payload</div>
                 <div className="text-4xl font-black text-white tracking-tighter">₹{inspectorTotal.toLocaleString()}</div>
               </div>
               <Button onClick={handleOpenCheckout} className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase tracking-widest text-[10px] h-14 px-12 rounded-full transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:scale-105">
                 Proceed to Checkout
               </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  if (loading || booting) return <div className="flex h-screen items-center justify-center bg-black font-mono text-emerald-500 font-bold text-[10px] tracking-widest uppercase"><Loader2 className="mr-3 h-6 w-6 animate-spin text-emerald-500" /> Booting Empire Core...</div>;

  return (
    <main className="flex h-screen bg-black text-zinc-300 font-sans overflow-hidden selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* ─── LEFT SIDEBAR (NAV MATRIX) ─── */}
      <aside className="w-[280px] flex-col gap-3 p-4 shrink-0 hidden md:flex z-10 bg-black border-r border-white/5">
        <div className="bg-[#0A0B0E] rounded-[2.5rem] p-8 flex flex-col gap-6 border border-white/5 mb-2 shadow-inner">
          <div className="flex items-center gap-4 text-white font-black uppercase tracking-tighter text-xl cursor-default">
            <LayoutGrid size={28} className="text-emerald-500" /> <span>Loyalties Core</span>
          </div>
        </div>

        <div className="bg-[#0A0B0E] rounded-[2.5rem] p-5 flex-1 overflow-y-auto flex flex-col border border-white/5 custom-scrollbar shadow-inner">
          <div className="space-y-2 mb-8">
            <div className="px-5 py-3 text-[10px] font-black font-mono uppercase tracking-widest text-zinc-600 mb-2">Discovery</div>
            <button onClick={() => switchView('HOME')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'HOME' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><Home size={20} className={activeView === 'HOME' ? "text-emerald-400" : ""}/> Web Apps & Growth</button>
            <button onClick={() => switchView('COMPONENTS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'COMPONENTS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><Component size={20} className={activeView === 'COMPONENTS' ? "text-cyan-400" : ""}/> UI Library</button>
            <button onClick={() => switchView('PLAYBOOKS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'PLAYBOOKS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><BookOpen size={20} className={activeView === 'PLAYBOOKS' ? "text-purple-400" : ""}/> Strategy Playbooks</button>
          </div>

          <div className="space-y-2 mb-8">
             <div className="px-5 py-3 text-[10px] font-black font-mono uppercase tracking-widest text-zinc-600 mb-2">Management</div>
             <button onClick={() => switchView('PROJECTS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'PROJECTS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><FolderGit2 size={20} className={activeView === 'PROJECTS' ? "text-emerald-400" : ""}/> My Projects</button>
             <button onClick={() => switchView('ADVISOR')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'ADVISOR' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><MessageSquare size={20} className={activeView === 'ADVISOR' ? "text-emerald-400" : ""}/> Support Chat</button>
          </div>

          <div className="mt-auto space-y-2 border-t border-white/5 pt-6">
             {isAdmin && <Link href="/overseer" className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all text-orange-500/80 hover:text-orange-500 hover:bg-orange-500/10"><Terminal size={20}/> Root_Access</Link>}
             <button onClick={() => switchView('SETTINGS')} className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all", activeView === 'SETTINGS' ? "bg-white/10 text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><User size={20}/> System Settings</button>
             <button onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all text-red-500/80 hover:text-red-500 hover:bg-red-500/10"><LogOut size={20}/> Disconnect</button>
          </div>
        </div>
      </aside>

      {/* ─── CENTER CONSOLE ─── */}
      <section className={cn("flex-1 flex flex-col min-w-0 bg-gradient-to-b from-zinc-900/20 via-[#121212] to-black rounded-[2.5rem] my-4 mr-4 overflow-y-auto relative scroll-smooth custom-scrollbar transition-all duration-500 border border-white/5 shadow-2xl")}>
        <header className="sticky top-0 z-30 px-10 py-6 flex justify-between items-center bg-black/80 backdrop-blur-2xl border-b border-white/5">
          <div className="font-black text-white text-2xl tracking-tighter uppercase italic">
            {activeView === 'HOME' && "DISCOVERY VAULT"}
            {activeView === 'COMPONENTS' && "UI COMPONENT LIBRARY"}
            {activeView === 'PLAYBOOKS' && "STRATEGY PLAYBOOKS"}
            {activeView === 'PROJECTS' && "MY PROJECTS"}
            {activeView === 'SETTINGS' && "SYSTEM SETTINGS"}
            {activeView === 'ADVISOR' && "PROFILE & SUPPORT"}
            {activeView === 'PLAYBOOK_READER' && "CLASSIFIED TRAINING"}
          </div>
          <div className="flex items-center gap-6">
             <div className="hidden sm:flex items-center gap-3 px-5 py-2.5 bg-black border border-white/10 rounded-full shadow-inner">
                <Users size={16} className="text-zinc-500" />
                <span className="font-mono text-[10px] text-zinc-400 tracking-widest font-black uppercase">{liveViewers.toLocaleString()} Hustlers</span>
             </div>
             
             {/* === LOCATION A: HEADER CALL INTENT === */}
             <a href={`tel:${SUPPORT_PHONE}`} className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full hover:bg-emerald-500/20 transition-colors">
                <Phone size={14} className="text-emerald-500" />
                <span className="hidden sm:inline font-mono text-[10px] text-emerald-400 uppercase font-black tracking-widest">Support</span>
             </a>

             <div className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] text-emerald-400 uppercase font-black tracking-widest">Sys_Live</span>
             </div>
             <div className="h-12 w-12 rounded-full bg-[#181818] flex items-center justify-center text-white font-black border border-white/10 uppercase shadow-inner text-lg">{userData?.username?.charAt(0) || "U"}</div>
          </div>
        </header>

        {/* The pb-40 prevents overlap with the fixed 90px footer */}
        <div className="p-8 md:p-12 pb-40">
           {activeView === 'HOME' && renderHome()}
           {activeView === 'COMPONENTS' && <UILibrary onInspect={(id) => openInspector(id, 'component')} selectedItemId={selectedItem?.type === 'component' ? selectedItem.id : null} />}
           {activeView === 'PLAYBOOKS' && renderPlaybooks()}
           {activeView === 'PROJECTS' && renderProjects()}
           {activeView === 'ADVISOR' && renderAdvisor()}
           {activeView === 'SETTINGS' && renderSettings()}
           {activeView === 'PLAYBOOK_READER' && renderPlaybookReader()}
        </div>
      </section>

      {/* ─── CHECKOUT QR MODAL WITH BUNDLING ─── */}
      {checkoutItem && checkoutData && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="w-full max-w-xl bg-[#0A0B0E] border border-white/10 rounded-[3rem] flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden max-h-[90dvh] relative">
            <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center shrink-0 bg-[#121212]/50">
              <div className="font-mono text-[10px] font-black uppercase text-white flex items-center gap-3 tracking-widest">
                 {showQR ? <QrCode className="text-emerald-500" size={18} /> : <ShieldCheck className="text-emerald-500" size={18} />}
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
                       {checkoutItem.type === 'template' && <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 ml-2">LAUNCH PRICE</span>}
                     </div>
                     <div className="bg-black border border-white/5 p-6 rounded-[2rem] flex items-center gap-6 shadow-inner">
                       <div className={cn("relative rounded-2xl overflow-hidden shrink-0 border border-white/10 bg-[#121212]", checkoutItem.type === 'component' ? "w-32 h-20" : "w-24 h-24")}>
                         {(checkoutItem.type === 'template' || checkoutItem.type === 'marketing') ? (
                           <IframePreview id={checkoutItem.id} scale={4} className="opacity-80" />
                         ) : (
                           <img src={checkoutData.imageSrc} alt={checkoutData.label || checkoutData.name} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                         )}
                       </div>
                       <div className="flex-1 overflow-hidden">
                         <div className="font-black text-2xl text-white leading-tight truncate uppercase tracking-tight">{checkoutData.label || checkoutData.name}</div>
                         <div className="font-mono text-[10px] font-black text-zinc-500 mt-2 uppercase tracking-widest">{checkoutItem.type}</div>
                       </div>
                       <div className="text-right font-mono">
                         {checkoutItem.type === 'template' && <div className="text-xs text-zinc-600 line-through font-bold">₹{checkoutData.basePrice.toLocaleString()}</div>}
                         <div className="font-black text-3xl text-emerald-400 tracking-tighter">₹{checkoutItem.type === 'template' ? 499 : checkoutItem.type === 'playbook' ? checkoutData.priceINR : checkoutData.price.toLocaleString()}</div>
                       </div>
                     </div>
                   </div>
                   
                   {/* DYNAMIC BUNDLING FOR NON-BASE ITEMS */}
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
                   
                   {/* === DESKTOP VIEW: Traditional QR Code === */}
                   <div className="hidden sm:block bg-white p-5 mx-auto w-fit mb-10 rounded-[2.5rem] border-[10px] border-[#121212] shadow-[0_0_60px_rgba(255,255,255,0.15)]">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="UPI QR" className="w-64 h-64 sm:w-72 sm:h-72" />
                   </div>
                   
                   {/* === MOBILE VIEW: Direct UPI App Intent === */}
                   <div className="block sm:hidden w-full mb-8">
                     <a 
                       href={`upi://pay?pa=${MERCHANT.vpa}&pn=${MERCHANT.name}&am=${totalINR}&cu=INR&tn=LOYALTIES_DEPLOY`}
                       className="flex items-center justify-center w-full h-16 bg-emerald-500 text-black rounded-full font-black text-xl shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:bg-emerald-400 active:scale-95 transition-all"
                     >
                       Pay ₹{totalINR.toLocaleString()} via App
                     </a>
                     <p className="text-[10px] text-zinc-500 mt-4 flex justify-center gap-2 items-center font-mono uppercase tracking-widest font-black">
                       <Zap size={12} className="text-emerald-500"/> Opens GPay, PhonePe, or Paytm
                     </p>
                   </div>
                   
                   <div className="font-mono text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-4 flex items-center gap-2"><LockIcon size={16}/> Encrypted Channel</div>
                   <div className="hidden sm:block text-6xl font-black text-white mb-6 tracking-tighter">₹{totalINR.toLocaleString()}</div>
                   <p className="hidden sm:block text-sm font-medium text-zinc-500 text-center max-w-xs leading-relaxed">Apni preferred UPI app se scan karein aur payment complete karein.</p>
                 </div>
               )}
            </div>

            <div className="p-6 md:p-8 bg-[#121212]/80 border-t border-white/5 shrink-0 rounded-b-[3rem]">
               {!showQR ? (
                 <>
                   <div className="flex justify-between items-end mb-8 font-mono">
                     <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Total Payble Amount</div>
                     <div className="text-4xl font-black text-emerald-400 leading-none tracking-tighter">₹{totalINR.toLocaleString()}</div>
                   </div>
                   <Button onClick={handleGenerateInvoice} disabled={!isCheckoutValid()} className="w-full h-16 bg-white text-black hover:bg-zinc-200 font-black tracking-widest uppercase rounded-full transition-all text-xs shadow-[0_0_20px_rgba(255,255,255,0.2)] disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:shadow-none hover:scale-105">
                     INITIATE TRANSFER
                   </Button>
                 </>
               ) : (
                 <div className="space-y-4">
                   <Button onClick={handleConfirmPayment} className="w-full h-16 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-400 font-black tracking-widest uppercase rounded-full transition-all flex items-center justify-center gap-3 text-xs shadow-inner hover:scale-105">
                     <CheckCircle2 size={20} /> PAYMENT DONE
                   </Button>
                   
                   {/* === LOCATION C: CHECKOUT SUPPORT CALL INTENT === */}
                   <div className="text-center pt-2">
                     <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-black flex items-center justify-center gap-2">
                       Paid but waiting? 
                       <a href={`tel:${SUPPORT_PHONE}`} className="text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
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

      {renderAppInspectorModal()}

      {/* ─── BOTTOM "NOW PLAYING" STATUS BAR ─── */}
      <footer className="fixed bottom-0 left-0 right-0 h-[100px] bg-black/80 border-t border-white/5 px-8 flex items-center justify-between z-40 backdrop-blur-2xl">
        <div className="flex items-center gap-5 w-[30%] min-w-[200px]">
          {activeContextData ? (
             <>
               <div className={cn("bg-black rounded-2xl overflow-hidden relative border border-white/10 shadow-lg", activeContextType === 'component' ? "w-24 h-16" : "w-16 h-16")}>
                 {(activeContextType === 'template' || activeContextType === 'marketing') ? (
                   <IframePreview id={activeContextId!} scale={4} className="opacity-80 hover:opacity-100 transition-opacity" />
                 ) : (
                   <img src={activeContextData.imageSrc} alt="" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                 )}
               </div>
               <div className="overflow-hidden">
                 <p className="text-base font-black text-white uppercase tracking-tight truncate">{activeContextData.label || activeContextData.name}</p>
                 <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1.5 font-bold">
                   {isLive && activeContextType !== 'component' && activeContextType !== 'playbook' ? <span className="text-emerald-500">Live Node</span> : activeContextType === 'component' ? 'UI Component' : activeContextType === 'playbook' ? 'Playbook' : 'Building'}
                 </p>
               </div>
             </>
          ) : ( <div className="text-[10px] font-mono font-black text-zinc-600 uppercase tracking-widest">No Active Deployments</div> )}
        </div>

        <div className="hidden md:flex flex-col items-center gap-3 w-[40%] max-w-md">
           <div className="flex items-center gap-4 text-zinc-400"><span className="text-[9px] font-black uppercase tracking-widest bg-white/5 px-5 py-2 rounded-full text-zinc-400 border border-white/10 shadow-inner">Network Telemetry</span></div>
           <div className="w-full flex items-center gap-4 text-[10px] font-black text-zinc-500 font-mono uppercase tracking-widest"><Activity size={16} className="text-emerald-500" /><div className="flex-1 h-1.5 bg-[#181818] rounded-full relative overflow-hidden border border-white/5"><div className="absolute top-0 left-0 h-full w-full bg-emerald-500/50 rounded-full animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]" /></div><span>Optimal</span></div>
        </div>

        <div className="flex items-center justify-end gap-6 w-[30%] min-w-[200px]">
          {isLive && activeContextType !== 'component' && activeContextType !== 'playbook' && <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 text-zinc-400 transition-colors p-2" title="Open Site"><ExternalLink size={24} /></a>}
        </div>
      </footer>
    </main>
  );
}