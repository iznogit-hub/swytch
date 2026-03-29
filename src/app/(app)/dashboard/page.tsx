"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAuth, UserData } from "@/lib/context/auth-context";
import { 
  Home, Search, Plus, Heart, 
  Code2, ExternalLink, ShoppingCart, Clock, 
  ChevronRight, ChevronLeft, Eye, Blocks, X, 
  ShieldCheck, CheckCircle2, Cpu, Layers, 
  Globe, Megaphone, LayoutGrid, Terminal, Send,
  Loader2, AlertTriangle, QrCode, Zap, ArrowUpRight, Users,
  Activity, Wallet, Target, Settings, LogOut, FileText, Instagram,
  User, Lock as LockIcon, Server, Smartphone, Award, Diamond, Gift, MessageSquare,
  Component, FolderGit2, PlusCircle, BookOpen, PenTool, Share2, Camera, Briefcase, CreditCard, Crosshair, Video,
  Rss,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PlayerStatusCard from "@/components/ui/player-status-card";

// --- FIREBASE IMPORTS ---
import { auth, db } from "@/lib/firebase";
import { signOut } from "firebase/auth";

// --- EXTERNAL IMPORTS ---
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";
import UILibrary, { UI_COMPONENTS } from "@/components/uilibrary";

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties_Network" };

// ============================================================================
// 1. PLAYBOOKS DATA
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
    icon: Target, textColor: "text-cyan-400", borderColor: "border-cyan-400/50", glowColor: "bg-cyan-500",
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

type ViewState = 'HOME' | 'COMPONENTS' | 'PLAYBOOKS' | 'PROJECTS' | 'SETTINGS' | 'ADVISOR';

export default function DashboardSPA() {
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

  // --- OWNED ITEMS LOGIC ---
  const isLive = userData?.websiteStatus === "live" && !!userData?.deployment?.vercelUrl;
  const paymentStatus = userData?.deployment?.paymentStatus || "idle";
  
  const rawOwnedTemplates = Array.isArray((userData?.deployment as any)?.ownedTemplates) ? (userData?.deployment as any).ownedTemplates : [];
  const rawOwnedMarketing = Array.isArray((userData?.deployment as any)?.ownedMarketing) ? (userData?.deployment as any).ownedMarketing : [];
  const rawOwnedComponents = Array.isArray((userData?.deployment as any)?.ownedComponents) ? (userData?.deployment as any).ownedComponents : [];
  const rawOwnedPlaybooks = Array.isArray((userData?.deployment as any)?.ownedPlaybooks) ? (userData?.deployment as any).ownedPlaybooks : [];
  
  const legacyTemplate = typeof (userData?.deployment as any)?.selectedTemplate === 'string' ? [(userData?.deployment as any).selectedTemplate] : [];
  const legacyMarketing = typeof (userData?.deployment as any)?.selectedMarketing === 'string' ? [(userData?.deployment as any).selectedMarketing] : [];

  const allOwnedTemplates = [...new Set([...rawOwnedTemplates, ...legacyTemplate])];
  const allOwnedMarketing = [...new Set([...rawOwnedMarketing, ...legacyMarketing])];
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

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800);
    const viewerInterval = setInterval(() => setLiveViewers(prev => prev + Math.floor(Math.random() * 50) - 20), 3000);
    return () => { clearTimeout(timer); clearInterval(viewerInterval); };
  }, []);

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

  const toggleAddon = (addonId: string) => setActiveAddons(prev => { const next = new Set(prev); next.has(addonId) ? next.delete(addonId) : next.add(addonId); return next; });
  const toggleMicroAddon = (compId: string) => setActiveMicroAddons(prev => { const next = new Set(prev); next.has(compId) ? next.delete(compId) : next.add(compId); return next; });

  const handleOpenCheckout = () => {
    if (hasBaseWebsite && selectedItem.type !== 'component' && selectedItem.type !== 'playbook') {
        const proceed = window.confirm("You have an active plan. Purchasing a new one will replace the current architecture. Proceed?");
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
    toast.success("PAYMENT RECEIVED", { description: "Asset is being compiled to your Projects." });
  };

  const handleSendSupportMessage = async () => {
    if (!supportMessage.trim()) return;
    setIsSubmittingSupport(true); play("click");
    try { await commitFeedback(supportMessage); setSupportMessage(""); play("success"); toast.success("MESSAGE SENT"); } 
    catch (e) { toast.error("FAILED TO SEND"); } finally { setIsSubmittingSupport(false); }
  };

  // ==========================================
  // RENDERER: HOME / VAULT
  // ==========================================
  const renderHome = () => (
    <div className="animate-in fade-in duration-500 space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white flex items-center gap-3">
            Discovery Vault <ShieldCheck className="text-emerald-500" size={28} />
          </h1>
          <p className="text-sm font-medium text-zinc-400">Namaste <span className="font-bold text-zinc-200">{userData?.username || "Guest"}</span>. Acquire enterprise-grade infrastructure.</p>
        </div>
      </div>

      {hasBaseWebsite && primaryOwnedData && (
        <section className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-[#181818] shadow-2xl flex flex-col md:flex-row items-center gap-8 p-8 md:p-12 w-full">
           <div className="absolute inset-0 bg-gradient-to-r from-zinc-800/40 to-transparent opacity-50" />
           <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-xl overflow-hidden border border-zinc-700 bg-black shadow-2xl">
             <img src={primaryOwnedData.imageSrc} alt="" className="w-full h-full object-cover opacity-80" />
           </div>
           <div className="relative z-10 flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/50 border border-zinc-700 rounded-full mb-4">
                {isLive ? (
                  <><CheckCircle2 size={12} className="text-emerald-400" /><span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest">Global Deployment Active</span></>
                ) : paymentStatus === "pending_verification" ? (
                  <><AlertTriangle size={12} className="text-zinc-400 animate-pulse" /><span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">Awaiting Clearance</span></>
                ) : (
                  <><ShieldCheck size={12} className="text-zinc-300" /><span className="font-mono text-[10px] text-zinc-300 uppercase tracking-widest">Vault Unlocked</span></>
                )}
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-2">{primaryOwnedData.label}</h2>
              <p className="text-sm text-zinc-400 font-medium mb-6">Type: {primaryOwnedType === 'marketing' ? 'Growth Protocol' : 'Architecture Framework'}</p>
              
              <div className="flex gap-4 max-w-md">
                {isLive ? (
                  <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center h-12 bg-white text-black font-bold text-xs uppercase rounded-full hover:scale-105 transition-transform">
                    Open Web App <ArrowUpRight size={14} className="ml-2" />
                  </a>
                ) : (
                  <Link href={`/niche/${primaryOwnedId}`} className="flex-1 flex items-center justify-center h-12 bg-transparent border border-zinc-700 hover:border-white text-white font-bold tracking-wider uppercase rounded-full transition-all">
                    <Settings size={18} className="mr-2" /> Manage Setup
                  </Link>
                )}
              </div>
           </div>
        </section>
      )}

      <section>
        <div className="flex items-end justify-between mb-6 border-b border-zinc-800/50 pb-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">Full Architectures</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Object.entries(NICHE_DATA).map(([id, niche]: [string, any]) => (
            <div key={id} className="bg-[#181818] p-4 rounded-xl group border border-transparent hover:bg-[#282828] hover:border-zinc-800 transition-all duration-300">
              <div className="relative aspect-square mb-4 shadow-lg rounded-md overflow-hidden bg-black border border-white/5">
                <img src={niche.imageSrc} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" alt="" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/80 backdrop-blur-md border border-white/10 p-1.5 rounded-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300 z-10 shadow-2xl">
                  <Link href={`/niche/${id}/demo`} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/20 text-zinc-300 hover:text-white transition-colors" title="Live Preview"><Eye size={18} /></Link>
                  <div className="w-px h-6 bg-white/10 mx-1" />
                  <button onClick={(e) => openInspector(id, 'template', e)} className={cn("px-4 h-10 rounded-full flex items-center justify-center transition-colors font-black text-[10px] whitespace-nowrap", allOwnedTemplates.includes(id) ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/40" : "bg-zinc-200 text-black hover:bg-white")}>
                    {allOwnedTemplates.includes(id) ? 'UNLOCKED' : '₹499'}
                  </button>
                </div>
              </div>
              <h3 className="text-white font-bold truncate text-sm">{niche.label}</h3>
              <p className="text-xs text-zinc-500">{niche.category}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-6 border-t border-zinc-800/50">
        <div className="flex items-end justify-between mb-6 pb-4 border-b border-zinc-800/50">
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3"><TrendingUp className="text-zinc-500" size={24} /> Growth Protocols</h2>
          <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest hidden sm:block">Includes Free App</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(MARKETING_PACKAGES).map(([id, pkg]: [string, any]) => (
            <div key={id} onClick={(e) => openInspector(id, 'marketing', e)} className="bg-[#181818] p-6 rounded-xl cursor-pointer group border border-transparent hover:bg-[#282828] hover:border-zinc-800 transition-all duration-300 flex flex-col md:flex-row gap-6 items-center md:items-start">
              <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0 shadow-lg rounded-lg overflow-hidden bg-black border border-white/5">
                <img src={pkg.imageSrc} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" alt="" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button onClick={(e) => { e.stopPropagation(); openInspector(id, 'marketing', e); }} className={cn("px-5 h-10 rounded-full flex items-center justify-center transition-colors font-black text-xs shadow-2xl", allOwnedMarketing.includes(id) ? "bg-emerald-500 text-black hover:bg-emerald-400" : "bg-zinc-200 text-black hover:bg-white")}>
                    {allOwnedMarketing.includes(id) ? 'UNLOCKED' : `₹${pkg.price.toLocaleString()}`}
                  </button>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-2">{pkg.category}</div>
                <h3 className="text-xl font-bold text-white mb-2">{pkg.label}</h3>
                <p className="text-sm text-zinc-400 mb-4 line-clamp-2">{pkg.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-6 border-t border-zinc-800/50">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl font-bold text-white tracking-tight">Verified Partners</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-6">
          {DEVELOPERS.map((dev) => (
            <div key={dev.id} className="bg-[#181818] p-4 rounded-xl transition-all duration-300 group relative flex flex-col items-center text-center border border-transparent hover:border-zinc-800">
              <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden shadow-xl bg-zinc-900 border border-white/5">
                  <img src={dev.image} alt={dev.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <h3 className="text-white font-bold truncate w-full flex items-center justify-center gap-1.5">
                {dev.name} {dev.isVerified && <CheckCircle2 size={14} className="text-emerald-400" />}
              </h3>
              <p className="text-xs text-zinc-500 mt-1 capitalize">{dev.role}</p>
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
          <div key={id} onClick={() => openInspector(id, 'playbook')} className={cn("p-8 rounded-2xl bg-[#181818] border transition-all duration-500 group relative overflow-hidden cursor-pointer shadow-lg", selectedItem.id === id && activeView === 'PLAYBOOKS' ? "border-zinc-400 bg-[#222]" : "border-white/5 hover:border-zinc-600 hover:-translate-y-1")}>
             <div className={cn("absolute -top-10 -right-10 w-40 h-40 blur-[80px] rounded-full opacity-20 group-hover:opacity-50 transition-opacity duration-700", pb.glowColor)} />
             <div className={cn("w-14 h-14 rounded-2xl bg-[#121212] border border-white/5 flex items-center justify-center mb-6 shadow-inner", pb.textColor)}><pb.icon size={28} /></div>
             <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{pb.label}</h3>
             <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-4 relative z-10">{pb.category}</p>
             <p className="text-sm text-zinc-400 line-clamp-3 mb-8 leading-relaxed relative z-10">{pb.description}</p>
             <div className="flex items-center justify-between border-t border-white/5 pt-6 relative z-10">
                {isOwned ? (
                  <span className="font-bold text-emerald-400 text-sm flex items-center gap-1.5"><CheckCircle2 size={16}/> Owned</span>
                ) : (
                  <span className="font-black text-xl text-white">₹{pb.priceINR}</span>
                )}
                <span className={cn("text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full transition-colors border", isOwned ? "border-emerald-500 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black" : `${pb.borderColor} text-white group-hover:bg-white group-hover:text-black group-hover:border-white`)}>
                  {isOwned ? 'Open Playbook' : 'Inspect Module'}
                </span>
             </div>
          </div>
        ))}
      </div>
    );

    return (
      <div className="animate-in fade-in duration-500 space-y-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 border-b border-zinc-800/50 pb-8">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white flex items-center gap-3">
              Strategy Playbooks <BookOpen className="text-purple-500" size={32} />
            </h1>
            <p className="text-sm font-medium text-zinc-400">Step-by-step execution manuals, exact scripts, and growth hacks. {!hasBaseWebsite && <span className="text-orange-400 font-bold ml-2">*Requires Base Setup</span>}</p>
          </div>
        </div>

        {unlocked.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800/50 pb-4 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" size={20} /> Unlocked Playbooks
            </h2>
            {renderGrid(unlocked, true)}
          </div>
        )}

        <div>
           <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800/50 pb-4">Available Playbooks</h2>
           {renderGrid(available, false)}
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
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white flex items-center gap-3">
            My Projects <FolderGit2 className="text-emerald-500" size={28} />
          </h1>
          <p className="text-sm font-medium text-zinc-400">Manage your active deployments, components, and unlocked playbooks.</p>
        </div>
      </div>

      {hasActivePlan && (
        <div className="bg-gradient-to-r from-emerald-900/20 to-[#181818] border border-emerald-500/20 p-6 rounded-2xl flex flex-col sm:flex-row items-center gap-6 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none" />
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
               <img src={AMBER_PROFILE.image} className="w-full h-full object-cover" alt="Amber" />
            </div>
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-[#121212] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse" />
          </div>
          <div className="flex-1 text-center sm:text-left z-10">
            <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-1 flex items-center justify-center sm:justify-start gap-1.5">
              <Cpu size={12} /> Assigned Developer (Beta)
            </div>
            <h3 className="text-xl font-bold text-white">{AMBER_PROFILE.name}</h3>
            <p className="text-sm text-zinc-400">{AMBER_PROFILE.role}</p>
          </div>
          <div className="z-10 w-full sm:w-auto">
             <Button onClick={() => switchView('ADVISOR')} className="w-full sm:w-auto bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold uppercase tracking-widest text-xs h-10 rounded-lg">
               Message Amber
             </Button>
          </div>
        </div>
      )}

      {hasActivePlan && (
        <div className="bg-[#121212] border border-zinc-800 p-5 rounded-2xl relative overflow-hidden shadow-inner">
           <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
           <div className="flex items-center justify-between mb-3 pl-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <Terminal size={14} className="text-emerald-500"/> Developer Log & Feedback
              </h4>
              <span className="text-[9px] font-mono text-zinc-500 uppercase">System Sync: Live</span>
           </div>
           <p className="text-sm text-zinc-300 font-mono leading-relaxed pl-2 whitespace-pre-wrap">
              {userData?.deployment?.adminFeedback || (
                paymentStatus === "verified" 
                  ? `> [AMBER]: Payment verified. Assets unlocked.\n> [AMBER]: Integrating source code into your repository.\n> [AMBER]: All modules functional and ready for deployment.`
                  : `> [SYSTEM]: Waiting for payment verification.\n> [SYSTEM]: UPI intent received. Verifying transaction ID...`
              )}
           </p>
        </div>
      )}

      {!hasActivePlan ? (
        <div className="bg-[#181818] border border-white/5 rounded-2xl p-16 text-center flex flex-col items-center shadow-lg mt-12">
          <FolderGit2 size={48} className="text-zinc-600 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No Active Projects</h3>
          <p className="text-zinc-500 mb-6">You haven't acquired any frameworks, components, or playbooks yet.</p>
          <Button onClick={() => switchView('HOME')} className="bg-white text-black hover:bg-zinc-200 font-bold uppercase tracking-widest text-xs h-12 px-8">Browse Vault</Button>
        </div>
      ) : (
        <div className="space-y-12">
          {allOwnedTemplates.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800/50 pb-4">Deployed Architectures</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allOwnedTemplates.map(id => {
                  const niche = NICHE_DATA[id]; if(!niche) return null;
                  return (
                    <div key={id} className="bg-[#181818] p-5 rounded-2xl border border-zinc-800 flex flex-col shadow-lg">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-xl bg-black overflow-hidden shrink-0"><img src={niche.imageSrc} className="w-full h-full object-cover opacity-80" /></div>
                        <div>
                          <h3 className="font-bold text-white">{niche.label}</h3>
                          <div className="text-[10px] font-mono text-emerald-400 uppercase flex items-center gap-1.5 mt-1"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> Status: {paymentStatus}</div>
                        </div>
                      </div>
                      <Link href={`/niche/${id}`} className="mt-auto w-full h-10 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg flex items-center justify-center text-xs font-bold transition-colors">
                         <Settings size={14} className="mr-2"/> Manage Node
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {allOwnedMarketing.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800/50 pb-4">Active Protocols</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allOwnedMarketing.map(id => {
                  const pkg = MARKETING_PACKAGES[id]; if(!pkg) return null;
                  return (
                    <div key={id} className="bg-[#181818] p-5 rounded-2xl border border-zinc-800 flex flex-col shadow-lg">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-xl bg-black flex items-center justify-center shrink-0 border border-white/5"><pkg.icon className="text-zinc-400" /></div>
                        <div>
                          <h3 className="font-bold text-white">{pkg.label}</h3>
                          <div className="text-[10px] font-mono text-zinc-500 uppercase mt-1">Monthly Retainer Active</div>
                        </div>
                      </div>
                      <Button className="mt-auto w-full h-10 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-bold border border-white/5">View Reports</Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {allOwnedPlaybooks.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800/50 pb-4">Unlocked Playbooks</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allOwnedPlaybooks.map(id => {
                  const pb = PLAYBOOKS_DATA[id]; if(!pb) return null;
                  return (
                    <div key={id} className="bg-[#181818] p-5 rounded-2xl border border-zinc-800 flex flex-col shadow-lg relative overflow-hidden">
                      <div className={cn("absolute -top-10 -right-10 w-32 h-32 blur-[60px] rounded-full opacity-10", pb.glowColor)} />
                      <div className="flex items-center gap-4 mb-6 relative z-10">
                        <div className={cn("w-12 h-12 rounded-xl bg-[#121212] flex items-center justify-center shrink-0 border border-white/5", pb.textColor)}><pb.icon size={20} /></div>
                        <div><h3 className="font-bold text-white text-sm">{pb.label}</h3><div className="text-[10px] font-mono text-zinc-500 uppercase mt-1">Knowledge Base</div></div>
                      </div>
                      <Button className="mt-auto w-full h-10 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-bold relative z-10">Open Playbook <ArrowUpRight size={14} className="ml-2"/></Button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {allOwnedComponents.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800/50 pb-4">Injected UI Components</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {allOwnedComponents.map(id => {
                  const comp = UI_COMPONENTS.find(c => c.id === id); if(!comp) return null;
                  return (
                    <div key={id} className="bg-[#181818] p-4 rounded-2xl border border-zinc-800 flex flex-col shadow-lg">
                      <div className="aspect-video rounded-lg bg-black overflow-hidden mb-3"><img src={comp.imageSrc} className="w-full h-full object-cover opacity-80" /></div>
                      <h3 className="font-bold text-white text-sm">{comp.name}</h3>
                      <div className="text-[10px] font-mono text-emerald-500 uppercase mt-1 flex items-center gap-1.5"><CheckCircle2 size={12}/> Code Unlocked</div>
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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500 w-full max-w-5xl mx-auto">
       <div className="bg-[#181818] border border-zinc-800 rounded-[2rem] p-1 overflow-hidden shadow-lg h-fit">
           <PlayerStatusCard userData={userData} />
           
           {/* Amber Connection Info */}
           <div className="p-6 border-t border-zinc-800/50 flex items-center gap-4 bg-[#121212]">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500/50">
                   <img src={AMBER_PROFILE.image} className="w-full h-full object-cover" alt="Amber" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#181818] rounded-full animate-pulse" />
              </div>
              <div>
                 <h4 className="text-white font-bold text-sm">{AMBER_PROFILE.name}</h4>
                 <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">{AMBER_PROFILE.role}</div>
              </div>
           </div>
       </div>
       <div className="bg-[#181818] border border-zinc-800 rounded-[2rem] p-8 relative overflow-hidden shadow-lg flex flex-col">
          <h3 className="font-bold uppercase tracking-wider text-xs text-zinc-300 mb-4 flex items-center gap-2">
            <MessageSquare size={16} className="text-emerald-500" /> Direct Channel: Amber
          </h3>
          <p className="text-sm text-zinc-500 font-medium mb-6">Need custom UI integrations, architecture adjustments, or strategic playbook advice? Send me a message directly.</p>
          <div className="relative z-10 flex-1 flex flex-col">
            <textarea value={supportMessage} onChange={(e) => setSupportMessage(e.target.value)} placeholder="Type your message to Amber..." className="w-full flex-1 min-h-[150px] bg-[#121212] border border-zinc-800 p-4 text-sm text-white focus:border-emerald-500/50 outline-none resize-none rounded-xl transition-all placeholder:text-zinc-600" />
            <Button onClick={handleSendSupportMessage} disabled={isSubmittingSupport || !supportMessage.trim()} className="w-full mt-4 bg-white hover:bg-zinc-200 text-black font-bold tracking-wider uppercase text-xs h-12 rounded-xl transition-all">
              {isSubmittingSupport ? <Loader2 className="animate-spin" size={14} /> : <><Send size={14} className="mr-2"/> Send Message</>}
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
      <div className="bg-[#181818] border border-white/[0.05] rounded-2xl p-8 shadow-lg">
        <h3 className="text-xl font-medium text-white mb-6 flex items-center gap-3"><Terminal size={18} /> API Links</h3>
        <div className="border border-white/[0.05] p-6 rounded-xl bg-[#121212] shadow-inner">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-700"><Instagram className="text-zinc-400" /></div>
            <div className="flex-1">
              <label className="block font-mono text-xs text-white uppercase tracking-widest mb-1">Instagram Target</label>
              <div className="flex gap-3">
                <Input placeholder="@yourbusiness" className="flex-1 font-mono bg-[#181818] border-zinc-800 text-white" />
                <Button className="bg-white text-black hover:bg-zinc-200 font-bold transition-colors">Establish Link</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#181818] border border-white/[0.05] rounded-2xl p-8 shadow-lg">
         <h3 className="text-xl font-medium text-white mb-6 flex items-center gap-3"><LockIcon size={18} /> Security Override</h3>
         <Button onClick={() => signOut(auth)} className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 font-bold uppercase tracking-widest transition-colors">Disconnect Session</Button>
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
    else if(selectedItem.type === 'playbook') inspectorData = PLAYBOOKS_DATA[selectedItem.id];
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
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
        <div className="w-full max-w-3xl bg-[#0A0B0E] border border-zinc-800 rounded-2xl flex flex-col shadow-2xl max-h-[90vh] overflow-hidden animate-in zoom-in-95">
          <div className="p-5 flex justify-between items-center border-b border-white/5 bg-[#121212]">
            <div className="font-bold text-white text-sm uppercase tracking-widest font-mono flex items-center gap-2">
              <Blocks size={16} className="text-zinc-400" /> {selectedItem.type === 'component' ? 'Component_Inspector' : selectedItem.type === 'playbook' ? 'Playbook_Overview' : 'App_Inspector'}
            </div>
            <button onClick={() => setIsInspectorOpen(false)} className="text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors"><X size={16} /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
            <div className="flex flex-col md:flex-row gap-8">
               <div className="w-full md:w-1/2 space-y-6">
                 <div className={cn("w-full rounded-xl overflow-hidden bg-black border border-white/5 relative shadow-lg", selectedItem.type === 'component' ? "aspect-video" : "aspect-square")}>
                   <img src={inspectorData.imageSrc} className="w-full h-full object-cover opacity-90" alt="" />
                 </div>
                 <div>
                   <h3 className="text-2xl font-bold text-white mb-2">{inspectorData.label || inspectorData.name}</h3>
                   <p className="text-sm text-zinc-400 leading-relaxed">{inspectorData.description || inspectorData.desc}</p>
                 </div>
               </div>
               
               <div className="w-full md:w-1/2 space-y-6">
                  {selectedItem.type === 'component' ? (
                    <div className="bg-[#181818] border border-white/5 p-5 rounded-xl space-y-4 shadow-inner font-mono text-xs text-zinc-400">
                       <h4 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2 font-sans flex items-center gap-2"><Code2 size={14}/> Dependencies</h4>
                       <p>{`> React 18+ / Next.js`}</p><p>{`> Tailwind CSS`}</p><p>{`> Framer Motion`}</p>
                       <p className="text-emerald-400 mt-4 border-t border-white/5 pt-4">{`// 100% Modifiable Source Code included in payload.`}</p>
                    </div>
                  ) : (
                    <div className="bg-[#181818] border border-white/5 p-5 rounded-xl space-y-4 shadow-inner">
                      <h4 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2">
                        {selectedItem.type === 'playbook' ? 'Curriculum Includes' : 'Includes'}
                      </h4>
                      <ul className="space-y-3">
                        {inspectorData.features?.map((feat: string, i: number) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                             <CheckCircle2 size={16} className={cn("shrink-0 mt-0.5", selectedItem.type === 'playbook' ? inspectorData.textColor : "text-emerald-500")} /> {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {!isOwned && selectedItem.type === 'template' && inspectorData.addons && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-white flex justify-between uppercase tracking-widest border-b border-white/5 pb-2">
                        Premium Addons <span className="text-[9px] text-zinc-500 font-mono">Optional</span>
                      </h4>
                      <div className="space-y-2">
                        {inspectorData.addons.map((addon: any) => {
                          const isSelected = activeAddons.has(addon.id);
                          return (
                            <div key={addon.id} onClick={() => toggleAddon(addon.id)} className={cn("p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between group", isSelected ? "bg-zinc-800 border-zinc-500" : "bg-[#181818] border-transparent hover:border-zinc-700")}>
                              <div>
                                <div className={cn("text-sm font-bold transition-colors", isSelected ? "text-white" : "text-zinc-300")}>{addon.name}</div>
                                <div className="text-[10px] font-mono text-emerald-400 mt-0.5">+₹{addon.price.toLocaleString()}</div>
                              </div>
                              <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center transition-all", isSelected ? "bg-white border-white text-black" : "border-zinc-600")}>
                                {isSelected && <CheckCircle2 size={12} strokeWidth={4} />}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Warning inside inspector if base website is required */}
                  {!isOwned && !hasBaseWebsite && (selectedItem.type === 'component' || selectedItem.type === 'playbook') && (
                     <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl">
                       <p className="text-[10px] font-mono text-orange-400 uppercase tracking-widest leading-relaxed">
                         <AlertTriangle size={12} className="inline mr-1 -mt-0.5"/> Base framework required (+₹499). You will select it at checkout.
                       </p>
                     </div>
                  )}
               </div>
            </div>
          </div>

          {/* DYNAMIC FOOTER based on Ownership */}
          {isOwned ? (
            <div className="p-6 border-t border-white/5 bg-[#121212] flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
               <div>
                 <div className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest mb-1 flex items-center gap-1.5"><CheckCircle2 size={14}/> Asset Owned</div>
                 <div className="text-xl font-bold text-white">Ready for Deployment</div>
               </div>
               <Button onClick={() => { setIsInspectorOpen(false); switchView('PROJECTS'); }} className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold uppercase tracking-widest text-xs h-14 px-10 rounded-xl transition-all shadow-lg hover:shadow-xl">
                 Manage in Projects
               </Button>
            </div>
          ) : (
            <div className="p-6 border-t border-white/5 bg-[#121212] flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
               <div>
                 <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Total Payload</div>
                 <div className="text-3xl font-black text-white">₹{inspectorTotal.toLocaleString()}</div>
               </div>
               <Button onClick={handleOpenCheckout} className="w-full sm:w-auto bg-white text-black hover:bg-zinc-200 font-bold uppercase tracking-widest text-xs h-14 px-10 rounded-xl transition-all shadow-lg hover:shadow-xl">
                 Proceed to Checkout
               </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // --- DATA RESOLUTION FOR CHECKOUT QR ---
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

  if (loading || booting) return <div className="flex h-screen items-center justify-center bg-black font-mono text-zinc-500 text-xs tracking-widest uppercase"><Loader2 className="mr-3 h-5 w-5 animate-spin" /> Core Loading...</div>;

  return (
    <main className="flex h-screen bg-black text-zinc-400 font-sans overflow-hidden selection:bg-zinc-700 selection:text-white">
      
      {/* ─── LEFT SIDEBAR (NAV MATRIX) ─── */}
      <aside className="w-[280px] flex-col gap-2 p-2 shrink-0 hidden md:flex z-10 bg-black border-r border-white/5">
        <div className="bg-[#121212] rounded-xl p-5 flex flex-col gap-5 border border-zinc-800/50 mb-2">
          <div className="flex items-center gap-4 text-zinc-100 font-bold cursor-default"><LayoutGrid size={24} className="text-emerald-500" /> <span>Loyalties Core</span></div>
        </div>

        <div className="bg-[#121212] rounded-xl p-3 flex-1 overflow-y-auto flex flex-col border border-zinc-800/50 custom-scrollbar">
          <div className="space-y-1 mb-6">
            <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-zinc-600 mb-2">Discovery</div>
            <button onClick={() => switchView('HOME')} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all", activeView === 'HOME' ? "bg-[#181818] text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><Home size={18}/> Web Apps & Growth</button>
            <button onClick={() => switchView('COMPONENTS')} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all", activeView === 'COMPONENTS' ? "bg-[#181818] text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><Component size={18}/> UI Library</button>
            <button onClick={() => switchView('PLAYBOOKS')} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all", activeView === 'PLAYBOOKS' ? "bg-[#181818] text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><BookOpen size={18}/> Strategy Playbooks</button>
          </div>

          <div className="space-y-1 mb-6">
             <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-zinc-600 mb-2">Management</div>
             <button onClick={() => switchView('PROJECTS')} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all", activeView === 'PROJECTS' ? "bg-[#181818] text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><FolderGit2 size={18}/> My Projects</button>
             <button onClick={() => switchView('ADVISOR')} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all", activeView === 'ADVISOR' ? "bg-[#181818] text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><MessageSquare size={18}/> Support Chat</button>
          </div>

          <div className="mt-auto space-y-1 border-t border-white/5 pt-4">
             {isAdmin && <Link href="/overseer" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all text-orange-500/80 hover:text-orange-500 hover:bg-orange-500/10"><Terminal size={18}/> Root_Access</Link>}
             <button onClick={() => switchView('SETTINGS')} className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all", activeView === 'SETTINGS' ? "bg-[#181818] text-white shadow-sm" : "hover:text-white hover:bg-white/5")}><User size={18}/> System Settings</button>
             <button onClick={() => signOut(auth)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all text-red-500/80 hover:text-red-500 hover:bg-red-500/10"><LogOut size={18}/> Disconnect</button>
          </div>
        </div>
      </aside>

      {/* ─── CENTER CONSOLE ─── */}
      <section className={cn("flex-1 flex flex-col min-w-0 bg-gradient-to-b from-zinc-800/20 to-[#121212] rounded-xl my-2 mr-2 overflow-y-auto relative scroll-smooth custom-scrollbar transition-all duration-500 border border-zinc-800/50")}>
        <header className="sticky top-0 z-30 px-6 py-4 flex justify-between items-center bg-[#050505]/90 backdrop-blur-md border-b border-white/5">
          <div className="font-bold text-white text-lg tracking-tight">
            {activeView === 'HOME' && "Discovery Vault"}
            {activeView === 'COMPONENTS' && "UI Component Library"}
            {activeView === 'PLAYBOOKS' && "Strategy Playbooks"}
            {activeView === 'PROJECTS' && "My Projects"}
            {activeView === 'SETTINGS' && "System Settings"}
            {activeView === 'ADVISOR' && "Profile & Support"}
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-black border border-zinc-800 rounded-full">
                <Users size={12} className="text-zinc-500" />
                <span className="font-mono text-[10px] text-zinc-400 tracking-wider">{liveViewers.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 bg-black border border-zinc-800 rounded-full">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="font-mono text-[10px] text-zinc-300 uppercase">Sys_Live</span>
             </div>
             <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center text-white font-bold border border-zinc-600 uppercase shadow-inner">{userData?.username?.charAt(0) || "U"}</div>
          </div>
        </header>

        {/* The pb-40 prevents overlap with the fixed 90px footer */}
        <div className="p-6 md:p-10 pb-40">
           {activeView === 'HOME' && renderHome()}
           {activeView === 'COMPONENTS' && <UILibrary onInspect={(id) => openInspector(id, 'component')} selectedItemId={selectedItem?.type === 'component' ? selectedItem.id : null} />}
           {activeView === 'PLAYBOOKS' && renderPlaybooks()}
           {activeView === 'PROJECTS' && renderProjects()}
           {activeView === 'ADVISOR' && renderAdvisor()}
           {activeView === 'SETTINGS' && renderSettings()}
        </div>
      </section>

      {/* ─── MODALS ─── */}
      {renderAppInspectorModal()}

      {/* ─── CHECKOUT QR MODAL WITH BUNDLING ─── */}
      {checkoutItem && checkoutData && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-lg bg-[#121212] border border-zinc-700 rounded-2xl flex flex-col shadow-2xl overflow-hidden max-h-[90dvh] relative">
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center shrink-0 bg-[#181818]">
              <div className="font-mono text-sm uppercase text-white flex items-center gap-3 tracking-widest">
                 {showQR ? <QrCode className="text-zinc-400" size={16} /> : <ShieldCheck className="text-zinc-400" size={16} />}
                 <span>{showQR ? "Payment Gateway" : "Secure Handshake"}</span>
              </div>
              <button onClick={() => setCheckoutItem(null)} className="text-zinc-500 hover:text-white transition-colors bg-zinc-800 p-1.5 rounded-full"><X size={16}/></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
               {!showQR ? (
                 <div className="space-y-8">
                   <div className="space-y-4">
                     <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                       <span>Selected Asset</span>
                       {checkoutItem.type === 'template' && <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 ml-2">LAUNCH PRICE</span>}
                     </div>
                     <div className="bg-black border border-zinc-800 p-4 rounded-xl flex items-center gap-4 shadow-inner">
                       <div className={cn("relative rounded-lg overflow-hidden shrink-0 border border-zinc-700 bg-[#121212]", checkoutItem.type === 'component' ? "w-24 h-16" : "w-16 h-16")}>
                         <img src={checkoutData.imageSrc} alt={checkoutData.label || checkoutData.name} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                       </div>
                       <div className="flex-1 overflow-hidden">
                         <div className="font-medium text-lg text-white leading-tight truncate">{checkoutData.label || checkoutData.name}</div>
                         <div className="font-mono text-[10px] text-zinc-500 mt-1 uppercase tracking-wider">{checkoutItem.type}</div>
                       </div>
                       <div className="text-right font-mono">
                         {checkoutItem.type === 'template' && <div className="text-[10px] text-zinc-600 line-through">₹{checkoutData.basePrice.toLocaleString()}</div>}
                         <div className="font-medium text-xl text-white">₹{checkoutItem.type === 'template' ? 499 : checkoutItem.type === 'playbook' ? checkoutData.priceINR : checkoutData.price.toLocaleString()}</div>
                       </div>
                     </div>
                   </div>
                   
                   {/* DYNAMIC BUNDLING FOR NON-BASE ITEMS */}
                   {!hasBaseWebsite && (checkoutItem.type === 'component' || checkoutItem.type === 'playbook') && (
                      <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                         <div className="font-mono text-[10px] text-orange-500 uppercase tracking-widest flex items-center gap-2">
                           <AlertTriangle size={12}/> Core Architecture Required
                         </div>
                         <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl">
                           <p className="text-xs text-orange-400 mb-4 leading-relaxed">
                             You cannot inject components or deploy playbooks without a base website. Select a base framework to bundle with this asset (+₹499).
                           </p>
                           <select 
                             value={bundledTemplateId || ""}
                             onChange={(e) => setBundledTemplateId(e.target.value)}
                             className="w-full bg-[#121212] border border-orange-500/30 text-white text-xs p-3 rounded-lg outline-none focus:border-orange-500"
                           >
                             <option value="">Select Base Framework...</option>
                             {Object.entries(NICHE_DATA).map(([id, n]: [string, any]) => (
                               <option key={id} value={id}>{n.label}</option>
                             ))}
                           </select>
                         </div>
                      </div>
                   )}

                   {/* TEMPLATE ADDONS */}
                   {checkoutItem.type === 'template' && activeAddons.size > 0 && (
                     <div className="space-y-4">
                       <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest"><span>Selected Addons</span></div>
                       <div className="grid grid-cols-1 gap-2">
                         {Array.from(activeAddons).map((addonId) => {
                           const addon = checkoutData.addons.find((a:any) => a.id === addonId);
                           return addon ? (
                             <div key={addon.id} className="p-4 border border-zinc-700 bg-zinc-800/50 rounded-lg flex items-center justify-between font-mono">
                               <div className="text-xs uppercase tracking-wide text-white">{addon.name}</div>
                               <div className="text-xs text-emerald-400">+₹{addon.price.toLocaleString()}</div>
                             </div>
                           ) : null;
                         })}
                       </div>
                     </div>
                   )}

                   {/* MICRO-ADDONS UPSELL ROW (Only for Templates) */}
                   {checkoutItem.type === 'template' && (
                     <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                       <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                         <PlusCircle size={12}/> Optional UI Injections
                       </div>
                       <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-4 snap-x">
                          {UI_COMPONENTS.map(comp => {
                            const isSelected = activeMicroAddons.has(comp.id);
                            return (
                              <div key={comp.id} onClick={() => toggleMicroAddon(comp.id)} className={cn("snap-start shrink-0 w-40 rounded-xl border p-2 cursor-pointer transition-all", isSelected ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-800 bg-[#181818] hover:border-zinc-600")}>
                                 <div className="w-full aspect-video bg-black rounded-lg overflow-hidden mb-2 relative">
                                   <img src={comp.imageSrc} className="w-full h-full object-cover opacity-80" />
                                   {isSelected && <div className="absolute inset-0 flex items-center justify-center bg-emerald-500/20 backdrop-blur-sm"><CheckCircle2 className="text-emerald-400" /></div>}
                                 </div>
                                 <div className="text-[10px] font-bold text-white truncate">{comp.name}</div>
                                 <div className="text-[9px] font-mono text-emerald-400 mt-1">+₹{comp.price}</div>
                              </div>
                            )
                          })}
                       </div>
                     </div>
                   )}

                   {/* PLAYBOOK UPSELL (Only for Playbooks) */}
                   {checkoutItem.type === 'playbook' && checkoutData.upsellItem && (
                      <div className="bg-[#181818] border border-zinc-800 p-4 rounded-xl shadow-inner mt-6">
                         <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-1 flex items-center gap-2"><CheckCircle2 size={12}/> Includes Bonus Module</div>
                         <div className="text-sm font-bold text-white">{checkoutData.upsellItem}</div>
                      </div>
                   )}

                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center py-4 animate-in fade-in zoom-in-95">
                   <div className="flex gap-3 mb-6 font-mono">
                     <span className="text-[10px] text-zinc-400 border border-zinc-700 bg-zinc-800 px-3 py-1.5 rounded-full">GPay</span>
                     <span className="text-[10px] text-zinc-400 border border-zinc-700 bg-zinc-800 px-3 py-1.5 rounded-full">PhonePe</span>
                     <span className="text-[10px] text-zinc-400 border border-zinc-700 bg-zinc-800 px-3 py-1.5 rounded-full">Paytm</span>
                   </div>
                   <div className="bg-white p-3 mx-auto w-fit mb-6 rounded-2xl border-4 border-zinc-800 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="UPI QR" className="w-48 h-48 sm:w-56 sm:h-56" />
                   </div>
                   <div className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-2 flex items-center gap-1.5"><LockIcon size={12}/> Encrypted Channel</div>
                   <div className="text-4xl font-mono text-white mb-6 tracking-tight">₹{totalINR.toLocaleString()}</div>
                   <p className="text-xs font-medium text-zinc-500 text-center max-w-xs leading-relaxed">Scan with UPI to finalize transfer.</p>
                 </div>
               )}
            </div>

            <div className="p-6 bg-[#181818] border-t border-zinc-800 shrink-0">
               {!showQR ? (
                 <>
                   <div className="flex justify-between items-end mb-6 font-mono">
                     <div className="text-[9px] text-zinc-500 uppercase tracking-widest">Total Payble Amount</div>
                     <div className="text-2xl text-white leading-none">₹{totalINR.toLocaleString()}</div>
                   </div>
                   <Button onClick={handleGenerateInvoice} disabled={!isCheckoutValid()} className="w-full h-14 bg-white text-black hover:bg-zinc-200 font-bold tracking-widest uppercase rounded-xl transition-all text-xs shadow-lg disabled:opacity-50 disabled:bg-zinc-700 disabled:text-zinc-500 disabled:shadow-none">
                     INITIATE TRANSFER
                   </Button>
                 </>
               ) : (
                 <Button onClick={handleConfirmPayment} className="w-full h-14 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-400 font-bold tracking-widest uppercase rounded-xl transition-all flex items-center justify-center gap-2 text-xs">
                   <CheckCircle2 size={16} /> FUNDS DEPOSITED
                 </Button>
               )}
            </div>
          </div>
        </div>
      )}

      {/* ─── BOTTOM "NOW PLAYING" STATUS BAR ─── */}
      <footer className="fixed bottom-0 left-0 right-0 h-[90px] bg-black border-t border-zinc-800 px-4 flex items-center justify-between z-40">
        <div className="flex items-center gap-4 w-[30%] min-w-[200px]">
          {activeContextData ? (
             <>
               <div className={cn("bg-zinc-900 rounded-md overflow-hidden relative border border-white/5 shadow-md", activeContextType === 'component' ? "w-20 h-14" : "w-14 h-14")}>
                 <img src={activeContextData.imageSrc} alt="" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
               </div>
               <div className="overflow-hidden">
                 <p className="text-sm font-bold text-white truncate">{activeContextData.label || activeContextData.name}</p>
                 <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1">
                   {isLive && activeContextType !== 'component' && activeContextType !== 'playbook' ? <span className="text-emerald-500">Live Node</span> : activeContextType === 'component' ? 'UI Component' : activeContextType === 'playbook' ? 'Playbook' : 'Building'}
                 </p>
               </div>
             </>
          ) : ( <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">No Active Deployments</div> )}
        </div>

        <div className="hidden md:flex flex-col items-center gap-2 w-[40%] max-w-md">
           <div className="flex items-center gap-4 text-zinc-400"><span className="text-[9px] font-bold uppercase tracking-widest bg-zinc-900 px-3 py-1 rounded-full text-zinc-500 border border-zinc-800">Network Telemetry</span></div>
           <div className="w-full flex items-center gap-2 text-xs text-zinc-500 font-mono"><Activity size={14} className="text-emerald-500" /><div className="flex-1 h-1 bg-zinc-800 rounded-full relative overflow-hidden"><div className="absolute top-0 left-0 h-full w-full bg-emerald-500/50 rounded-full animate-pulse" /></div><span>Optimal</span></div>
        </div>

        <div className="flex items-center justify-end gap-4 w-[30%] min-w-[200px]">
          {isLive && activeContextType !== 'component' && activeContextType !== 'playbook' && <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white text-zinc-400 transition-colors p-2" title="Open Site"><ExternalLink size={18} /></a>}
        </div>
      </footer>
    </main>
  );
}