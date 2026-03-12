"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { 
  Terminal, ShieldCheck, AlertTriangle, Lock, 
  QrCode, MessageSquare, Send, Loader2, 
  CheckCircle2, Smartphone, Target, ChevronRight,
  ShoppingCart, Eye, Tag, Globe, ExternalLink, ArrowUpRight, Settings
} from "lucide-react";
import PlayerStatusCard from "@/components/ui/player-status-card";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";
import { Ping } from "@/components/ui/ping";

import { NICHE_DATA } from "@/lib/niche-data";

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties_Network" };
const CR_TO_INR_RATE = 100; 

// Helper to calculate the 20% discount on ₹19,999 items
const getDiscountedPrice = (price: number) => {
  if (price === 19999) return 15999; // 20% off
  return price;
};

export default function Dashboard() {
  const { userData, loading, updateDeployment, commitFeedback } = useAuth();
  const { play } = useSfx();
  const [booting, setBooting] = useState(true);
  const [hasSynced, setHasSynced] = useState(false);

  // UI & Support State
  const [feedback, setFeedback] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  
  // Checkout State
  const [checkoutNiche, setCheckoutNiche] = useState<string | null>(null);
  const [checkoutAddons, setCheckoutAddons] = useState<string[]>([]);
  const [showQR, setShowQR] = useState(false);
  
  // User Ownership State
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "pending_verification" | "verified">("idle");
  const [ownedNiche, setOwnedNiche] = useState<string | null>(null);
  const [ownedAddons, setOwnedAddons] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (userData?.deployment && !hasSynced) {
      const dep = userData.deployment as any;
      if (dep.selectedTemplate) setOwnedNiche(dep.selectedTemplate);
      if (dep.selectedAddons) setOwnedAddons(dep.selectedAddons);
      if (dep.paymentStatus) setPaymentStatus(dep.paymentStatus);
      setHasSynced(true);
    }
  }, [userData, hasSynced]);

  // === SAFE DYNAMIC PRICING CALCULATIONS ===
  const activeNicheData = checkoutNiche ? NICHE_DATA[checkoutNiche] : null;
  const ownedNicheData = ownedNiche ? NICHE_DATA[ownedNiche] : null;

  const basePriceOriginal = activeNicheData ? activeNicheData.basePrice : 0;
  const baseINR = getDiscountedPrice(basePriceOriginal);
  
  const addonsINR = activeNicheData ? checkoutAddons.reduce((sum, addonId) => {
    const addon = activeNicheData.addons?.find((a: any) => a.id === addonId);
    return sum + (addon ? addon.price : 0);
  }, 0) : 0;
  
  const totalINR = baseINR + addonsINR;

  const handleOpenCheckout = (nicheId: string) => {
    if (paymentStatus !== "idle") {
        const proceed = window.confirm("WARNING: You already have an active website. Buying a new one will replace your current site. Do you want to continue?");
        if (!proceed) return;
    }
    play("click");
    setCheckoutNiche(nicheId);
    setCheckoutAddons([]); 
    setShowQR(false);
  };

  const toggleCheckoutAddon = (id: string) => {
    play("hover");
    setCheckoutAddons(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleGenerateInvoice = () => {
    play("success");
    setShowQR(true);
  };

  const handleConfirmPayment = async () => {
    play("success");
    setShowQR(false);
    setCheckoutNiche(null);
    setPaymentStatus("pending_verification");
    setOwnedNiche(checkoutNiche);
    setOwnedAddons(checkoutAddons);
    
    await updateDeployment({
      selectedTemplate: checkoutNiche,
      selectedAddons: checkoutAddons,
      paymentStatus: "pending_verification",
      startTime: Date.now(),
    });

    toast.success("PAYMENT SUBMITTED", { description: "We are verifying your payment now." });
  };

  const handleSubmitFeedback = async () => {
    if (!feedback.trim()) return;
    setIsSubmittingFeedback(true);
    play("click");
    try {
      await commitFeedback(feedback);
      setFeedback("");
      play("success");
      toast.success("MESSAGE SENT", { description: "Our team has received your message." });
    } catch (e) {
      toast.error("FAILED TO SEND");
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  if (loading || booting) {
    return (
      <div className="flex h-screen items-center justify-center bg-black font-mono text-cyan-500 text-sm animate-pulse">
        <Terminal className="mr-2 h-4 w-4" /> LOADING DASHBOARD...
      </div>
    );
  }

  const isLive = userData?.websiteStatus === "live" && userData?.deployment?.vercelUrl;
  const hasActiveDeployment = paymentStatus !== "idle" && ownedNicheData !== null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 animate-fade-in font-sans selection:bg-cyan-500 selection:text-black mt-10">
      
      {/* 📡 HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4 border-b border-cyan-900/50 pb-6 relative">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,255,255,0.05),transparent)] pointer-events-none" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white font-orbitron glitch-text">Dashboard</h1>
          <div className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-2 text-[10px] font-mono text-cyan-500 uppercase tracking-[0.2em]"><Ping /> System Online</span>
            <p className="text-cyan-500 font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 border-l border-white/10 pl-4"><ShieldCheck size={12} /> User: {userData?.username || "GUEST"}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* 🛡️ LEFT COLUMN */}
        <div className="xl:col-span-3 space-y-6">
          <PlayerStatusCard userData={userData} />

          <div className="bg-neutral-950 border border-white/10 p-6 relative overflow-hidden">
            <h3 className="font-bold uppercase tracking-widest text-xs text-neutral-400 mb-4 font-mono flex items-center gap-2">
              <MessageSquare size={14} /> Help & Support
            </h3>
            <textarea 
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Need help with your website or have a custom request? Send a message here..."
              className="w-full bg-black border border-white/5 p-3 text-xs font-mono text-white focus:border-cyan-500 outline-none h-32 resize-none"
            />
            <Button onClick={handleSubmitFeedback} disabled={isSubmittingFeedback || !feedback.trim()} className="w-full mt-4 bg-white text-black hover:bg-cyan-400 font-bold uppercase tracking-widest text-[10px] h-10 rounded-none transition-all">
              {isSubmittingFeedback ? <Loader2 className="animate-spin" size={14} /> : <><Send size={14} className="mr-2"/> Send Message</>}
            </Button>
          </div>
        </div>

        {/* 🚀 RIGHT COLUMN */}
        <div className="xl:col-span-9 space-y-12">
          
          {/* --- STATE 1: ACTIVE DEPLOYMENT --- */}
          {hasActiveDeployment && ownedNicheData && (
            <div className={cn("bg-black border p-1 relative overflow-hidden transition-all duration-500 rounded-2xl", isLive ? "border-emerald-500 shadow-[0_0_80px_rgba(16,185,129,0.15)]" : paymentStatus === "verified" ? "border-cyan-500/50 shadow-cyan-500/10" : "border-yellow-500/50 shadow-yellow-500/10")}>
              
              {isLive ? (
                <div className="bg-neutral-950 rounded-xl p-8 md:p-12 relative overflow-hidden text-center flex flex-col items-center">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-cyan-500" />
                  <div className="w-24 h-24 bg-emerald-950/30 border border-emerald-500/50 rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                    <CheckCircle2 size={48} className="text-emerald-400" />
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">Website is Live</h2>
                  <p className="text-neutral-400 font-mono text-sm max-w-xl mb-10 leading-relaxed">
                    Your <span className="text-white font-bold">{ownedNicheData.label}</span> website has been successfully launched.
                  </p>
                  <div className="w-full max-w-lg bg-black border border-white/10 rounded-xl p-5 mb-10 flex items-center justify-between shadow-inner">
                    <div className="flex items-center gap-4 overflow-hidden">
                      <Globe size={20} className="text-neutral-500 shrink-0" />
                      <span className="text-emerald-400 font-mono text-sm md:text-base truncate">{userData?.deployment?.vercelUrl}</span>
                    </div>
                    <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white p-2.5 bg-neutral-900 rounded-lg border border-white/5 shrink-0 ml-4">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
                    <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center h-14 bg-white hover:bg-neutral-200 text-black font-black tracking-widest uppercase rounded-xl transition-all">
                      Visit Live Site <ArrowUpRight size={18} className="ml-2" />
                    </a>
                    <Link href={`/niche/${ownedNiche}`} className="flex-1 flex items-center justify-center h-14 bg-neutral-900 border border-white/10 hover:border-white/30 text-white font-bold tracking-widest uppercase rounded-xl transition-all">
                      <Settings size={18} className="mr-2" /> Manage Website
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-black p-8 md:p-12 rounded-xl relative overflow-hidden">
                  <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
                    <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                      <video 
                        src={ownedNicheData.videoSrc} 
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                    </div>
                    <div className="flex-1 text-center md:text-left w-full">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4">
                        {paymentStatus === "pending_verification" ? (
                          <><AlertTriangle size={12} className="text-yellow-500 animate-pulse" /><span className="text-[10px] font-mono text-yellow-500 uppercase tracking-widest">Verifying Payment</span></>
                        ) : (
                          <><CheckCircle2 size={12} className="text-cyan-500" /><span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Payment Approved</span></>
                        )}
                      </div>
                      <h2 className="text-3xl md:text-5xl font-black uppercase text-white font-orbitron leading-none mb-2">{ownedNicheData.label}</h2>
                      <div className="grid grid-cols-2 gap-4 mb-8">
                          <div className="bg-neutral-950 p-4 border border-white/5 rounded-xl">
                            <div className="text-[10px] font-mono text-neutral-500 uppercase mb-1">Template</div>
                            <div className="text-xs font-bold text-white uppercase">{ownedNicheData.category}</div>
                          </div>
                          <div className="bg-neutral-950 p-4 border border-white/5 rounded-xl">
                            <div className="text-[10px] font-mono text-neutral-500 uppercase mb-1">Add-ons</div>
                            <div className="text-xs font-bold text-cyan-400 uppercase">{ownedAddons.length} Features Active</div>
                          </div>
                      </div>
                      {paymentStatus === "verified" ? (
                        <Link href={`/niche/${ownedNiche}`} className="inline-flex w-full md:w-auto items-center justify-center h-16 px-10 bg-cyan-600 text-black font-black tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:bg-cyan-500 transition-all rounded-xl">
                          MANAGE WEBSITE <ChevronRight size={20} className="ml-2" />
                        </Link>
                      ) : (
                        <div className="bg-yellow-950/20 border border-yellow-600/30 p-4 rounded-xl">
                          <p className="text-[10px] font-mono text-neutral-400 leading-relaxed">Please wait while we verify your payment.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {hasActiveDeployment && (
             <div className="border-t border-white/10 my-10 relative">
                 <div className="absolute left-1/2 -translate-x-1/2 -top-3 bg-black px-4 text-[10px] font-mono text-neutral-600 uppercase tracking-widest">Explore More Options</div>
             </div>
          )}

          {/* --- STATE 2: THE STOREFRONT (Digital Armory) --- */}
          <div className="space-y-6">
            <div className="flex items-end justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-2xl font-black uppercase text-white tracking-widest flex items-center gap-3">
                  <Target className="text-cyan-500" /> Template Store
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any]) => {
                const Icon = niche.icon;
                const isDiscounted = niche.basePrice === 19999;
                const currentPrice = getDiscountedPrice(niche.basePrice);

                return (
                  <div key={nicheId} className="group relative flex flex-col bg-neutral-950 border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-all duration-500 rounded-2xl shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    <div className="relative h-48 w-full overflow-hidden border-b border-white/5">
                      <video 
                        src={niche.videoSrc} 
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                      {isDiscounted && (
                        <div className="absolute top-4 right-4 bg-destructive text-white text-[10px] font-black px-3 py-1.5 rounded uppercase tracking-widest animate-pulse shadow-lg">
                          <Tag size={12} /> 20% OFF
                        </div>
                      )}
                      <div className={cn("absolute bottom-4 left-5 p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10", niche.textColor)}>
                        <Icon size={22} />
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="font-black text-xl uppercase text-white leading-tight mb-1">{niche.label}</div>
                      <div className="text-[10px] font-mono text-neutral-500 mb-4">{niche.category}</div>
                      <p className="text-xs font-mono text-neutral-400 mb-6 flex-1 line-clamp-2">{niche.description}</p>
                      
                      <div className="mt-auto">
                        <div className="flex items-end justify-between mb-4 px-1">
                          <div>
                            <div className="text-[9px] font-mono text-neutral-500 uppercase mb-1">Price</div>
                            {isDiscounted ? (
                              <div className="flex items-end gap-2">
                                <span className="text-xs font-mono text-neutral-500 line-through mb-0.5">₹{niche.basePrice.toLocaleString()}</span>
                                <span className="text-2xl font-black text-emerald-400 leading-none">₹{currentPrice.toLocaleString()}</span>
                              </div>
                            ) : (
                              <div className="text-2xl font-black text-white leading-none">₹{currentPrice.toLocaleString()}</div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <Link href={`/niche/${nicheId}/demo`} className="flex items-center justify-center gap-2 h-12 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-colors">
                            <Eye size={14} /> View Demo
                          </Link>
                          <Button onClick={() => handleOpenCheckout(nicheId)} className="h-12 bg-cyan-600 text-black hover:bg-cyan-400 font-black uppercase tracking-widest text-[10px] rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                            <ShoppingCart size={14} className="mr-2" /> Buy Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>

      {/* --- CHECKOUT MODAL (TOP-ALIGNED CARD) --- */}
      {checkoutNiche && activeNicheData && (
        // ALIGNMENT FIX: Changed `items-center` to `items-start` and added `pt-16 md:pt-24` padding
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-16 md:pt-24 px-4 pb-10 sm:px-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          
          {/* SLIGHTLY REDUCED MAX HEIGHT AND ADDED SLIDE DOWN ANIMATION */}
          <div className="w-full max-w-lg bg-neutral-950 border border-white/10 rounded-[2rem] flex flex-col shadow-2xl overflow-hidden max-h-[80dvh] animate-in slide-in-from-top-8 zoom-in-95 duration-300">
            
            {/* HEADER - Locked to Top */}
            <div className="p-5 md:p-6 border-b border-white/10 flex justify-between items-center bg-black shrink-0">
              <div className="font-black text-lg uppercase text-white flex items-center gap-3">
                 {showQR ? <QrCode className="text-cyan-500" size={20} /> : <ShoppingCart className="text-cyan-500" size={20} />}
                 {showQR ? "Scan to Pay" : "Secure Checkout"}
              </div>
              <button onClick={() => setCheckoutNiche(null)} className="text-neutral-500 hover:text-white p-1">✕</button>
            </div>

            {/* SCROLLABLE BODY - Only this section scrolls */}
            <div className="flex-1 overflow-y-auto p-5 md:p-8">
               {!showQR ? (
                 // --- VIEW 1: CART (Template & Addons) ---
                 <div className="space-y-6">
                   <div className="space-y-4">
                     <div className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest flex justify-between">
                       <span>Base Template</span>
                       {basePriceOriginal === 19999 && <span className="text-destructive font-bold animate-pulse">20% OFF APPLIED</span>}
                     </div>
                     <div className="bg-black border border-white/10 p-4 rounded-xl flex items-center gap-4 shadow-inner">
                       <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0 border border-white/10">
                          <video src={activeNicheData.videoSrc} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-80" />
                       </div>
                       <div className="flex-1">
                         <div className="font-bold text-white uppercase leading-tight">{activeNicheData.label}</div>
                       </div>
                       <div className="text-right">
                         {basePriceOriginal === 19999 && <div className="text-[10px] font-mono text-neutral-500 line-through">₹{basePriceOriginal.toLocaleString()}</div>}
                         <div className={cn("font-black text-lg", basePriceOriginal === 19999 ? "text-emerald-400" : "text-white")}>
                           ₹{baseINR.toLocaleString()}
                         </div>
                       </div>
                     </div>
                   </div>

                   {activeNicheData.addons && activeNicheData.addons.length > 0 && (
                     <div className="space-y-4">
                       <div className="text-[10px] font-mono text-purple-400 uppercase tracking-widest flex items-center justify-between">
                         <span>Optional Add-ons</span>
                       </div>
                       <div className="grid grid-cols-1 gap-3">
                         {activeNicheData.addons.map((addon: any) => {
                           const selected = checkoutAddons.includes(addon.id);
                           return (
                             <div key={addon.id} onClick={() => toggleCheckoutAddon(addon.id)} className={cn("p-4 border rounded-xl cursor-pointer flex items-center justify-between transition-all", selected ? "border-purple-500 bg-purple-950/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]" : "border-white/10 bg-black hover:border-white/30")}>
                               <div><div className="font-bold text-sm text-white">{addon.name}</div></div>
                               <div className="flex items-center gap-4">
                                 <div className="font-mono text-xs text-purple-400">+₹{addon.price.toLocaleString()}</div>
                                 <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0", selected ? "bg-purple-500 border-purple-500" : "border-white/20")}>
                                   {selected && <CheckCircle2 size={12} className="text-black" />}
                                 </div>
                               </div>
                             </div>
                           )
                         })}
                       </div>
                     </div>
                   )}
                 </div>
               ) : (
                 // --- VIEW 2: QR CODE PAYMENT ---
                 <div className="flex flex-col items-center justify-center py-2 animate-in fade-in zoom-in-95">
                   <div className="bg-white p-4 mx-auto w-fit mb-6 rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="UPI QR Code" className="w-48 h-48 sm:w-56 sm:h-56" />
                   </div>
                   <div className="text-neutral-400 text-[10px] font-mono uppercase tracking-widest mb-1">Total to Pay</div>
                   <div className="text-4xl md:text-5xl font-black text-white mb-4">₹{totalINR.toLocaleString()}</div>
                   <p className="text-xs text-neutral-500 text-center max-w-xs leading-relaxed">
                     Scan using GPay, PhonePe, Paytm, or any UPI app to complete your purchase securely.
                   </p>
                 </div>
               )}
            </div>

            {/* FOOTER & BUTTON - Locked to Bottom */}
            <div className="p-5 md:p-6 bg-black border-t border-white/10 shrink-0 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
               {!showQR ? (
                 <>
                   <div className="flex justify-between items-end mb-5 px-1">
                     <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Amount</div>
                     <div className="text-right">
                       <div className="text-2xl sm:text-3xl font-black text-white leading-none">₹{totalINR.toLocaleString()}</div>
                     </div>
                   </div>
                   <Button onClick={handleGenerateInvoice} className="w-full h-14 sm:h-16 bg-cyan-600 text-black hover:bg-cyan-400 font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                     GENERATE UPI QR CODE
                   </Button>
                 </>
               ) : (
                 <Button onClick={handleConfirmPayment} className="w-full h-14 sm:h-16 bg-emerald-600 text-black hover:bg-emerald-500 font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2">
                   <CheckCircle2 size={20} /> I HAVE PAID
                 </Button>
               )}
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}