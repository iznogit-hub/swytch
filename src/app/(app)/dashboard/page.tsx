"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { 
  Terminal, ShieldCheck, Cpu, Share2, Video, Radio,
  AlertTriangle, Lock, Database, ShoppingCart, Layers, 
  Gamepad2, Link as LinkIcon, Target, Megaphone,
  QrCode, Zap, MessageSquare, Send, Loader2, CheckCircle2,
  Smartphone, Coins
} from "lucide-react";
import PlayerStatusCard from "@/components/ui/player-status-card";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { doc, updateDoc, increment, arrayUnion } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { HackerText } from "@/components/ui/hacker-text";

// --- SYSTEM DATA ---
const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties_Network" };
const CR_TO_INR_RATE = 100; 
const DEPLOYMENT_DURATION = 48 * 60 * 60 * 1000;

const WEB_UPGRADES = [
  { id: "upg_ecommerce", name: "E-Commerce Engine", desc: "Full Store + Stripe Integration", icon: ShoppingCart, cost: 20 },
  { id: "upg_portal", name: "Member Portal", desc: "Paywalls & User Authentication", icon: Layers, cost: 25 },
  { id: "upg_web3", name: "Web3 Protocol", desc: "Wallet Logins + Smart Contracts", icon: LinkIcon, cost: 45 },
  { id: "upg_unity", name: "Unity WebGL", desc: "Immersive 3D Graphics Integration", icon: Gamepad2, cost: 60 },
];

// === DETAILED MARKETING PROTOCOLS ===
const MARKETING_PROTOCOL = [
  { 
    id: "mkt_pr_std", 
    name: "Standard PR Wire", 
    desc: "Establish base authority across the digital landscape.", 
    icon: Share2, 
    cost: 15,
    deliverables: ["Press release written by our copywriters", "Syndicated to 50+ mid-tier news sites", "Guaranteed Google News indexing", "Provides strong foundational SEO backlinks"],
    stats: { velocity: 40, authority: 50, longevity: 90 }
  },
  { 
    id: "mkt_surge", 
    name: "Influencer Micro-Surge", 
    desc: "A concentrated burst of targeted social traffic.", 
    icon: Target, 
    cost: 25,
    deliverables: ["Identified 3-5 niche-specific creators", "Coordinated shoutouts on IG / X", "Direct link-in-bio routing to your platform", "Est. 10k-25k authentic impressions"],
    stats: { velocity: 95, authority: 40, longevity: 20 }
  },
  { 
    id: "mkt_pr_prem", 
    name: "Premium Global PR", 
    desc: "Top-tier financial and tech publication dominance.", 
    icon: Radio, 
    cost: 35,
    deliverables: ["Feature on Yahoo Finance & Bloomberg terminals", "Distribution via AccessWire UK / US networks", "Massive trust signal for investors/clients", "Permanent high-DA SEO injection"],
    stats: { velocity: 60, authority: 100, longevity: 100 }
  },
  { 
    id: "mkt_ads", 
    name: "Performance Ad Engine", 
    desc: "1 Month of managed, high-conversion ad buying.", 
    icon: Megaphone, 
    cost: 40,
    deliverables: ["Custom ad creatives (Video & Static)", "Meta (FB/IG) or Google Search deployment", "A/B testing of target demographics", "Pixel integration & conversion tracking"],
    stats: { velocity: 85, authority: 30, longevity: 60 }
  },
];

const BRAND_PALETTES = [
  { id: "neon_cyan", label: "Neon Cyan", hex: "#06b6d4" },
  { id: "matrix_green", label: "Matrix Green", hex: "#22c55e" },
  { id: "alert_red", label: "Alert Red", hex: "#ef4444" },
  { id: "wealth_gold", label: "Wealth Gold", hex: "#eab308" },
  { id: "web3_purple", label: "Deep Purple", hex: "#a855f7" },
  { id: "trust_blue", label: "Trust Blue", hex: "#3b82f6" },
  { id: "cyber_pink", label: "Cyber Pink", hex: "#ec4899" },
  { id: "minimal_white", label: "Minimal White", hex: "#ffffff" },
];

const VISION_STAGES = [
  { id: "vision_ai", title: "AI INTEGRATION", desc: "Smart automation layer", src: "/videos/vision/ai-integration.mp4" },
  { id: "vision_analytics", title: "ANALYTICS HUB", desc: "Real-time data insights", src: "/videos/vision/analytics.mp4" },
  { id: "vision_scalability", title: "SCALABILITY", desc: "Enterprise-grade infrastructure", src: "/videos/vision/scalability.mp4" },
  { id: "vision_security", title: "SECURITY CORE", desc: "Military-grade protection", src: "/videos/vision/security.mp4" },
];

const FREE_TEMPLATES = [
  { id: "tech-empire", title: "TECH EMPIRE", desc: "Sleek SaaS dashboard style", src: "/videos/templates/tech-empire.mp4", suggestedName: "NexusForge", suggestedMission: "Building the next generation of enterprise tools." },
  { id: "fashion-realm", title: "FASHION REALM", desc: "Luxury e-commerce aesthetic", src: "/videos/templates/fashion-realm.mp4", suggestedName: "Vesper Atelier", suggestedMission: "Timeless style meets tomorrow's trends." },
  { id: "web3-vault", title: "WEB3 VAULT", desc: "Dark crypto / NFT vibe", src: "/videos/templates/web3-vault.mp4", suggestedName: "Aether Protocol", suggestedMission: "Decentralized ownership for creators." },
  { id: "fitness-forge", title: "FITNESS FORGE", desc: "High-energy coaching platform", src: "/videos/templates/fitness-forge.mp4", suggestedName: "IronPulse", suggestedMission: "Transform bodies. Build legends." },
];

export default function Dashboard() {
  const { user, userData, loading, updateDeployment, commitFeedback } = useAuth();
  const { play } = useSfx();
  const [booting, setBooting] = useState(true);
  const [hasSynced, setHasSynced] = useState(false);

  const credits = userData?.wallet?.credits ?? 0;

  // --- PIPELINE STATE ---
  const [brandData, setBrandData] = useState({ name: "", mission: "", colors: "" });
  const [isBrandLocked, setIsBrandLocked] = useState(false);
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([]);
  const [selectedMarketing, setSelectedMarketing] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  // --- FEEDBACK & DEPLOYMENT STATE ---
  const [feedback, setFeedback] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "pending_verification" | "verified">("idle");
  const [deployProgress, setDeployProgress] = useState(0);

  // --- COUNTDOWN STATE ---
  const [deploymentStartTime, setDeploymentStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (userData?.deployment && !hasSynced) {
      const dep = userData.deployment as any;
      if (dep.brandData?.name) {
        setBrandData(dep.brandData);
        setIsBrandLocked(true);
      }
      if (dep.selectedUpgrades) setSelectedUpgrades(dep.selectedUpgrades);
      if (dep.selectedMarketing) setSelectedMarketing(dep.selectedMarketing);
      if (dep.paymentStatus) setPaymentStatus(dep.paymentStatus);
      if (dep.startTime) {
        setDeploymentStartTime(dep.startTime);
        setDeployProgress(100);
      }
      setHasSynced(true);
    }
  }, [userData, hasSynced]);

  useEffect(() => {
    if (!deploymentStartTime) return;
    const interval = setInterval(() => {
      const elapsed = Date.now() - deploymentStartTime;
      const remaining = Math.max(0, DEPLOYMENT_DURATION - elapsed);
      setTimeLeft(remaining);
    }, 1000);
    return () => clearInterval(interval);
  }, [deploymentStartTime]);

  const totalCredits = selectedUpgrades.reduce((sum, id) => sum + (WEB_UPGRADES.find(u => u.id === id)?.cost || 0), 0) +
                       selectedMarketing.reduce((sum, id) => sum + (MARKETING_PROTOCOL.find(m => m.id === id)?.cost || 0), 0);
  const totalINR = totalCredits * CR_TO_INR_RATE;
  
  const hasMinimumOrder = totalCredits >= 15;
  const isReadyToDeploy = isBrandLocked && hasMinimumOrder;

  const handleLockBrand = async () => {
    const data = { name: brandData.name, mission: brandData.mission, colors: brandData.colors };
    play("success");
    setIsBrandLocked(true);
    await updateDeployment({ brandData: data, paymentStatus: "idle" });
    toast.success("INTEL_LOCKED", { description: "Core directives secured." });
  };

  const toggleSelection = (id: string, type: "upgrade" | "marketing") => {
    play("hover");
    if (type === "upgrade") {
      setSelectedUpgrades(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    } else {
      setSelectedMarketing(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    }
  };

  // --- NEW: Post-Deployment Instant Purchase using Wallet Credits ---
  const handleAdditionalPurchase = async (item: any) => {
    if (!user) return;
    if (credits < item.cost) {
      play("error");
      toast.error("INSUFFICIENT CREDITS", { description: "Load your wallet in the Market to execute." });
      return;
    }
    if (!confirm(`AUTHORIZE ${item.cost} CR FOR ${item.name}?`)) return;

    play("kaching");
    try {
      await updateDoc(doc(db, "users", user.uid), {
        "wallet.credits": increment(-item.cost),
        "deployment.selectedMarketing": arrayUnion(item.id)
      });
      setSelectedMarketing(prev => [...prev, item.id]);
      toast.success(`PAYLOAD AUTHORIZED: ${item.name}`);
      play("success");
    } catch (e) {
      toast.error("UPLINK FAILED");
    }
  };

  const handleSelectTemplate = (template: typeof FREE_TEMPLATES[0]) => {
    play("success");
    setSelectedTemplate(template.id);
    setBrandData({ name: template.suggestedName, mission: template.suggestedMission, colors: "#06b6d4" });
    toast.success("TEMPLATE SELECTED", { description: `${template.title} foundation loaded.` });
  };

  const handleInitiateDeployment = () => {
    play("click");
    setShowQR(true); 
  };

  const handleConfirmPayment = async () => {
    play("success");
    setShowQR(false);
    setPaymentStatus("pending_verification");
    const now = Date.now();
    setDeploymentStartTime(now);
    
    await updateDeployment({
      selectedUpgrades,
      selectedMarketing,
      paymentStatus: "pending_verification",
      startTime: now,
    });

    let prog = 0;
    const interval = setInterval(() => {
      prog += 5;
      setDeployProgress(prog);
      if (prog >= 100) { clearInterval(interval); play("success"); }
    }, 150);
  };

  const handleSubmitFeedback = async () => {
    if (!feedback.trim()) return;
    setIsSubmittingFeedback(true);
    play("click");
    try {
      await commitFeedback(feedback);
      setFeedback("");
      play("success");
      toast.success("DISPATCH_SUCCESS", { description: "Intel transmitted to HQ." });
    } catch (e) {
      toast.error("TRANSMISSION_FAILED");
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  const formatTimeLeft = (ms: number) => {
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return `${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`;
  };

  const progressPercent = deploymentStartTime 
    ? Math.min(100, ((DEPLOYMENT_DURATION - timeLeft) / DEPLOYMENT_DURATION) * 100)
    : 0;

  if (loading || booting) return <div className="flex h-[60vh] items-center justify-center font-mono text-cyan-500 text-sm animate-pulse"><Terminal className="mr-2 h-4 w-4" /> INITIALIZING_WORKSPACE...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 animate-fade-in font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* 📡 HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4 border-b border-cyan-900/50 pb-6 relative">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,255,255,0.05),transparent)] pointer-events-none" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white font-orbitron glitch-text">Command Center</h1>
          <p className="text-cyan-500 font-mono text-xs uppercase tracking-widest mt-2 flex items-center gap-2"><ShieldCheck size={14} /> Operative: {userData?.username || "GUEST"}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* 🛡️ LEFT COLUMN */}
        <div className="xl:col-span-4 space-y-6">
          <PlayerStatusCard userData={userData} />

          <div className="bg-black border border-cyan-900/50 p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-600" />
            <h3 className="font-bold uppercase tracking-widest text-xs text-white mb-4 font-mono border-b border-white/10 pb-2">Deployment Pipeline</h3>
            <div className="space-y-4 font-mono text-xs">
               <div className={cn("flex items-center justify-between", isBrandLocked ? "text-green-400" : "text-cyan-500")}><span className="flex items-center gap-2">{isBrandLocked ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />} 01. Brand Intel</span><span>{isBrandLocked ? "LOCKED" : "REQUIRED"}</span></div>
               <div className={cn("flex items-center justify-between", hasMinimumOrder ? "text-green-400" : "text-yellow-500")}><span className="flex items-center gap-2">{hasMinimumOrder ? <CheckCircle2 size={14} /> : <Zap size={14} />} 02. Payload Check</span><span>{hasMinimumOrder ? "VERIFIED" : "MIN 15 CR"}</span></div>
            </div>
            
            {/* Show cart total only before payment */}
            {paymentStatus === "idle" && (
              <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-[10px] text-neutral-500 font-mono uppercase">Total Required:</span>
                  <div className="text-right">
                    <div className="font-black text-xl text-cyan-400 leading-none">{totalCredits} CR</div>
                    <div className="text-[10px] font-mono text-neutral-500 mt-1">Est. ₹{totalINR.toLocaleString()}</div>
                  </div>
              </div>
            )}
          </div>

          <div className="bg-neutral-950 border border-white/10 p-6 relative overflow-hidden">
            <h3 className="font-bold uppercase tracking-widest text-xs text-neutral-400 mb-4 font-mono flex items-center gap-2">
              <MessageSquare size={14} /> Support_Terminal
            </h3>
            <textarea 
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Request custom changes or drop branding links here..."
              className="w-full bg-black border border-white/5 p-3 text-xs font-mono text-white focus:border-cyan-500 outline-none h-32 resize-none"
            />
            <Button onClick={handleSubmitFeedback} disabled={isSubmittingFeedback || !feedback.trim()} className="w-full mt-4 bg-white text-black hover:bg-cyan-400 font-bold uppercase tracking-widest text-[10px] h-10 rounded-none">
              {isSubmittingFeedback ? <Loader2 className="animate-spin" size={14} /> : <><Send size={14} className="mr-2"/> Dispatch Message</>}
            </Button>
          </div>
        </div>

        {/* 🚀 RIGHT COLUMN: BUILD ENGINE */}
        <div className="xl:col-span-8 space-y-8">
          
          {/* PHASE 1: BRAND DOSSIER */}
          <div className={cn("bg-black border transition-all", isBrandLocked ? "border-green-500/30" : "border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.1)]")}>
            <div className={cn("border-b px-6 py-3 flex items-center justify-between", isBrandLocked ? "bg-green-950/20" : "bg-cyan-950/20")}>
               <div className="flex items-center gap-3"><Database className={cn("w-5 h-5", isBrandLocked ? "text-green-500" : "text-cyan-500")} /><span className="font-mono text-xs uppercase tracking-widest">PHASE_01 // Core Directives</span></div>
               {isBrandLocked && <button onClick={() => setIsBrandLocked(false)} className="text-[10px] font-mono text-cyan-500 underline uppercase hover:text-cyan-300">Edit_Intel</button>}
            </div>
            
            <div className="p-6 md:p-8">
              {isBrandLocked ? (
                 <div className="flex items-center gap-4">
                    <div className="w-4 h-4 rounded-full border border-white/20 shadow-[0_0_10px_currentColor]" style={{ backgroundColor: brandData.colors, color: brandData.colors }} />
                    <div className="text-xl font-bold text-white uppercase tracking-wider">{brandData.name}</div>
                 </div>
              ) : (
                <div className="space-y-10">

                  {/* VISION STAGES */}
                  <div>
                    <h4 className="font-mono text-xs text-purple-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Video size={14} /> VISION STAGES // WATCH BRIEFINGS
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {VISION_STAGES.map((stage) => (
                        <div key={stage.id} className="group bg-neutral-950 border border-white/10 overflow-hidden transition-all hover:border-purple-500/50">
                          <div className="relative aspect-video bg-black">
                            <video src={stage.src} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-75 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80 pointer-events-none" />
                          </div>
                          <div className="p-4">
                            <div className="font-bold text-[10px] uppercase tracking-widest text-purple-400">{stage.title}</div>
                            <div className="text-[9px] text-neutral-400 font-mono mt-1 leading-tight">{stage.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* FREE WEBSITE TEMPLATES */}
                  <div>
                    <h4 className="font-mono text-xs text-emerald-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <ShieldCheck size={14} /> PHASE_00 // FREE FOUNDATION
                    </h4>
                    <p className="text-xs font-mono text-neutral-400 mb-6 max-w-md">
                      Your premium Next.js website is 100% free. Just pick a foundation style below — we build the rest.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {FREE_TEMPLATES.map((tmpl) => {
                        const isSelected = selectedTemplate === tmpl.id;
                        return (
                          <div 
                            key={tmpl.id}
                            onClick={() => handleSelectTemplate(tmpl)}
                            className={cn(
                              "group relative h-40 md:h-48 cursor-pointer overflow-hidden rounded-xl border transition-all duration-300",
                              isSelected ? "border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)] ring-2 ring-emerald-500" : "border-white/10 hover:border-emerald-500/50"
                            )}
                          >
                            <video src={tmpl.src} autoPlay loop muted playsInline className={cn("absolute inset-0 w-full h-full object-cover z-0 pointer-events-none transition-all duration-700", isSelected ? "opacity-90 scale-105" : "opacity-40 group-hover:opacity-70 group-hover:scale-105 grayscale group-hover:grayscale-0")} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />
                            {isSelected && (<div className="absolute top-4 right-4 z-30 bg-emerald-500 text-black text-[10px] font-black px-3 py-1 rounded-sm tracking-widest shadow-lg">SELECTED</div>)}
                            
                            <div className="relative z-20 p-5 h-full flex flex-col justify-end">
                              <div className="font-black uppercase text-lg text-white drop-shadow-md">{tmpl.title}</div>
                              <div className="text-[11px] text-emerald-300 font-mono mt-1 drop-shadow-md">{tmpl.desc}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* FORM INPUTS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-neutral-950 p-6 border border-white/5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Project Name</label>
                      <input type="text" value={brandData.name} onChange={(e) => setBrandData({...brandData, name: e.target.value})} placeholder="e.g., Mythos Studios" className="w-full bg-black border border-white/10 p-3 text-white font-mono text-sm focus:border-cyan-500 outline-none rounded-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Color Profile</label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {BRAND_PALETTES.map((p) => (
                          <button key={p.id} onClick={() => setBrandData({...brandData, colors: p.hex})} className={cn("w-8 h-8 rounded-full transition-all border-2", brandData.colors === p.hex ? "border-white scale-110 shadow-[0_0_10px_currentColor]" : "border-transparent opacity-40 hover:opacity-100")} style={{ backgroundColor: p.hex, color: p.hex }} />
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Mission Directive</label>
                      <textarea value={brandData.mission} onChange={(e) => setBrandData({...brandData, mission: e.target.value})} placeholder="e.g., Building a next-gen robot fighter." className="w-full bg-black border border-white/10 p-3 text-white font-mono text-sm focus:border-cyan-500 h-20 outline-none rounded-none resize-none" />
                    </div>
                  </div>

                  <Button onClick={handleLockBrand} disabled={!brandData.name || !brandData.mission || !brandData.colors} className="w-full bg-cyan-600 text-black font-bold uppercase rounded-none h-12 hover:bg-cyan-400 transition-colors">
                    LOCK INTEL & PROCEED
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* PHASE 2 & 3: PRE-DEPLOYMENT SELECTION */}
          {paymentStatus === "idle" && (
            <div className={cn("bg-black border p-6 md:p-8 space-y-12 transition-all relative", !isBrandLocked ? "opacity-30 pointer-events-none grayscale" : "border-cyan-500/30")}>
                {!isBrandLocked && <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-sm"><div className="flex items-center gap-2 text-neutral-400 font-mono text-sm border border-white/10 bg-black px-6 py-3"><Lock size={16} /> AWAITING PHASE_01</div></div>}
                
                {/* UPGRADES */}
                <div>
                  <h4 className="font-mono text-xs text-cyan-500 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-white/5 pb-2"><Cpu size={16} /> PHASE_02 // Architecture Addons</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {WEB_UPGRADES.map((item) => {
                      const selected = selectedUpgrades.includes(item.id);
                      return (<div key={item.id} onClick={() => toggleSelection(item.id, "upgrade")} className={cn("border p-4 flex flex-col gap-4 cursor-pointer rounded-none transition-colors", selected ? "border-cyan-500 bg-cyan-950/20" : "border-white/10 bg-neutral-950 hover:border-white/30")}>
                          <div className="flex items-start gap-3"><item.icon className={selected ? "text-cyan-400" : "text-neutral-500"} size={20} /><div><div className="font-bold text-sm uppercase text-white">{item.name}</div><div className="text-[10px] text-neutral-500 font-mono mt-1">{item.desc}</div></div></div>
                          <div className="flex items-center justify-between pt-4 border-t border-white/5"><span className="font-mono text-xs font-bold text-cyan-400">{item.cost} CR</span>{selected && <CheckCircle2 size={12} className="text-cyan-400"/>}</div>
                      </div>);
                    })}
                  </div>
                </div>
                
                {/* NEW DETAILED MARKETING PAYLOADS (Pre-deployment) */}
                <div>
                  <h4 className="font-mono text-xs text-purple-500 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-white/5 pb-2"><Share2 size={16} /> PHASE_03 // Marketing Payloads</h4>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {MARKETING_PROTOCOL.map((item) => {
                      const selected = selectedMarketing.includes(item.id);
                      return (
                        <div key={item.id} onClick={() => toggleSelection(item.id, "marketing")} className={cn("relative bg-neutral-950 border rounded-2xl overflow-hidden cursor-pointer transition-all flex flex-col group", selected ? "border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.2)]" : "border-white/10 hover:border-purple-500/50")}>
                          
                          <div className="p-6 bg-black flex items-start gap-5 border-b border-white/5">
                            <div className="w-14 h-14 bg-purple-950/30 rounded-xl border border-purple-900/50 flex items-center justify-center shrink-0">
                                <item.icon size={28} className="text-purple-400" />
                            </div>
                            <div>
                              <h3 className="text-xl font-black uppercase text-white">{item.name}</h3>
                              <p className="text-xs font-mono text-neutral-400 mt-1">{item.desc}</p>
                            </div>
                          </div>

                          <div className="p-6 flex-1 grid grid-cols-1 gap-6">
                            <div>
                              <ul className="space-y-3">
                                {item.deliverables.map((task, i) => (
                                  <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                                    <span className="text-xs font-mono text-neutral-300 leading-tight">{task}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-4 bg-black p-4 rounded-xl border border-white/5">
                              <div>
                                <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Traffic Velocity</span><span>{item.stats.velocity}%</span></div>
                                <Progress value={item.stats.velocity} className="h-1 bg-neutral-900 [&>div]:bg-orange-500" />
                              </div>
                              <div>
                                <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Domain Authority</span><span>{item.stats.authority}%</span></div>
                                <Progress value={item.stats.authority} className="h-1 bg-neutral-900 [&>div]:bg-purple-500" />
                              </div>
                              <div>
                                <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Asset Longevity</span><span>{item.stats.longevity}%</span></div>
                                <Progress value={item.stats.longevity} className="h-1 bg-neutral-900 [&>div]:bg-cyan-500" />
                              </div>
                            </div>
                          </div>

                          <div className="p-6 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-3">
                              <Coins size={20} className="text-cyan-500" />
                              <span className="text-3xl font-black text-cyan-400 leading-none">{item.cost}</span>
                            </div>
                            <Button className={cn("px-6 py-6 text-xs font-black uppercase tracking-widest rounded-xl transition-all", selected ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 group-hover:bg-purple-900 group-hover:text-white")}>
                              {selected ? "PAYLOAD SECURED" : "SELECT PAYLOAD"}
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
            </div>
          )}

          {/* PHASE 4: THE DEPLOYMENT CONSOLE & POST-DEPLOYMENT OPERATIONS */}
          {isBrandLocked && (
            deploymentStartTime && paymentStatus === "pending_verification" ? (
              <div className="space-y-8">
                
                {/* 48 HOUR BUILD SEQUENCE RECAP */}
                <div className="bg-black border border-cyan-500/30 p-6 md:p-10 relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.2)] animate-in fade-in zoom-in-95 duration-500">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#06b6d420_0%,transparent_70%)]" />
                  
                  <div className="text-center mb-8 relative z-10">
                    <div className="inline-flex items-center gap-3 bg-cyan-950/50 border border-cyan-500/30 px-6 py-2 rounded-none">
                      <div className="w-3 h-3 bg-cyan-400 animate-pulse rounded-full" />
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">LIVE DEPLOYMENT ACTIVE</span>
                    </div>
                    <h2 className="text-3xl font-black uppercase text-white tracking-widest mt-6 glitch-text">48-HOUR BUILD SEQUENCE</h2>
                    <p className="text-neutral-400 font-mono text-xs mt-2">Admin verification in progress. Monitor live build below.</p>
                  </div>

                  <div className="bg-neutral-950 border border-white/10 p-8 text-center mb-8 relative z-10 shadow-inner">
                    <div className="font-mono text-[10px] text-neutral-500 mb-2 tracking-widest">TIME REMAINING UNTIL AUTO-VERIFICATION WINDOW</div>
                    <div className="text-4xl md:text-6xl font-black text-white tabular-nums tracking-tighter font-orbitron">
                      {formatTimeLeft(timeLeft)}
                    </div>
                  </div>

                  <div className="mb-8 relative z-10">
                    <div className="flex justify-between text-[10px] font-mono text-neutral-500 mb-2">
                      <span>SYSTEM PROGRESS</span>
                      <span>{Math.floor(progressPercent)}% COMPLETE</span>
                    </div>
                    <Progress value={progressPercent} className="h-1 bg-cyan-950/50 [&>div]:bg-cyan-500" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left relative z-10">
                    <div className="bg-black border border-white/10 p-6">
                      <div className="text-cyan-400 text-xs font-mono mb-3">BRAND INTEL LOCKED</div>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border border-white/30" style={{ backgroundColor: brandData.colors }} />
                        <div>
                          <div className="font-bold text-lg text-white">{brandData.name}</div>
                          <div className="text-xs text-neutral-400 line-clamp-2">{brandData.mission}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black border border-white/10 p-6">
                      <div className="text-cyan-400 text-xs font-mono mb-3">INITIAL PAYLOADS QUEUED</div>
                      <div className="text-xs font-mono space-y-1 text-neutral-300">
                        {selectedUpgrades.length > 0 ? <div>↑ {selectedUpgrades.length} ADDONS MODULES</div> : <div>↑ BASE ARCHITECTURE</div>}
                        {selectedMarketing.length > 0 ? <div>→ {selectedMarketing.length} MARKETING PROTOCOLS</div> : <div>→ NO MARKETING BOOST</div>}
                      </div>
                    </div>
                  </div>
                </div>

                {/* === NEW: ONGOING ACTIVE OPERATIONS (BUY MORE WITH CREDITS) === */}
                <div className="pt-8 border-t border-white/10">
                  <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-950/30 border border-purple-500/50 mb-6">
                      <Target size={28} className="text-purple-400 animate-pulse" />
                    </div>
                    <HackerText text="ACTIVE OPERATIONS // DEPLOY ADDITIONAL PAYLOADS" className="text-2xl md:text-3xl font-black text-purple-400 mb-4" />
                    <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest">
                      Amplify your empire instantly. Costs are deducted directly from your wallet balance.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
                    {MARKETING_PROTOCOL.map((item) => {
                       const alreadySecured = selectedMarketing.includes(item.id);
                       return (
                         <div key={`add_${item.id}`} className="bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-purple-500/30 transition-all">
                           
                           <div className="p-6 bg-black flex items-start gap-5 border-b border-white/5">
                             <div className="w-14 h-14 bg-purple-950/30 rounded-xl border border-purple-900/50 flex items-center justify-center shrink-0">
                                 <item.icon size={28} className="text-purple-400" />
                             </div>
                             <div>
                               <h3 className="text-xl font-black uppercase text-white">{item.name}</h3>
                               <p className="text-xs font-mono text-neutral-400 mt-1">{item.desc}</p>
                             </div>
                           </div>

                           <div className="p-6 flex-1 grid grid-cols-1 gap-6">
                             <div>
                               <ul className="space-y-3">
                                 {item.deliverables.map((task, i) => (
                                   <li key={i} className="flex items-start gap-3">
                                     <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                                     <span className="text-xs font-mono text-neutral-300 leading-tight">{task}</span>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                             <div className="space-y-4 bg-black p-4 rounded-xl border border-white/5">
                               <div>
                                 <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Traffic Velocity</span><span>{item.stats.velocity}%</span></div>
                                 <Progress value={item.stats.velocity} className="h-1 bg-neutral-900 [&>div]:bg-orange-500" />
                               </div>
                               <div>
                                 <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Domain Authority</span><span>{item.stats.authority}%</span></div>
                                 <Progress value={item.stats.authority} className="h-1 bg-neutral-900 [&>div]:bg-purple-500" />
                               </div>
                               <div>
                                 <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Asset Longevity</span><span>{item.stats.longevity}%</span></div>
                                 <Progress value={item.stats.longevity} className="h-1 bg-neutral-900 [&>div]:bg-cyan-500" />
                               </div>
                             </div>
                           </div>

                           <div className="p-6 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
                             <div className="flex items-center gap-3">
                               <Coins size={20} className="text-cyan-500" />
                               <span className="text-3xl font-black text-cyan-400 leading-none">{item.cost}</span>
                             </div>
                             <Button 
                               onClick={() => handleAdditionalPurchase(item)} 
                               disabled={alreadySecured} 
                               className={cn("px-8 py-6 text-xs font-black uppercase tracking-widest rounded-xl transition-all", alreadySecured ? "bg-green-600/20 text-green-500 border border-green-600" : "bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/20")}
                             >
                               {alreadySecured ? "ACTIVE" : "DEPLOY INSTANTLY"}
                             </Button>
                           </div>

                         </div>
                       )
                    })}
                  </div>
                </div>

              </div>
            ) : (
              <div className={cn("bg-black border transition-all duration-500 relative", !isReadyToDeploy ? "border-yellow-600/50 opacity-90 grayscale" : "border-cyan-500 shadow-[0_0_50px_rgba(6,182,212,0.2)]")}>
                <div className="p-6 md:p-10 text-center">
                   {paymentStatus === "idle" && deployProgress === 0 ? (
                     <>
                        <Cpu className={cn("w-16 h-16 mx-auto mb-6 transition-colors", isReadyToDeploy ? "text-cyan-500 animate-pulse" : "text-neutral-600")} />
                        <h2 className="text-2xl font-black uppercase text-white tracking-widest mb-2">Initialize Deployment</h2>
                        
                        {!isReadyToDeploy ? (
                           <div className="bg-yellow-950/30 border border-yellow-600/50 p-4 max-w-lg mx-auto mb-6 mt-4 text-left">
                             <p className="text-xs font-bold text-yellow-500 uppercase tracking-widest flex items-center justify-center gap-2 mb-2"><AlertTriangle size={14}/> PIPELINE REQUIREMENT</p>
                             <p className="text-[10px] font-mono text-neutral-400 text-center">Your Base Framework is FREE. However, a minimum 15 CR commitment (Addons or Marketing) is required to initialize server compile.</p>
                           </div>
                        ) : (
                           <p className="text-xs font-mono text-neutral-400 max-w-md mx-auto mb-8">Pipeline requirements met. System will deploy {selectedUpgrades.length} Addons and {selectedMarketing.length} Payloads.</p>
                        )}
                        
                        <Button onClick={handleInitiateDeployment} disabled={!isReadyToDeploy} className="h-16 px-12 bg-cyan-600 text-black hover:bg-cyan-400 font-black text-lg tracking-[0.2em] uppercase rounded-none border-2 border-cyan-400 disabled:opacity-30 w-full sm:w-auto transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                          INITIALIZE DEPLOYMENT
                        </Button>
                     </>
                   ) : (
                     <div className="space-y-6 max-w-xl mx-auto py-4">
                        {paymentStatus === "pending_verification" ? (
                          <AlertTriangle className="w-16 h-16 mx-auto text-yellow-500 animate-pulse drop-shadow-[0_0_20px_rgba(234,179,8,0.5)]" />
                        ) : (
                          <CheckCircle2 className="w-16 h-16 mx-auto text-green-500 drop-shadow-[0_0_20px_rgba(34,197,94,0.5)]" />
                        )}
                        <h2 className="text-2xl font-black uppercase text-white tracking-widest glitch-text">{paymentStatus === "pending_verification" ? "AWAITING ADMIN VERIFICATION" : "SYSTEM COMPILING"}</h2>
                        <div className="bg-neutral-950 border border-white/10 p-6 mt-8 text-left font-mono relative overflow-hidden">
                           <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-[0.02] mix-blend-screen pointer-events-none" />
                           <div className="space-y-2 text-xs">
                              <p className="text-neutral-400">{`> BASE_ENGINE: COMPILING [${deployProgress}%]`}</p>
                              {deployProgress > 20 && <p className="text-cyan-400">{`> COLOR_PROFILE_INJECTED: ${brandData.colors}`}</p>}
                              {deployProgress > 50 && paymentStatus === "pending_verification" && <p className="text-yellow-500">{`> PAYMENT_DETECTED: AWAITING_MANUAL_CLEARANCE_FROM_HQ`}</p>}
                              {deployProgress > 80 && selectedUpgrades.length > 0 && <p className="text-neutral-300">{`> QUEUED_ADDONS: ${selectedUpgrades.length} MODULES STANDBY`}</p>}
                              {deployProgress === 100 && (
                                <p className="text-green-400 mt-4 border-t border-white/10 pt-4 animate-pulse">
                                  {paymentStatus === "pending_verification" ? `// SYSTEM_HALTED: FUNDS_PENDING_VERIFICATION` : `// SECURE_INFRASTRUCTURE_LIVE_IN_48H`}
                                </p>
                              )}
                           </div>
                        </div>
                     </div>
                   )}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* 💳 SECURE PAYMENT MODAL */}
      {showQR && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
          <div className="relative bg-neutral-950 border-2 border-cyan-500 rounded-none p-8 md:p-12 max-w-md w-full shadow-[0_0_80px_rgba(8,145,178,0.4)] text-center animate-in zoom-in-95">
            <button onClick={() => setShowQR(false)} className="absolute top-4 right-4 text-neutral-500 hover:text-white font-mono text-xl">✕</button>
            <QrCode className="w-12 h-12 text-cyan-500 mx-auto mb-4" />
            <h2 className="text-2xl font-black uppercase text-white tracking-widest mb-2">Fund Pipeline</h2>
            <p className="text-xs font-mono text-neutral-400 mb-8">Scan to load {totalCredits} Credits to your ledger.</p>
            <div className="bg-white p-4 mx-auto w-fit mb-6">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="QR" className="w-48 h-48" />
            </div>
            <div className="text-4xl font-black text-white mb-2">₹{totalINR.toLocaleString()}</div>
            <Button onClick={handleConfirmPayment} className="w-full py-6 bg-cyan-600 text-black hover:bg-cyan-500 font-black uppercase tracking-[0.2em] rounded-none">
              I HAVE REMITTED FUNDS <Smartphone size={20} className="ml-3" />
            </Button>
          </div>
        </div>
      )}

    </div>
  );
}