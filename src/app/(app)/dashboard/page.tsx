"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { gsap } from "gsap";
import { 
  Terminal, ShieldCheck, Cpu, Share2, Video,
  AlertTriangle, Lock, Database, ShoppingCart, Layers, 
  Gamepad2, Link as LinkIcon, QrCode, Zap, MessageSquare, 
  Send, Loader2, CheckCircle2, Smartphone, Coins, Clock, Target,
  ChevronRight
} from "lucide-react";

import PlayerStatusCard from "@/components/ui/player-status-card";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { doc, updateDoc, increment, arrayUnion, addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { HackerText } from "@/components/ui/hacker-text";
import { TransitionLink } from "@/components/ui/transition-link";
import { Ping } from "@/components/ui/ping";

import { CAMPAIGN_PACKAGES, MarketingPackage } from "@/lib/niche-data";

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties_Network" };
const CR_TO_INR_RATE = 100; 
const DEPLOYMENT_DURATION = 48 * 60 * 60 * 1000;

const WEB_UPGRADES = [
  { id: "upg_ecommerce", name: "E-Commerce Engine", desc: "Full Store + Stripe Integration", icon: ShoppingCart, cost: 20 },
  { id: "upg_portal", name: "Member Portal", desc: "Paywalls & User Authentication", icon: Layers, cost: 25 },
  { id: "upg_web3", name: "Web3 Protocol", desc: "Wallet Logins + Smart Contracts", icon: LinkIcon, cost: 45 },
  { id: "upg_unity", name: "Unity WebGL", desc: "Immersive 3D Graphics Integration", icon: Gamepad2, cost: 60 },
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
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [booting, setBooting] = useState(true);
  const [hasSynced, setHasSynced] = useState(false);

  const credits = userData?.wallet?.credits ?? 0;

  const [brandData, setBrandData] = useState({ name: "", mission: "", colors: "" });
  const [isBrandLocked, setIsBrandLocked] = useState(false);
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([]);
  const [selectedMarketing, setSelectedMarketing] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const [feedback, setFeedback] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<any>(null); // NEW: Track the payment order details
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "pending_verification" | "verified">("idle");
  const [deployProgress, setDeployProgress] = useState(0);

  const [deploymentStartTime, setDeploymentStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  // Cinematic Boot Sequence
  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // GSAP Entrance Animations
  useEffect(() => {
    if (!loading && !booting && containerRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(".dash-reveal", 
          { y: 40, autoAlpha: 0, scale: 0.98 }, 
          { y: 0, autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }
        );
      }, containerRef);
      return () => ctx.revert();
    }
  }, [loading, booting, hasSynced]);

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
                       selectedMarketing.reduce((sum, id) => sum + (CAMPAIGN_PACKAGES[id]?.costCR || 0), 0);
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

  const handleAdditionalPurchase = async (pkg: MarketingPackage) => {
    if (!user) return;
    if (credits < pkg.costCR) {
      play("error");
      toast.error("INSUFFICIENT CREDITS", { description: "Load your wallet in the Market to execute." });
      return;
    }
    
    const proceed = window.confirm(`AUTHORIZE ${pkg.costCR} CR FOR ${pkg.name}?`);
    if (!proceed) return;

    play("success");
    const toastId = toast.loading("SYNCING WITH NETWORK...");

    try {
      const sanitizedTasks = pkg.tasks.map(t => ({
        id: t.id,
        title: t.title,
        description: t.description,
        status: "pending" as const,
        proofUrl: ""
      }));

      await updateDoc(doc(db, "users", user.uid), {
        "wallet.credits": increment(-pkg.costCR),
        "deployment.selectedMarketing": arrayUnion(pkg.id),
        "deployment.tasks": arrayUnion(...sanitizedTasks)
      });

      setSelectedMarketing(prev => [...prev, pkg.id]);
      toast.success(`PAYLOAD AUTHORIZED: ${pkg.name}`, { id: toastId });
    } catch (e: any) {
      console.error("FIRESTORE_WRITE_ERROR:", e);
      toast.error("UPLINK FAILED", { id: toastId, description: "Check console for details." });
    }
  };

  const handleSelectTemplate = (template: typeof FREE_TEMPLATES[0]) => {
    play("success");
    setSelectedTemplate(template.id);
    setBrandData({ name: template.suggestedName, mission: template.suggestedMission, colors: "#06b6d4" });
    toast.success("TEMPLATE SELECTED", { description: `${template.title} foundation loaded.` });
  };

  // === UPGRADED: Generates UPI Link, logs attempt, and opens QR ===
  const handleInitiateDeployment = async () => {
    if (!user) return;
    play("click");
    
    const txnRef = `${user.uid.substring(0,6)}_DEP_${Date.now()}`;
    const note = `LOYALTIES DEPLOYMENT`;
    const upiUrl = `upi://pay?pa=${MERCHANT.vpa}&pn=${MERCHANT.name}&am=${totalINR}&cu=INR&tn=${note}`;
    
    setCurrentOrder({ upiUrl, txnRef, amount: totalINR });
    setShowQR(true); 

    try {
      await addDoc(collection(db, "payment_attempts"), {
        uid: user.uid,
        username: userData?.username || "GUEST",
        brandName: brandData.name || userData?.brandName || "UNNAMED",
        item: `Initial Deployment (${selectedUpgrades.length} Addons, ${selectedMarketing.length} Payloads)`,
        amount: totalINR,
        status: "QR_Shown",
        type: "deployment", // Tagged as deployment so Overseer can differentiate from top-ups
        txnRef,
        timestamp: new Date().toISOString()
      });
    } catch(e) {
      console.error("Failed to log payment attempt", e);
    }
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

  const groupedPackages = Object.values(CAMPAIGN_PACKAGES).reduce((acc: Record<string, MarketingPackage[]>, pkg: MarketingPackage) => {
    if (!acc[pkg.category]) acc[pkg.category] = [];
    acc[pkg.category].push(pkg);
    return acc;
  }, {});

  if (loading || booting) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05),transparent_60%)]" />
        <Terminal className="text-cyan-500 w-12 h-12 mb-6 animate-pulse" />
        <div className="font-mono text-cyan-500 text-sm tracking-[0.3em] uppercase">DECRYPTING_HQ_UPLINK...</div>
        <div className="w-48 h-1 bg-neutral-900 mt-6 rounded-full overflow-hidden">
          <div className="h-full bg-cyan-500 w-full animate-[progress_1.2s_ease-in-out]" />
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 font-sans selection:bg-cyan-500 selection:text-black mt-10">
      
      {/* 📡 HEADER */}
      <div className="dash-reveal flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4 border-b border-cyan-900/50 pb-6 relative">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,255,255,0.05),transparent)] pointer-events-none" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white font-orbitron glitch-text">Command Center</h1>
          <div className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-2 text-[10px] font-mono text-cyan-500 uppercase tracking-[0.2em]"><Ping /> System_Online</span>
            <p className="text-cyan-500 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 border-l border-white/10 pl-4"><ShieldCheck size={12} /> Operative: {userData?.username || "GUEST"}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* 🛡️ LEFT COLUMN */}
        <div className="xl:col-span-4 space-y-6">
          <div className="dash-reveal"><PlayerStatusCard userData={userData} /></div>

          <div className="dash-reveal bg-black border border-cyan-900/50 p-6 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.05)]">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-600" />
            <h3 className="font-bold uppercase tracking-widest text-xs text-white mb-4 font-mono border-b border-white/10 pb-2">Deployment Pipeline</h3>
            <div className="space-y-4 font-mono text-xs">
               <div className={cn("flex items-center justify-between", isBrandLocked ? "text-green-400" : "text-cyan-500")}><span className="flex items-center gap-2">{isBrandLocked ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />} 01. Brand Intel</span><span>{isBrandLocked ? "LOCKED" : "REQUIRED"}</span></div>
               <div className={cn("flex items-center justify-between", hasMinimumOrder ? "text-green-400" : "text-yellow-500")}><span className="flex items-center gap-2">{hasMinimumOrder ? <CheckCircle2 size={14} /> : <Zap size={14} />} 02. Payload Check</span><span>{hasMinimumOrder ? "VERIFIED" : "MIN 15 CR"}</span></div>
            </div>
            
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

          <div className="dash-reveal bg-neutral-950 border border-white/10 p-6 relative overflow-hidden">
            <h3 className="font-bold uppercase tracking-widest text-xs text-neutral-400 mb-4 font-mono flex items-center gap-2">
              <MessageSquare size={14} /> Support_Terminal
            </h3>
            <textarea 
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Request custom changes or drop branding links here..."
              className="w-full bg-black border border-white/5 p-3 text-xs font-mono text-white focus:border-cyan-500 outline-none h-32 resize-none transition-colors"
            />
            <Button onClick={handleSubmitFeedback} disabled={isSubmittingFeedback || !feedback.trim()} className="w-full mt-4 bg-white text-black hover:bg-cyan-400 font-bold uppercase tracking-widest text-[10px] h-10 rounded-none transition-all">
              {isSubmittingFeedback ? <Loader2 className="animate-spin" size={14} /> : <><Send size={14} className="mr-2"/> Dispatch Message</>}
            </Button>
          </div>
        </div>

        {/* 🚀 RIGHT COLUMN: BUILD ENGINE */}
        <div className="xl:col-span-8 space-y-8">
          
          <div className={cn("dash-reveal bg-black border transition-all duration-500", isBrandLocked ? "border-green-500/30" : "border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.1)]")}>
            <div className={cn("border-b px-6 py-4 flex items-center justify-between transition-colors", isBrandLocked ? "bg-green-950/20" : "bg-cyan-950/20")}>
               <div className="flex items-center gap-3"><Database className={cn("w-5 h-5", isBrandLocked ? "text-green-500" : "text-cyan-500")} /><span className="font-mono text-xs uppercase tracking-widest text-white">PHASE_01 // Core Directives</span></div>
               {isBrandLocked && <button onClick={() => setIsBrandLocked(false)} className="text-[10px] font-mono text-cyan-500 underline uppercase hover:text-cyan-300">Edit_Intel</button>}
            </div>
            
            <div className="p-6 md:p-8">
              {isBrandLocked ? (
                 <div className="flex items-center gap-4 animate-in fade-in zoom-in-95 duration-300">
                    <div className="w-6 h-6 rounded-full border-2 border-white/20 shadow-[0_0_15px_currentColor]" style={{ backgroundColor: brandData.colors, color: brandData.colors }} />
                    <div>
                      <div className="text-2xl font-black text-white uppercase tracking-wider">{brandData.name}</div>
                      <div className="text-xs font-mono text-neutral-400 mt-1">{brandData.mission}</div>
                    </div>
                 </div>
              ) : (
                <div className="space-y-12 animate-in fade-in duration-500">
                  <div>
                    <h4 className="font-mono text-xs text-purple-400 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-white/5 pb-2">
                      <Video size={14} /> VISION STAGES // WATCH BRIEFINGS
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {VISION_STAGES.map((stage) => (
                        <div key={stage.id} className="group bg-neutral-950 border border-white/10 overflow-hidden transition-all hover:border-purple-500/50 cursor-crosshair">
                          <div className="relative aspect-video bg-black">
                            <video src={stage.src} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/90 pointer-events-none" />
                          </div>
                          <div className="p-4 relative z-10 -mt-4">
                            <div className="font-bold text-[10px] uppercase tracking-widest text-purple-400">{stage.title}</div>
                            <div className="text-[9px] text-neutral-400 font-mono mt-1 leading-relaxed">{stage.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-emerald-400 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-white/5 pb-2">
                      <ShieldCheck size={14} /> PHASE_00 // FREE FOUNDATION
                    </h4>
                    <p className="text-xs font-mono text-neutral-400 mb-6 max-w-lg border-l-2 border-emerald-500/30 pl-4">
                      Your premium Next.js website is 100% free. Select a structural foundation below.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {FREE_TEMPLATES.map((tmpl) => {
                        const isSelected = selectedTemplate === tmpl.id;
                        return (
                          <div key={tmpl.id} onClick={() => handleSelectTemplate(tmpl)} className={cn("group relative h-40 md:h-48 cursor-pointer overflow-hidden rounded-xl border transition-all duration-500", isSelected ? "border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)] ring-1 ring-emerald-500" : "border-white/10 hover:border-emerald-500/50")}>
                            <video src={tmpl.src} autoPlay loop muted playsInline className={cn("absolute inset-0 w-full h-full object-cover z-0 pointer-events-none transition-all duration-700", isSelected ? "opacity-90 scale-105" : "opacity-40 group-hover:opacity-70 group-hover:scale-105 grayscale group-hover:grayscale-0")} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10 pointer-events-none" />
                            {isSelected && (<div className="absolute top-4 right-4 z-30 bg-emerald-500 text-black text-[10px] font-black px-3 py-1 rounded-sm tracking-widest shadow-lg animate-in zoom-in">SELECTED</div>)}
                            <div className="relative z-20 p-5 h-full flex flex-col justify-end transform transition-transform group-hover:translate-y-[-4px]">
                              <div className="font-black uppercase text-lg text-white drop-shadow-md">{tmpl.title}</div>
                              <div className="text-[11px] text-emerald-300 font-mono mt-1 drop-shadow-md">{tmpl.desc}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-neutral-950 p-6 border border-white/5 rounded-xl">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Project Name</label>
                      <input type="text" value={brandData.name} onChange={(e) => setBrandData({...brandData, name: e.target.value})} placeholder="e.g., Mythos Studios" className="w-full bg-black border border-white/10 p-3 text-white font-mono text-sm focus:border-cyan-500 outline-none rounded-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Color Profile</label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {BRAND_PALETTES.map((p) => (
                          <button key={p.id} onClick={() => setBrandData({...brandData, colors: p.hex})} className={cn("w-8 h-8 rounded-full transition-all border-2", brandData.colors === p.hex ? "border-white scale-110 shadow-[0_0_10px_currentColor]" : "border-transparent opacity-40 hover:opacity-100 hover:scale-105")} style={{ backgroundColor: p.hex, color: p.hex }} />
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Mission Directive</label>
                      <textarea value={brandData.mission} onChange={(e) => setBrandData({...brandData, mission: e.target.value})} placeholder="e.g., Building a next-gen robot fighter." className="w-full bg-black border border-white/10 p-3 text-white font-mono text-sm focus:border-cyan-500 h-20 outline-none rounded-none resize-none transition-colors" />
                    </div>
                  </div>

                  <Button onClick={handleLockBrand} disabled={!brandData.name || !brandData.mission || !brandData.colors} className="w-full bg-cyan-600 text-black font-black tracking-widest uppercase rounded-none h-14 hover:bg-cyan-400 transition-colors">
                    LOCK INTEL & PROCEED
                  </Button>
                </div>
              )}
            </div>
          </div>

          {paymentStatus === "idle" && (
            <div className={cn("dash-reveal bg-black border p-6 md:p-8 space-y-12 transition-all relative duration-700", !isBrandLocked ? "opacity-30 pointer-events-none grayscale" : "border-cyan-500/30")}>
                {!isBrandLocked && <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-sm"><div className="flex items-center gap-2 text-neutral-400 font-mono text-sm border border-white/10 bg-black px-6 py-3"><Lock size={16} /> AWAITING PHASE_01</div></div>}
                
                <div>
                  <h4 className="font-mono text-xs text-cyan-500 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-white/5 pb-2"><Cpu size={16} /> PHASE_02 // Architecture Addons</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {WEB_UPGRADES.map((item) => {
                      const selected = selectedUpgrades.includes(item.id);
                      return (<div key={item.id} onClick={() => toggleSelection(item.id, "upgrade")} className={cn("border p-5 flex flex-col gap-4 cursor-pointer rounded-xl transition-all", selected ? "border-cyan-500 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.1)]" : "border-white/10 bg-neutral-950 hover:border-white/30")}>
                          <div className="flex items-start gap-4"><item.icon className={selected ? "text-cyan-400" : "text-neutral-500"} size={24} /><div><div className="font-bold text-sm uppercase text-white tracking-wide">{item.name}</div><div className="text-[10px] text-neutral-500 font-mono mt-1">{item.desc}</div></div></div>
                          <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto"><span className="font-mono text-sm font-black text-cyan-400">{item.cost} CR</span>{selected && <CheckCircle2 size={16} className="text-cyan-400 animate-in zoom-in"/>}</div>
                      </div>);
                    })}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-mono text-xs text-purple-500 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-white/5 pb-2"><Share2 size={16} /> PHASE_03 // Marketing Payloads</h4>
                  
                  {(Object.entries(groupedPackages) as [string, MarketingPackage[]][]).map(([category, pkgs]) => (
                    <div key={category} className="mb-10 last:mb-0">
                      <h5 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                         <span className="text-purple-600">///</span> {category}
                      </h5>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {pkgs.map((pkg: MarketingPackage) => {
                          const selected = selectedMarketing.includes(pkg.id);
                          return (
                            <div key={pkg.id} onClick={() => toggleSelection(pkg.id, "marketing")} className={cn("relative bg-neutral-950 border rounded-2xl overflow-hidden cursor-pointer transition-all flex flex-col group", selected ? "border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.2)]" : "border-white/10 hover:border-purple-500/50")}>
                              
                              <div className="p-6 bg-black flex items-start gap-5 border-b border-white/5">
                                <div className="w-14 h-14 bg-purple-950/30 rounded-xl border border-purple-900/50 flex items-center justify-center shrink-0">
                                    <Target size={28} className="text-purple-400" />
                                </div>
                                <div>
                                  <h3 className="text-xl font-black uppercase text-white tracking-wide">{pkg.name}</h3>
                                  <p className="text-[10px] font-mono text-neutral-400 mt-1 line-clamp-2">{pkg.description}</p>
                                </div>
                              </div>

                              <div className="p-6 flex-1 grid grid-cols-1 gap-6 text-left">
                                <div>
                                  <ul className="space-y-3">
                                    {pkg.features.map((feature: string, i: number) => (
                                      <li key={i} className="flex items-start gap-3 group/li">
                                        <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5 transition-transform group-hover/li:translate-x-1" />
                                        <span className="text-xs font-mono text-neutral-300 leading-tight">{feature}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="space-y-2 bg-black p-4 rounded-xl border border-white/5 relative overflow-hidden">
                                  <div className="absolute top-0 right-0 p-2 opacity-10"><Terminal size={30} /></div>
                                  <div className="text-[9px] font-mono text-purple-400 mb-2 uppercase tracking-widest flex justify-between items-center">
                                    <span>Execution Protocol</span>
                                    <span className="text-neutral-500 flex items-center gap-1"><Clock size={10}/>{pkg.estimatedHours}H</span>
                                  </div>
                                  {pkg.tasks.slice(0, 3).map((task: any, i: number) => (
                                    <div key={i} className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
                                      <span className="text-purple-600">[{i+1}]</span><span className="truncate">{task.title}</span>
                                    </div>
                                  ))}
                                  {pkg.tasks.length > 3 && <div className="text-[9px] font-mono text-neutral-600 italic pt-1">+ {pkg.tasks.length - 3} more steps</div>}
                                </div>
                              </div>

                              <div className="p-6 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
                                <div className="flex items-center gap-3">
                                  <Coins size={20} className="text-cyan-500" />
                                  <span className="text-3xl font-black text-cyan-400 leading-none">{pkg.costCR}</span>
                                </div>
                                
                                <div className="flex gap-2">
                                    <TransitionLink href={`/niche/${pkg.id}`} className="p-2 border border-white/10 hover:border-cyan-500 transition-colors rounded-lg">
                                        <ChevronRight size={16} className="text-neutral-500" />
                                    </TransitionLink>
                                    <Button className={cn("px-6 py-6 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", selected ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 group-hover:bg-purple-900 group-hover:text-white")}>
                                      {selected ? "PAYLOAD SECURED" : "SELECT PAYLOAD"}
                                    </Button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
            </div>
          )}

          {isBrandLocked && (
            deploymentStartTime && paymentStatus === "pending_verification" ? (
              <div className="dash-reveal space-y-8">
                
                <div className="bg-black border border-cyan-500/30 p-6 md:p-10 relative overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.2)] animate-in fade-in zoom-in-95 duration-500 rounded-2xl">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#06b6d420_0%,transparent_70%)]" />
                  
                  <div className="text-center mb-8 relative z-10">
                    <div className="inline-flex items-center gap-3 bg-cyan-950/50 border border-cyan-500/30 px-6 py-2 rounded-full">
                      <div className="w-3 h-3 bg-cyan-400 animate-pulse rounded-full" />
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">LIVE DEPLOYMENT ACTIVE</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-widest mt-6 glitch-text">48-HOUR BUILD SEQUENCE</h2>
                    <p className="text-neutral-400 font-mono text-sm mt-4 border-l-2 border-cyan-500/50 pl-4 mx-auto w-fit">Admin verification in progress. Monitor live build below.</p>
                  </div>

                  <div className="bg-neutral-950 border border-white/10 p-8 text-center mb-8 relative z-10 shadow-inner rounded-xl">
                    <div className="font-mono text-[10px] text-neutral-500 mb-2 tracking-widest">TIME REMAINING UNTIL AUTO-VERIFICATION WINDOW</div>
                    <div className="text-5xl md:text-7xl font-black text-white tabular-nums tracking-tighter font-orbitron drop-shadow-[0_0_20px_rgba(0,245,255,0.3)]">
                      {formatTimeLeft(timeLeft)}
                    </div>
                  </div>

                  <div className="mb-10 relative z-10">
                    <div className="flex justify-between text-[10px] font-mono text-neutral-500 mb-3 uppercase tracking-widest">
                      <span>System Progress</span>
                      <span className="text-cyan-400">{Math.floor(progressPercent)}% Complete</span>
                    </div>
                    <Progress value={progressPercent} className="h-2 bg-cyan-950/50 [&>div]:bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left relative z-10">
                    <div className="bg-black border border-white/10 p-6 rounded-xl">
                      <div className="text-cyan-400 text-xs font-mono mb-4 flex items-center gap-2"><Lock size={14}/> BRAND INTEL LOCKED</div>
                      <div className="flex items-center gap-4">
                        <div className="w-6 h-6 rounded-full border border-white/30 shadow-[0_0_10px_currentColor]" style={{ backgroundColor: brandData.colors, color: brandData.colors }} />
                        <div>
                          <div className="font-bold text-lg text-white uppercase tracking-wider">{brandData.name}</div>
                          <div className="text-xs text-neutral-400 line-clamp-2 mt-1 font-mono">{brandData.mission}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black border border-white/10 p-6 rounded-xl">
                      <div className="text-cyan-400 text-xs font-mono mb-4 flex items-center gap-2"><Layers size={14}/> INITIAL PAYLOADS QUEUED</div>
                      <div className="text-xs font-mono space-y-2 text-neutral-300">
                        {selectedUpgrades.length > 0 ? <div className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-500"/> {selectedUpgrades.length} ADDONS MODULES</div> : <div>↑ BASE ARCHITECTURE</div>}
                        {selectedMarketing.length > 0 ? <div className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-500"/> {selectedMarketing.length} MARKETING PROTOCOLS</div> : <div>→ NO MARKETING BOOST</div>}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-12 border-t border-white/10">
                  <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-950/30 border border-purple-500/50 mb-6 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                      <Target size={28} className="text-purple-400 animate-pulse" />
                    </div>
                    <HackerText text="ACTIVE OPERATIONS // DEPLOY ADDITIONAL PAYLOADS" className="text-2xl md:text-3xl font-black text-purple-400 mb-4" />
                    <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest text-center">
                      Amplify your empire instantly. Costs are deducted directly from your wallet balance.
                    </p>
                  </div>

                  {(Object.entries(groupedPackages) as [string, MarketingPackage[]][]).map(([category, pkgs]) => (
                    <div key={`active_${category}`} className="mb-10 last:mb-0">
                      <h5 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                         <span className="text-purple-600">///</span> {category}
                      </h5>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
                        {pkgs.map((pkg: MarketingPackage) => {
                           const alreadySecured = selectedMarketing.includes(pkg.id);
                           return (
                             <div key={`add_${pkg.id}`} className="bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-purple-500/30 transition-all">
                               <div className="p-6 bg-black flex items-start gap-5 border-b border-white/5">
                                 <div className="w-14 h-14 bg-purple-950/30 rounded-xl border border-purple-900/50 flex items-center justify-center shrink-0">
                                     <Target size={28} className="text-purple-400" />
                                 </div>
                                 <div>
                                   <h3 className="text-xl font-black uppercase text-white tracking-wide">{pkg.name}</h3>
                                   <p className="text-[10px] font-mono text-neutral-400 mt-1 line-clamp-2">{pkg.description}</p>
                                 </div>
                               </div>

                               <div className="p-6 flex-1 grid grid-cols-1 gap-6">
                                 <div>
                                   <ul className="space-y-3">
                                     {pkg.features.map((feature: string, i: number) => (
                                       <li key={i} className="flex items-start gap-3 group/li2">
                                         <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5 transition-transform group-hover/li2:translate-x-1" />
                                         <span className="text-xs font-mono text-neutral-300 leading-tight">{feature}</span>
                                       </li>
                                     ))}
                                   </ul>
                                 </div>

                                 <div className="space-y-2 bg-black p-4 rounded-xl border border-white/5 relative overflow-hidden">
                                   <div className="absolute top-0 right-0 p-2 opacity-10"><Terminal size={30} /></div>
                                   <div className="text-[9px] font-mono text-purple-400 mb-2 uppercase tracking-widest flex justify-between items-center">
                                     <span>Execution Protocol</span>
                                     <span className="text-neutral-500 flex items-center gap-1"><Clock size={10}/>{pkg.estimatedHours}H</span>
                                   </div>
                                   {pkg.tasks.slice(0, 3).map((task: any, i: number) => (
                                     <div key={i} className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
                                       <span className="text-purple-600">[{i+1}]</span><span className="truncate">{task.title}</span>
                                     </div>
                                   ))}
                                   {pkg.tasks.length > 3 && <div className="text-[9px] font-mono text-neutral-600 italic pt-1">+ {pkg.tasks.length - 3} more steps</div>}
                                 </div>
                               </div>

                               <div className="p-6 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
                                 <div className="flex items-center gap-3">
                                   <Coins size={20} className="text-cyan-500" />
                                   <span className="text-3xl font-black text-cyan-400 leading-none">{pkg.costCR}</span>
                                 </div>
                                 <div className="flex gap-2">
                                     <TransitionLink href={`/niche/${pkg.id}`} className="p-2 border border-white/10 hover:border-cyan-500 transition-colors rounded-lg flex items-center">
                                         <ChevronRight size={16} className="text-neutral-500" />
                                     </TransitionLink>
                                     <Button 
                                       onClick={() => handleAdditionalPurchase(pkg)} 
                                       disabled={alreadySecured} 
                                       className={cn("px-8 py-6 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", alreadySecured ? "bg-green-600/20 text-green-500 border border-green-600" : "bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]")}
                                     >
                                       {alreadySecured ? "ACTIVE" : "DEPLOY INSTANTLY"}
                                     </Button>
                                 </div>
                               </div>
                             </div>
                           )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className={cn("dash-reveal bg-black border transition-all duration-700 relative rounded-2xl", !isReadyToDeploy ? "border-yellow-600/50 opacity-90 grayscale" : "border-cyan-500 shadow-[0_0_60px_rgba(6,182,212,0.2)]")}>
                <div className="p-6 md:p-12 text-center">
                   {paymentStatus === "idle" && deployProgress === 0 ? (
                     <>
                        <Cpu className={cn("w-20 h-20 mx-auto mb-8 transition-colors", isReadyToDeploy ? "text-cyan-500 animate-pulse drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]" : "text-neutral-600")} />
                        <h2 className="text-3xl font-black uppercase text-white tracking-widest mb-4 text-center">Initialize Deployment</h2>
                        
                        {!isReadyToDeploy ? (
                            <div className="bg-yellow-950/30 border border-yellow-600/50 p-5 rounded-xl max-w-lg mx-auto mb-8 text-left">
                              <p className="text-xs font-bold text-yellow-500 uppercase tracking-widest flex items-center justify-center gap-2 mb-3"><AlertTriangle size={16}/> PIPELINE REQUIREMENT</p>
                              <p className="text-[10px] font-mono text-neutral-400 text-center leading-relaxed">Your Base Framework is FREE. However, a minimum 15 CR commitment (Addons or Marketing) is required to initialize server compile.</p>
                            </div>
                        ) : (
                            <p className="text-sm font-mono text-cyan-400 max-w-md mx-auto mb-10 text-center bg-cyan-950/30 p-4 rounded-xl border border-cyan-500/30">
                              Pipeline requirements met. System will deploy {selectedUpgrades.length} Addons and {selectedMarketing.length} Payloads.
                            </p>
                        )}
                        
                        <Button onClick={handleInitiateDeployment} disabled={!isReadyToDeploy} className="h-16 px-16 bg-cyan-600 text-black hover:bg-cyan-400 font-black text-lg tracking-[0.2em] uppercase rounded-xl disabled:opacity-30 transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 mx-auto">
                          INITIALIZE DEPLOYMENT
                        </Button>
                     </>
                   ) : (
                     <div className="space-y-8 max-w-2xl mx-auto py-8">
                        {paymentStatus === "pending_verification" ? (
                          <AlertTriangle className="w-20 h-20 mx-auto text-yellow-500 animate-pulse drop-shadow-[0_0_30px_rgba(234,179,8,0.5)]" />
                        ) : (
                          <CheckCircle2 className="w-20 h-20 mx-auto text-green-500 drop-shadow-[0_0_30px_rgba(34,197,94,0.5)]" />
                        )}
                        <h2 className="text-3xl font-black uppercase text-white tracking-widest glitch-text text-center">
                          {paymentStatus === "pending_verification" ? "AWAITING VERIFICATION" : "SYSTEM COMPILING"}
                        </h2>
                        
                        {/* Upgraded Terminal Compilation UI */}
                        <div className="bg-neutral-950 border border-white/10 p-8 mt-10 text-left font-mono relative overflow-hidden rounded-xl shadow-2xl">
                           <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-[0.03] mix-blend-screen pointer-events-none" />
                           <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-[scanline_2s_linear_infinite]" />
                           
                           <div className="space-y-3 text-xs md:text-sm">
                              <p className="text-neutral-400 flex items-center gap-3"><span className="text-cyan-500 animate-pulse">{`>`}</span> {`BASE_ENGINE: COMPILING [${deployProgress}%]`}</p>
                              {deployProgress > 20 && <p className="text-cyan-400 flex items-center gap-3 animate-in slide-in-from-left-4"><span className="text-cyan-500">{`>`}</span> {`COLOR_PROFILE_INJECTED: ${brandData.colors}`}</p>}
                              {deployProgress > 50 && paymentStatus === "pending_verification" && <p className="text-yellow-500 flex items-center gap-3 animate-in slide-in-from-left-4"><span className="text-yellow-500">{`>`}</span> {`PAYMENT_DETECTED: AWAITING_MANUAL_CLEARANCE_FROM_HQ`}</p>}
                              {deployProgress > 80 && selectedUpgrades.length > 0 && <p className="text-neutral-300 flex items-center gap-3 animate-in slide-in-from-left-4"><span className="text-neutral-500">{`>`}</span> {`QUEUED_ADDONS: ${selectedUpgrades.length} MODULES STANDBY`}</p>}
                              {deployProgress === 100 && (
                                <p className="text-green-400 mt-6 border-t border-white/10 pt-6 animate-pulse flex items-center gap-3">
                                  <span className="text-green-500">{`//`}</span> {paymentStatus === "pending_verification" ? `SYSTEM_HALTED: FUNDS_PENDING_VERIFICATION` : `SECURE_INFRASTRUCTURE_LIVE_IN_48H`}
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

      {/* === UPGRADED QR MODAL (FIAT PAYMENTS) === */}
      {showQR && currentOrder && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05),transparent_70%)] pointer-events-none" />
          <div className="relative bg-neutral-950 border border-cyan-500 rounded-2xl p-8 md:p-12 max-w-md w-full shadow-[0_0_80px_rgba(8,145,178,0.3)] text-center animate-in zoom-in-95 duration-300">
            <button onClick={() => setShowQR(false)} className="absolute top-6 right-6 text-neutral-500 hover:text-white font-mono text-2xl transition-colors">✕</button>
            <QrCode className="w-16 h-16 text-cyan-500 mx-auto mb-6 animate-pulse" />
            <h2 className="text-3xl font-black uppercase text-white tracking-widest mb-3 text-center font-orbitron">Fund Pipeline</h2>
            <p className="text-xs font-mono text-neutral-400 mb-8 text-center bg-cyan-950/20 p-3 rounded-lg border border-cyan-500/20">Scan to load {totalCredits} Credits to secure deployment.</p>
            
            <div className="bg-white p-4 mx-auto w-fit mb-6 rounded-xl shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentOrder.upiUrl)}`} alt="QR Code" className="w-48 h-48" />
            </div>
            
            <div className="text-center space-y-2 mb-8">
              <div className="text-5xl font-black text-white tracking-tighter drop-shadow-lg">₹{currentOrder.amount.toLocaleString()}</div>
              <p className="text-[10px] text-neutral-500 font-mono">Txn Ref: {currentOrder.txnRef}</p>
            </div>
            
            <div className="space-y-4">
              <Button onClick={() => window.location.href = currentOrder.upiUrl} className="w-full py-6 text-sm font-black bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-800 uppercase tracking-widest rounded-xl transition-all">
                PAY VIA UPI APP <Smartphone size={16} className="ml-2" />
              </Button>
              <Button onClick={handleConfirmPayment} className="w-full py-7 bg-cyan-600 text-black hover:bg-cyan-500 font-black uppercase tracking-[0.2em] rounded-xl transition-all hover:scale-105 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                I HAVE REMITTED FUNDS <CheckCircle2 size={20} className="ml-3" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}