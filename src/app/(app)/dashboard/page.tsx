"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { 
  ShieldCheck, AlertTriangle, Lock, QrCode, MessageSquare, 
  Send, Loader2, CheckCircle2, Target, ChevronRight,
  ShoppingCart, Eye, Globe, ExternalLink, ArrowUpRight, Settings,
  Radio, Users, Zap, Diamond, Megaphone, Gift, Sparkles, TrendingUp
} from "lucide-react";
import PlayerStatusCard from "@/components/ui/player-status-card";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";
import { TransitionLink } from "@/components/ui/transition-link";

import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties_Network" };

// Helper to calculate the 50% discount on Standalone Website items
const getDiscountedPrice = (price: number) => {
  return price * 0.5; 
};

type CheckoutItem = { id: string, type: 'marketing' | 'template' } | null;

export default function Dashboard() {
  const { userData, loading, updateDeployment, commitFeedback } = useAuth();
  const { play } = useSfx();
  const [booting, setBooting] = useState(true);
  const [hasSynced, setHasSynced] = useState(false);
  const [liveViewers, setLiveViewers] = useState(12402);

  // UI & Support State
  const [feedback, setFeedback] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  
  // Checkout State
  const [checkoutItem, setCheckoutItem] = useState<CheckoutItem>(null);
  const [checkoutAddons, setCheckoutAddons] = useState<string[]>([]);
  const [showQR, setShowQR] = useState(false);
  
  // User Ownership State
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "pending_verification" | "verified">("idle");
  const [ownedItemType, setOwnedItemType] = useState<'marketing' | 'template' | null>(null);
  const [ownedItemId, setOwnedItemId] = useState<string | null>(null);
  const [ownedAddons, setOwnedAddons] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (userData?.deployment && !hasSynced) {
      const dep = userData.deployment as any;
      if (dep.selectedMarketingPackage) {
        setOwnedItemId(dep.selectedMarketingPackage);
        setOwnedItemType('marketing');
      } else if (dep.selectedTemplate) {
        setOwnedItemId(dep.selectedTemplate);
        setOwnedItemType('template');
      }
      if (dep.selectedAddons) setOwnedAddons(dep.selectedAddons);
      if (dep.paymentStatus) setPaymentStatus(dep.paymentStatus);
      setHasSynced(true);
    }
  }, [userData, hasSynced]);

  // Ambient effects simulation
  useEffect(() => {
    const viewerInterval = setInterval(() => {
      setLiveViewers(prev => prev + Math.floor(Math.random() * 50) - 20);
    }, 3000);
    return () => clearInterval(viewerInterval);
  }, []);

  // === FIXED DYNAMIC PRICING CALCULATIONS ===
  // Explicitly typing activeData as 'any' to fix the TS error
  let activeData: any = null;
  let totalINR: number = 0;

  if (checkoutItem) {
    if (checkoutItem.type === 'marketing') {
      activeData = MARKETING_PACKAGES[checkoutItem.id];
      totalINR = activeData.price; // Marketing packages have flat prices
    } else {
      activeData = NICHE_DATA[checkoutItem.id];
      const baseINR = getDiscountedPrice(activeData.basePrice);
      const addonsINR = checkoutAddons.reduce((sum, addonId) => {
        const addon = activeData.addons?.find((a: any) => a.id === addonId);
        return sum + (addon ? addon.price : 0);
      }, 0);
      totalINR = baseINR + addonsINR;
    }
  }

  // Determine what the user owns for display
  const ownedData = ownedItemType === 'marketing' && ownedItemId
    ? MARKETING_PACKAGES[ownedItemId] 
    : (ownedItemType === 'template' && ownedItemId ? NICHE_DATA[ownedItemId] : null);

  const handleOpenCheckout = (id: string, type: 'marketing' | 'template') => {
    if (paymentStatus !== "idle") {
        const proceed = window.confirm("Aapka pehle se ek plan active hai. Naya khareedne par purana replace ho jayega. Proceed karein?");
        if (!proceed) return;
    }
    play("click");
    setCheckoutItem({ id, type });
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
    
    setPaymentStatus("pending_verification");
    setOwnedItemType(checkoutItem!.type);
    setOwnedItemId(checkoutItem!.id);
    setOwnedAddons(checkoutAddons);
    
    const deploymentUpdate: any = {
      paymentStatus: "pending_verification",
      startTime: Date.now(),
      selectedAddons: checkoutAddons,
    };

    if (checkoutItem!.type === 'marketing') {
      deploymentUpdate.selectedMarketingPackage = checkoutItem!.id;
      deploymentUpdate.selectedTemplate = null; 
    } else {
      deploymentUpdate.selectedTemplate = checkoutItem!.id;
      deploymentUpdate.selectedMarketingPackage = null;
    }

    await updateDeployment(deploymentUpdate);
    setCheckoutItem(null);

    toast.success("PAYMENT RECEIVED", { description: "Verification process is underway." });
  };

  const handleSubmitFeedback = async () => {
    if (!feedback.trim()) return;
    setIsSubmittingFeedback(true);
    play("click");
    try {
      await commitFeedback(feedback);
      setFeedback("");
      play("success");
      toast.success("MESSAGE SENT", { description: "Our business advisors will review this shortly." });
    } catch (e) {
      toast.error("FAILED TO SEND");
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  if (loading || booting) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#FAFAF9] font-sans text-indigo-700 font-bold animate-pulse">
        <Loader2 className="mr-2 h-6 w-6 animate-spin" /> DASHBOARD LOAD HO RAHA HAI...
      </div>
    );
  }

  const isLive = userData?.websiteStatus === "live" && userData?.deployment?.vercelUrl;
  const hasActivePlan = paymentStatus !== "idle" && ownedData !== null;

  return (
    <main className="relative min-h-screen bg-[#FAFAF9] text-slate-900 font-sans overflow-x-hidden flex flex-col selection:bg-orange-200 selection:text-orange-900 pb-24">
      
      {/* 🔴 LIVE INDICATOR */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm">
            <Radio size={14} className="text-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest text-slate-700 uppercase">System Live</span>
        </div>
        <div className="px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 shadow-sm flex items-center gap-2 hidden sm:flex">
            <Users size={14} className="text-indigo-600" />
            <span className="text-[10px] font-bold text-indigo-800 tracking-wide">{liveViewers.toLocaleString()} Users Online</span>
        </div>
      </div>

      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 w-full">
        
        {/* 📡 HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
              Dashboard <ShieldCheck className="text-emerald-500" size={32} />
            </h1>
            <p className="text-sm md:text-base font-medium text-slate-500 pt-1">
              Namaste <span className="font-bold text-indigo-700">{userData?.username || "Guest"}</span>. Apne business ko grow karne ke tools yahan hain.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 relative z-10">
          
          {/* 🛡️ LEFT COLUMN (Profile & Chat) */}
          <div className="xl:col-span-4 space-y-6">
            
            {/* Status Card */}
            <div className="bg-white border-2 border-indigo-50 rounded-[2rem] p-1 overflow-hidden shadow-lg shadow-indigo-900/5 transition-shadow">
                <PlayerStatusCard userData={userData} />
            </div>

            {/* Support Widget */}
            <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-[2rem] p-6 md:p-8 relative overflow-hidden shadow-xl shadow-indigo-900/10">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="font-bold uppercase tracking-wider text-xs text-indigo-200 mb-4 flex items-center gap-2 relative z-10">
                <MessageSquare size={16} className="text-orange-400" /> Business Advisor
              </h3>
              <p className="text-sm text-white font-medium mb-4 relative z-10">
                Koi doubt hai ya custom strategy chahiye? Humein message karein.
              </p>
              
              <div className="relative z-10">
                <textarea 
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Apna message yahan likhein..."
                  className="w-full bg-white/10 border border-white/20 p-4 text-sm text-white focus:border-orange-400 focus:bg-white/15 outline-none h-28 resize-none rounded-xl transition-all placeholder:text-indigo-300"
                />
                <Button onClick={handleSubmitFeedback} disabled={isSubmittingFeedback || !feedback.trim()} className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold tracking-wider uppercase text-xs h-12 rounded-xl transition-all shadow-lg shadow-orange-500/20">
                  {isSubmittingFeedback ? <Loader2 className="animate-spin" size={14} /> : <><Send size={14} className="mr-2"/> Send Message</>}
                </Button>
              </div>
            </div>
          </div>

          {/* 🚀 RIGHT COLUMN (Content) */}
          <div className="xl:col-span-8 space-y-10">
            
            {/* --- STATE 1: ACTIVE PLAN / DEPLOYMENT --- */}
            {hasActivePlan && ownedData && (
              <div className={cn("bg-white border-2 p-1 relative overflow-hidden transition-all duration-500 rounded-[2rem]", isLive ? "border-emerald-200 shadow-xl shadow-emerald-900/5" : paymentStatus === "verified" ? "border-indigo-200 shadow-xl shadow-indigo-900/5" : "border-orange-200 shadow-lg")}>
                
                {isLive ? (
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-[1.8rem] p-8 md:p-10 relative overflow-hidden text-center flex flex-col items-center border border-emerald-100">
                    <div className="w-20 h-20 bg-white border-2 border-emerald-200 rounded-2xl flex items-center justify-center mb-6 shadow-md group hover:scale-105 transition-transform">
                      <CheckCircle2 size={40} className="text-emerald-500" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">System is Live</h2>
                    <p className="text-slate-600 font-medium text-sm max-w-xl mb-8 leading-relaxed">
                      Aapka <span className="text-emerald-700 font-extrabold">{ownedData.label}</span> {ownedItemType === 'marketing' ? 'plan aur website' : 'website template'} successfully active ho chuka hai.
                    </p>
                    <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-4 mb-8 flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <Globe size={20} className="text-indigo-500 shrink-0" />
                        <span className="text-slate-800 font-bold text-sm md:text-base truncate">{userData?.deployment?.vercelUrl}</span>
                      </div>
                      <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-white p-2.5 bg-indigo-50 hover:bg-indigo-600 rounded-xl transition-colors">
                        <ExternalLink size={18} />
                      </a>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
                      <a href={userData?.deployment?.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold tracking-wider uppercase rounded-xl transition-all shadow-md shadow-emerald-600/20">
                        View Live Site <ArrowUpRight size={18} className="ml-2" />
                      </a>
                      <Link href={ownedItemType === 'template' ? `/niche/${ownedItemId}` : "#"} className="flex-1 flex items-center justify-center h-14 bg-white border-2 border-slate-200 hover:border-indigo-400 text-slate-700 hover:text-indigo-700 font-bold tracking-wider uppercase rounded-xl transition-all shadow-sm">
                        <Settings size={18} className="mr-2" /> Manage Setup
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white p-8 md:p-10 rounded-[1.8rem] relative overflow-hidden">
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
                      <div className="w-32 h-32 md:w-44 md:h-44 shrink-0 relative rounded-2xl overflow-hidden shadow-lg border-4 border-slate-50 bg-slate-100">
                        <img 
                          src={ownedData.imageSrc} 
                          alt={ownedData.label}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 text-center md:text-left w-full">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-200 rounded-full mb-4 shadow-sm">
                          {paymentStatus === "pending_verification" ? (
                            <><AlertTriangle size={12} className="text-orange-500 animate-pulse" /><span className="text-[10px] font-bold text-orange-700 uppercase tracking-widest">Payment Verifying...</span></>
                          ) : (
                            <><CheckCircle2 size={12} className="text-emerald-500" /><span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Verified & Active</span></>
                          )}
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">{ownedData.label}</h2>
                        <p className="text-sm font-medium text-slate-500 mb-6">{ownedItemType === 'marketing' ? 'Marketing Plan' : 'Standalone Website Template'}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-slate-50 p-4 border border-slate-100 rounded-2xl">
                              <div className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1"><Diamond size={10}/> Category</div>
                              <div className="text-xs font-black text-indigo-700 uppercase">{ownedData.category}</div>
                            </div>
                            <div className="bg-slate-50 p-4 border border-slate-100 rounded-2xl">
                              <div className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1"><Zap size={10}/> Status</div>
                              <div className="text-xs font-black text-orange-600 uppercase">
                                {ownedItemType === 'marketing' ? 'Website Pending' : 'Setup Required'}
                              </div>
                            </div>
                        </div>
                        
                        {paymentStatus === "verified" ? (
                          <div className="flex flex-col sm:flex-row gap-4">
                            {ownedItemType === 'marketing' && (
                              <button className="flex-1 flex items-center justify-center h-14 bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 font-bold tracking-wider uppercase shadow-lg shadow-orange-500/20 rounded-xl transition-all">
                                <Gift size={18} className="mr-2" /> Claim Free Website
                              </button>
                            )}
                            <Link href={ownedItemType === 'template' ? `/niche/${ownedItemId}` : "#"} className="flex-1 flex items-center justify-center h-14 bg-indigo-900 text-white font-bold tracking-wider uppercase shadow-lg shadow-indigo-900/20 hover:bg-indigo-800 transition-all rounded-xl">
                              START SETUP <ChevronRight size={18} className="ml-1" />
                            </Link>
                          </div>
                        ) : (
                          <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex gap-3 items-start">
                            <Loader2 className="text-orange-500 animate-spin mt-0.5 shrink-0" size={16} />
                            <p className="text-xs font-medium text-orange-800 leading-relaxed">Aapka payment receive ho gaya hai. System verified hone mein 5-10 minutes lag sakte hain. Please wait.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* --- MARKETING PACKAGES GRID --- */}
            <div className="space-y-6 pt-2">
              <div className="flex items-center justify-between border-b-2 border-slate-200 pb-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 flex items-center gap-3">
                    <TrendingUp className="text-indigo-600" size={28} /> Grow Your Business
                  </h2>
                  <p className="text-slate-600 text-sm mt-1 font-medium">Select a marketing plan & get a <strong className="text-orange-600">Premium Website FREE</strong>.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(MARKETING_PACKAGES).map(([planId, plan]: [string, any]) => {
                  const Icon = plan.icon;
                  // Make the 7999 package stand out
                  const isPopular = plan.price === 7999;

                  return (
                    <div key={planId} className={cn("group flex flex-col bg-white overflow-hidden transition-all duration-300 rounded-[2rem]", isPopular ? "border-2 border-indigo-500 shadow-xl shadow-indigo-900/10 scale-[1.02]" : "border border-slate-200 hover:border-indigo-300 hover:shadow-lg")}>
                      
                      {isPopular && (
                        <div className="bg-indigo-500 text-white text-[10px] font-bold text-center py-1.5 uppercase tracking-widest w-full">
                          Most Popular Choice
                        </div>
                      )}

                      <div className="p-6 md:p-8 flex-1 flex flex-col relative z-10">
                        <div className="flex justify-between items-start mb-6">
                          <div className={cn("p-3.5 rounded-2xl", plan.textColor, "bg-slate-50 border border-slate-100")}>
                            <Icon size={28} />
                          </div>
                          <div className="bg-orange-100 text-orange-700 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest flex items-center gap-1.5 animate-pulse border border-orange-200">
                            <Gift size={14} /> FREE WEBSITE
                          </div>
                        </div>
                        
                        <div className="font-black text-2xl text-slate-900 leading-tight mb-2">{plan.label}</div>
                        <div className="text-[10px] font-bold text-indigo-600 uppercase mb-4 tracking-widest">{plan.category}</div>
                        <p className="text-sm font-medium text-slate-600 mb-8 flex-1 leading-relaxed">{plan.description}</p>
                        
                        <ul className="space-y-3 mb-8">
                          {plan.features.map((feat: string, i: number) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm font-bold text-slate-700">
                              <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" /> 
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto">
                          <div className="flex items-end justify-between mb-6 pt-6 border-t border-slate-100">
                            <div>
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Plan</div>
                              <div className="text-4xl font-black text-slate-900 leading-none">₹{plan.price.toLocaleString()}</div>
                            </div>
                          </div>
                          <Button onClick={() => handleOpenCheckout(planId, 'marketing')} className={cn("w-full h-14 font-bold uppercase tracking-widest text-xs rounded-xl transition-all", isPopular ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20" : "bg-slate-900 hover:bg-slate-800 text-white shadow-md")}>
                            Select Plan
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* --- STANDALONE TEMPLATES GRID --- */}
            <div className="space-y-6 pt-12 border-t-2 border-slate-100 mt-12">
              <div className="flex items-end justify-between border-b-2 border-slate-200 pb-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 flex items-center gap-3">
                    <Target className="text-orange-500" size={28} /> Need Just a Website?
                  </h2>
                  <p className="text-slate-600 text-sm mt-1 font-medium">Select any premium template below at <strong className="text-emerald-600">Flat 50% Off</strong>.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any]) => {
                  const Icon = niche.icon;
                  const currentPrice = getDiscountedPrice(niche.basePrice);

                  return (
                    <div key={nicheId} className="group flex flex-col bg-white border border-slate-200 overflow-hidden hover:border-orange-300 hover:shadow-xl hover:shadow-orange-900/5 transition-all duration-300 rounded-[2rem]">
                      <div className="relative h-56 w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                        <img 
                          src={niche.imageSrc} 
                          alt={niche.label}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                        
                        <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1 border border-emerald-400">
                          <Zap size={12} /> 50% OFF
                        </div>
                        
                        <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4">
                          <div className="p-3 rounded-xl bg-white/20 backdrop-blur-md text-white border border-white/30 shadow-sm">
                            <Icon size={24} />
                          </div>
                          <div className="font-black text-2xl text-white leading-tight">{niche.label}</div>
                        </div>
                      </div>

                      <div className="p-6 md:p-8 flex-1 flex flex-col relative z-10">
                        <div className="text-[10px] font-bold text-indigo-600 uppercase mb-3 tracking-widest">{niche.category}</div>
                        <p className="text-sm font-medium text-slate-600 mb-6 flex-1 line-clamp-2 leading-relaxed">{niche.description}</p>
                        
                        <div className="mt-auto">
                          <div className="flex items-end justify-between mb-6 border-t border-slate-100 pt-6">
                            <div>
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">One-Time Price</div>
                              <div className="flex items-end gap-2.5">
                                <span className="text-sm font-bold text-slate-400 line-through mb-1">₹{niche.basePrice.toLocaleString()}</span>
                                <span className="text-3xl font-black text-slate-900 leading-none">₹{currentPrice.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <TransitionLink href={`/niche/${nicheId}/demo`} className="flex items-center justify-center gap-2 h-14 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">
                              <Eye size={18} /> Demo
                            </TransitionLink>
                            <Button onClick={() => handleOpenCheckout(nicheId, 'template')} className="h-14 bg-orange-500 text-white hover:bg-orange-600 font-bold uppercase tracking-widest text-xs rounded-xl transition-all shadow-md shadow-orange-500/20">
                              <ShoppingCart size={18} className="mr-2" /> Buy Site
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
      </div>

      {/* --- CHECKOUT MODAL (TRUST-FOCUSED UI) --- */}
      {checkoutItem && activeData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-300">
          
          <div className="w-full max-w-lg bg-white rounded-[2.5rem] flex flex-col shadow-2xl overflow-hidden max-h-[90dvh] animate-in slide-in-from-bottom-8 zoom-in-95 duration-300 relative">
            
            {/* HEADER */}
            <div className="p-6 md:p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
              <div className="font-black text-xl uppercase text-slate-900 flex items-center gap-3">
                 {showQR ? <QrCode className="text-indigo-600" size={24} /> : <ShieldCheck className="text-emerald-500" size={28} />}
                 <span>{showQR ? "Scan to Pay" : "Secure Checkout"}</span>
              </div>
              <button onClick={() => setCheckoutItem(null)} className="text-slate-400 hover:text-slate-700 p-2 transition-colors bg-white rounded-full shadow-sm border border-slate-200">✕</button>
            </div>

            {/* SCROLLABLE BODY */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
               {!showQR ? (
                 // --- VIEW 1: CART DETAILS ---
                 <div className="space-y-8">
                   <div className="space-y-4">
                     <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex justify-between items-center">
                       <span>{checkoutItem.type === 'marketing' ? 'Selected Package' : 'Selected Template'}</span>
                       {checkoutItem.type === 'template' && <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md font-black animate-pulse">50% DISCOUNT APPLIED</span>}
                     </div>
                     
                     <div className="bg-white border-2 border-slate-100 p-4 rounded-2xl flex items-center gap-5 shadow-sm">
                       <div className="w-20 h-20 relative rounded-xl overflow-hidden shrink-0 border border-slate-200">
                          <img 
                            src={activeData.imageSrc} 
                            alt={activeData.label}
                            className="absolute inset-0 w-full h-full object-cover" 
                          />
                       </div>
                       <div className="flex-1">
                         <div className="font-black text-xl text-slate-900 leading-tight">{activeData.label}</div>
                         <div className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">{checkoutItem.type === 'marketing' ? 'Monthly Plan' : 'Lifetime Access'}</div>
                       </div>
                       <div className="text-right">
                         {checkoutItem.type === 'template' && <div className="text-[10px] font-bold text-slate-400 line-through">₹{activeData.basePrice.toLocaleString()}</div>}
                         <div className="font-black text-2xl text-indigo-700">
                           ₹{checkoutItem.type === 'marketing' ? activeData.price.toLocaleString() : getDiscountedPrice(activeData.basePrice).toLocaleString()}
                         </div>
                       </div>
                     </div>
                   </div>

                   {/* Addons Show Only for Templates */}
                   {checkoutItem.type === 'template' && activeData.addons && activeData.addons.length > 0 && (
                     <div className="space-y-4">
                       <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                         <span>Optional Upgrades</span>
                       </div>
                       <div className="grid grid-cols-1 gap-3">
                         {activeData.addons.map((addon: any) => {
                           const selected = checkoutAddons.includes(addon.id);
                           return (
                             <div key={addon.id} onClick={() => toggleCheckoutAddon(addon.id)} className={cn("p-5 border-2 rounded-2xl cursor-pointer flex items-center justify-between transition-all", selected ? "border-indigo-500 bg-indigo-50/50 shadow-md" : "border-slate-100 bg-white hover:border-indigo-200")}>
                               <div><div className="font-bold text-sm text-slate-800 uppercase tracking-wide">{addon.name}</div></div>
                               <div className="flex items-center gap-4">
                                 <div className="font-black text-xs text-indigo-600">+₹{addon.price.toLocaleString()}</div>
                                 <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors shrink-0", selected ? "bg-indigo-600 border-indigo-600" : "border-slate-200 bg-slate-50")}>
                                   {selected && <CheckCircle2 size={14} className="text-white" />}
                                 </div>
                               </div>
                             </div>
                           )
                         })}
                       </div>
                     </div>
                   )}

                   {/* Marketing Benefit Reminder */}
                   {checkoutItem.type === 'marketing' && (
                     <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 p-5 rounded-2xl flex gap-4">
                        <Gift className="text-orange-600 shrink-0 mt-1" size={24} />
                        <div>
                          <div className="text-sm font-black text-orange-900 uppercase tracking-wide">Website 100% Free!</div>
                          <div className="text-xs font-medium text-orange-800 mt-1 leading-relaxed">Payment verify hone ke baad aap koi bhi premium template bilkul free setup kar paayenge.</div>
                        </div>
                     </div>
                   )}
                 </div>
               ) : (
                 // --- VIEW 2: QR CODE PAYMENT (INDIAN MARKET FOCUSED) ---
                 <div className="flex flex-col items-center justify-center py-4 animate-in fade-in zoom-in-95">
                   
                   <div className="flex gap-4 mb-6">
                     <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">GPay</span>
                     <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">PhonePe</span>
                     <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">Paytm</span>
                   </div>

                   <div className="bg-white p-4 mx-auto w-fit mb-6 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border-4 border-indigo-50">
                     <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent("upi://pay?pa="+MERCHANT.vpa+"&pn="+MERCHANT.name+"&am="+totalINR+"&cu=INR&tn=LOYALTIES_DEPLOY")}`} alt="UPI QR Code" className="w-56 h-56 sm:w-64 sm:h-64" />
                   </div>
                   
                   <div className="text-emerald-600 text-[10px] font-black uppercase tracking-widest mb-1 flex items-center gap-1.5"><Lock size={12}/> 100% Secure & Fast</div>
                   <div className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">₹{totalINR.toLocaleString()}</div>
                   
                   <p className="text-sm font-medium text-slate-500 text-center max-w-sm leading-relaxed px-4">
                     Upar diye gaye QR Code ko apni payment app se scan karein aur payment complete karein.
                   </p>
                 </div>
               )}
            </div>

            {/* FOOTER & BUTTON */}
            <div className="p-6 md:p-8 bg-slate-50 border-t border-slate-100 shrink-0">
               {!showQR ? (
                 <>
                   <div className="flex justify-between items-end mb-6 px-1">
                     <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Payble Amount</div>
                     <div className="text-right">
                       <div className="text-3xl sm:text-4xl font-black text-slate-900 leading-none">₹{totalINR.toLocaleString()}</div>
                     </div>
                   </div>
                   <Button onClick={handleGenerateInvoice} className="w-full h-16 bg-indigo-600 text-white hover:bg-indigo-700 font-black tracking-widest uppercase rounded-2xl transition-all shadow-lg shadow-indigo-600/20 text-sm">
                     PAY NOW (GENERATE QR)
                   </Button>
                 </>
               ) : (
                 <Button onClick={handleConfirmPayment} className="w-full h-16 bg-emerald-500 text-white hover:bg-emerald-600 font-black tracking-widest uppercase rounded-2xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 text-sm">
                   <CheckCircle2 size={22} /> I HAVE PAID (CONFIRM)
                 </Button>
               )}
            </div>
            
          </div>
        </div>
      )}

      {/* FOOTER TICKER */}
      <div className="fixed bottom-0 w-full bg-white border-t border-slate-200 py-3 overflow-hidden z-40 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-xs font-black text-indigo-700 uppercase tracking-widest">
                        SECURE UPI PAYMENTS
                    </span>
                    <ShieldCheck size={16} className="text-emerald-500" />
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
                        BUSINESS GROWTH GUARANTEED
                    </span>
                    <Target size={16} className="text-orange-500" />
                    <span className="text-xs font-black text-slate-900 uppercase tracking-widest">
                        FREE WEBSITE WITH MARKETING
                    </span>
                    <Gift size={16} className="text-indigo-500" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}