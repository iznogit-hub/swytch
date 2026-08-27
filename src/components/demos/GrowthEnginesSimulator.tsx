"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Star, Phone, RefreshCw, Gift, ShieldCheck, 
  MessageSquare, CheckCircle2, Zap, ArrowRight, X, 
  ExternalLink, Bell, Smartphone, Flame, Building2, MapPin, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { 
  ReviewShieldEngine, 
  MissedCallRescueEngine, 
  LoyaltyPassEngine, 
  ReferralEngine, 
  ReactivatorEngine 
} from "@/lib/outreach/growth-engines";
import { InvisibleCRMSync } from "@/lib/outreach/invisible-crm";

interface SimulatedNotification {
  id: string;
  engine: "missed_call" | "review_shield" | "loyalty_card" | "referral";
  title: string;
  subtitle: string;
  timeAgo: string;
  icon: any;
  accentColor: string;
}

interface Props {
  nicheKey?: string;
  nicheLabel?: string;
  defaultBusinessName?: string;
  defaultCity?: string;
  children?: React.ReactNode;
}

export function GrowthEnginesSimulator({
  nicheKey = "tattoo",
  nicheLabel = "Local Business",
  defaultBusinessName = "",
  defaultCity = "Delhi NCR",
  children
}: Props) {
  const { play } = useSfx();

  // Modal States
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"review" | "missed_call" | "loyalty" | "referral" | "reactivator">("review");

  // Lead Capture Form State
  const [customBrandName, setCustomBrandName] = useState(defaultBusinessName);
  const [customPhone, setCustomPhone] = useState("");
  const [customCity, setCustomCity] = useState(defaultCity);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);

  // ─── SCROLL TRIGGERED NOTIFICATIONS ───
  const [activeNotification, setActiveNotification] = useState<SimulatedNotification | null>(null);
  const [triggeredScrollPoints, setTriggeredScrollPoints] = useState<Set<number>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Point 1: 250px Scroll -> Missed Call Rescue
      if (scrollY > 250 && !triggeredScrollPoints.has(1)) {
        triggeredScrollPoints.add(1);
        setTriggeredScrollPoints(new Set(triggeredScrollPoints));
        showNotification({
          id: "notif_missed_call",
          engine: "missed_call",
          title: "📞 15-Sec Missed Call Rescue Triggered",
          subtitle: `Auto-dispatched ${nicheLabel} catalog & direct UPI booking to customer (+91 98*** 42011).`,
          timeAgo: "Just now",
          icon: Phone,
          accentColor: "from-emerald-500 to-teal-600",
        });
      }

      // Point 2: 750px Scroll -> 5-Star Review Shield
      if (scrollY > 750 && !triggeredScrollPoints.has(2)) {
        triggeredScrollPoints.add(2);
        setTriggeredScrollPoints(new Set(triggeredScrollPoints));
        showNotification({
          id: "notif_review_shield",
          engine: "review_shield",
          title: "⭐ 5-Star Google Review Boosted",
          subtitle: `Customer rated 5★ -> Pre-opened Google Maps review page (Local SEO Rank Boost).`,
          timeAgo: "2m ago",
          icon: Star,
          accentColor: "from-amber-500 to-orange-600",
        });
      }

      // Point 3: 1300px Scroll -> WhatsApp Loyalty Pass
      if (scrollY > 1300 && !triggeredScrollPoints.has(3)) {
        triggeredScrollPoints.add(3);
        setTriggeredScrollPoints(new Set(triggeredScrollPoints));
        showNotification({
          id: "notif_loyalty",
          engine: "loyalty_card",
          title: "☕ WhatsApp Loyalty Stamp Added",
          subtitle: `Direct UPI payment logged visit 3/5 for customer. 2 visits left for VIP Reward.`,
          timeAgo: "5m ago",
          icon: Sparkles,
          accentColor: "from-indigo-500 to-purple-600",
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [triggeredScrollPoints, nicheLabel]);

  const showNotification = (notif: SimulatedNotification) => {
    play("notification");
    setActiveNotification(notif);
    setTimeout(() => {
      setActiveNotification(null);
    }, 6000);
  };

  // ─── 5 GROWTH ENGINES SIMULATION LOGIC ───
  const [selectedStar, setSelectedStar] = useState<number | null>(5);
  const [reviewResult, setReviewResult] = useState<any>(null);
  const [missedCallMessage, setMissedCallMessage] = useState("");
  const [loyaltyVisits, setLoyaltyVisits] = useState(3);
  const [loyaltyMessage, setLoyaltyMessage] = useState("");
  const [referralInvite, setReferralInvite] = useState("");
  const [reactivatorMessage, setReactivatorMessage] = useState("");

  const businessName = customBrandName || defaultBusinessName || "Your Studio";

  const handleTestReview = (stars: number) => {
    setSelectedStar(stars);
    play("click");
    const redirect = ReviewShieldEngine.resolveRedirect(
      stars,
      "https://maps.google.com/?cid=1029384756",
      "https://wa.me/919638812047?text=OwnerFeedback"
    );
    setReviewResult({
      heading: redirect.isPublicBooster ? "⭐ 5-Star Rating: Google Maps SEO Boost" : "🛡️ 1-3 Star Rating: Private Owner Shield Box",
      body: redirect.isPublicBooster 
        ? "Customer rated 4-5★. System automatically pre-opens the Google Maps review page with 5 stars selected, boosting local search rank!"
        : "Customer rated 1-3★. System immediately redirects them to a private owner WhatsApp inbox before public damage occurs.",
      targetUrl: redirect.targetUrl,
      isPublicBooster: redirect.isPublicBooster
    });
  };

  const handleSimulateMissedCall = (isAfterHours = false) => {
    play("click");
    const msg = MissedCallRescueEngine.generateRescueMessage(
      businessName,
      `https://loyalties.space/niche/${nicheKey}?source=missed_call`,
      isAfterHours
    );
    setMissedCallMessage(msg);
  };

  const handleStampLoyalty = () => {
    play("success");
    const next = loyaltyVisits >= 5 ? 1 : loyaltyVisits + 1;
    setLoyaltyVisits(next);
    const msg = LoyaltyPassEngine.generateVisitStampMessage(
      "Aarav",
      businessName,
      next,
      5,
      nicheKey === "boba" ? "Free Premium Beverage" : "Free VIP Session Perk",
      "GROWTH-VIP-REWARD"
    );
    setLoyaltyMessage(msg);
  };

  const handleGenerateReferral = () => {
    play("click");
    const msg = ReferralEngine.generateReferralInvite(
      "Pooja",
      businessName,
      500,
      `https://loyalties.space/niche/${nicheKey}?ref=friend_pooja`
    );
    setReferralInvite(msg);
  };

  const handleGenerateReactivator = () => {
    play("click");
    const msg = ReactivatorEngine.generateReactivationNudge(
      "Vikram",
      businessName,
      nicheLabel,
      `https://loyalties.space/niche/${nicheKey}/book`,
      15,
      35
    );
    setReactivatorMessage(msg);
  };

  // ─── LEAD MAGNET WEBHOOK DISPATCH ───
  const handleClaimLeadMagnet = async () => {
    if (!customBrandName.trim() || !customPhone.trim()) {
      toast.error("Please provide your Brand Name and WhatsApp Phone Number.");
      return;
    }

    play("success");
    setIsSubmittingLead(true);

    const whatsappMessage = `Hi! I want to lock in the ₹9,999 Growth Pack for *${customBrandName}* in *${customCity || "my city"}* (${nicheLabel}). Let's get our 5 Growth Multipliers and custom Next.js showcase live!`;

    // Fire Invisible CRM event
    await InvisibleCRMSync.dispatchCRMEvent({
      event: "HOT_LEAD_ESCALATED",
      lead: {
        id: `inbound_${Date.now()}`,
        businessName: customBrandName,
        phone: customPhone,
        city: customCity || "Delhi NCR",
        nicheKey,
        status: "replied",
        leadScore: 99,
        draftMessage: whatsappMessage,
        intentStatus: "PAYMENT_INITIATED",
        createdAt: new Date().toISOString(),
        source: "google_maps",
      },
      conversationSummary: `Inbound Lead Magnet capture on /niche/${nicheKey}/demo for ${customBrandName} (+${customPhone}).`,
    });

    setIsSubmittingLead(false);
    setIsCustomizeOpen(false);
    toast.success("Lead captured! Redirecting to founder WhatsApp...");

    window.open(`https://wa.me/919638812047?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  };

  return (
    <>
      {/* WRAPPED CONTENT */}
      {children}

      {/* ─────────────────────────────────────────────────────────────
          1. SLIDE-DOWN SIMULATED WHATSAPP PUSH NOTIFICATIONS (SCROLL HOOK)
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {activeNotification && (
          <motion.div
            initial={{ y: -80, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -80, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[99999] w-[92%] max-w-md pointer-events-auto cursor-pointer"
            onClick={() => {
              play("click");
              setIsSimulatorOpen(true);
              setActiveNotification(null);
            }}
          >
            <div className="glass-panel p-3.5 rounded-2xl border border-white/20 bg-[#0c101d]/95 backdrop-blur-2xl shadow-2xl flex items-start gap-3 relative overflow-hidden">
              <div className={cn("p-2.5 rounded-xl bg-gradient-to-br text-white shadow-md shrink-0", activeNotification.accentColor)}>
                <activeNotification.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h5 className="text-xs font-bold text-white truncate font-display">
                    {activeNotification.title}
                  </h5>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">
                    {activeNotification.timeAgo}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 font-mono mt-0.5 line-clamp-2 leading-relaxed">
                  {activeNotification.subtitle}
                </p>
                <span className="text-[9px] font-mono text-indigo-400 font-bold block mt-1">
                  ⚡ Tap to inspect live engine details ➔
                </span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveNotification(null);
                }}
                className="text-slate-400 hover:text-white p-1"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          2. FLOATING ACTION BUTTONS (CUSTOMIZE + SIMULATOR)
      ───────────────────────────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-[999] flex flex-col sm:flex-row items-end sm:items-center gap-2.5">
        
        {/* Floating Button 1: Customize For Your Brand */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            play("click");
            setIsCustomizeOpen(true);
          }}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-display font-extrabold text-xs tracking-wider shadow-2xl flex items-center gap-2 border border-white/20 cursor-pointer"
        >
          <Sparkles size={15} className="text-amber-300 animate-pulse" />
          <span>🚀 Personalize For Your Brand</span>
        </motion.button>

        {/* Floating Button 2: Test 5 Growth Engines */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            play("click");
            setIsSimulatorOpen(true);
            if (!reviewResult) handleTestReview(5);
            if (!missedCallMessage) handleSimulateMissedCall(false);
            if (!loyaltyMessage) handleStampLoyalty();
            if (!referralInvite) handleGenerateReferral();
            if (!reactivatorMessage) handleGenerateReactivator();
          }}
          className="px-4 py-3 rounded-2xl bg-[#0a0d18]/95 backdrop-blur-xl text-emerald-400 font-mono font-bold text-xs shadow-2xl flex items-center gap-2 border border-emerald-500/30 hover:border-emerald-400 cursor-pointer"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <Zap size={14} />
          <span>Test 5 Engines Live (₹9,999)</span>
        </motion.button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. LEAD MAGNET MODAL: [ CUSTOMIZE THIS FOR YOUR BRAND ]
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isCustomizeOpen && (
          <div className="fixed inset-0 z-[999999] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel w-full max-w-lg rounded-3xl border border-white/15 bg-[#090b14] shadow-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 blur-[100px] pointer-events-none" />

              <div className="flex justify-between items-start border-b border-white/[0.08] pb-4">
                <div>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 w-fit">
                    <Flame size={10} /> 1-CLICK BRAND TAILORING
                  </span>
                  <h3 className="text-xl font-extrabold text-white font-display mt-1">
                    Deploy Growth OS For Your Business
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    Niche: <strong className="text-indigo-400">{nicheLabel}</strong> • ₹9,999 One-Time
                  </p>
                </div>
                <button
                  onClick={() => setIsCustomizeOpen(false)}
                  className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 flex items-center justify-center cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="Your Business / Studio Name (e.g. Dark Needle Studio)"
                    value={customBrandName}
                    onChange={(e) => setCustomBrandName(e.target.value)}
                    className="h-12 pl-10 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500"
                  />
                </div>

                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="WhatsApp Phone Number (+91 98765 43210)"
                    value={customPhone}
                    onChange={(e) => setCustomPhone(e.target.value)}
                    className="h-12 pl-10 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500"
                  />
                </div>

                <div className="relative">
                  <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="City / Area (e.g. Bandra, Mumbai)"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    className="h-12 pl-10 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-300 p-3 bg-[#050609] rounded-2xl border border-white/[0.06]">
                <div className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> 5-Star Review Shield</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> 15s Missed Call Rescue</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> WhatsApp Loyalty Card</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> Direct 0% UPI Booking</div>
              </div>

              <Button
                onClick={handleClaimLeadMagnet}
                disabled={isSubmittingLead}
                className="w-full h-14 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-600 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 shadow-2xl cursor-pointer"
              >
                {isSubmittingLead ? (
                  <><Loader2 size={16} className="animate-spin" /> Provisioning Private Setup...</>
                ) : (
                  <>Claim My ₹9,999 Setup on WhatsApp <ArrowRight size={16} /></>
                )}
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          4. 5 GROWTH ENGINES INTERACTIVE TEST MODAL
      ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isSimulatorOpen && (
          <div className="fixed inset-0 z-[999999] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#090b14] shadow-2xl p-6 sm:p-8 space-y-6 relative"
            >
              {/* Header */}
              <div className="flex justify-between items-start border-b border-white/[0.08] pb-4">
                <div>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold">
                    GROWTH ENGINE SIMULATOR
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display mt-1">
                    Test the 5 Local Growth Engines Live
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    Demonstration for: <strong className="text-indigo-400">{businessName}</strong> ({nicheLabel})
                  </p>
                </div>
                <button
                  onClick={() => setIsSimulatorOpen(false)}
                  className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 flex items-center justify-center cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1 bg-[#050609] rounded-2xl border border-white/[0.08]">
                {[
                  { id: "review", label: "1. 5★ Review Shield" },
                  { id: "missed_call", label: "2. 15s Call Rescue" },
                  { id: "loyalty", label: "3. Loyalty Card" },
                  { id: "referral", label: "4. Viral Referral" },
                  { id: "reactivator", label: "5. Reactivator" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => { play("click"); setActiveTab(t.id as any); }}
                    className={cn(
                      "py-2 px-2 text-[10px] sm:text-[11px] font-mono font-bold rounded-xl transition-all cursor-pointer text-center",
                      activeTab === t.id
                        ? "bg-indigo-600 text-white shadow-md"
                        : "text-slate-400 hover:text-white"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* ENGINE 1: REVIEW SHIELD */}
              {activeTab === "review" && (
                <div className="space-y-4">
                  <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] space-y-3">
                    <p className="text-xs font-mono text-slate-300">
                      Tap a rating to test how the automated post-service WhatsApp review shield behaves:
                    </p>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleTestReview(star)}
                          className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all cursor-pointer border",
                            selectedStar === star
                              ? "bg-amber-400 text-slate-900 border-amber-300 scale-105"
                              : "bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/20"
                          )}
                        >
                          {star}★
                        </button>
                      ))}
                    </div>
                  </div>

                  {reviewResult && (
                    <div className={cn(
                      "p-4 rounded-2xl border font-mono text-xs space-y-2",
                      reviewResult.action === "BOOST_GOOGLE_MAPS"
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                        : "bg-amber-500/10 border-amber-500/30 text-amber-300"
                    )}>
                      <p className="font-bold uppercase tracking-wider">{reviewResult.heading}</p>
                      <p>{reviewResult.body}</p>
                      <p className="text-[10px] text-slate-400">Target Destination: {reviewResult.targetUrl}</p>
                    </div>
                  )}
                </div>
              )}

              {/* ENGINE 2: MISSED CALL RESCUE */}
              {activeTab === "missed_call" && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Button onClick={() => handleSimulateMissedCall(false)} className="text-xs bg-indigo-600 hover:bg-indigo-500">
                      Simulate Daytime Missed Call
                    </Button>
                    <Button onClick={() => handleSimulateMissedCall(true)} variant="outline" className="text-xs border-white/10 text-slate-300">
                      Simulate After 9:00 PM
                    </Button>
                  </div>
                  {missedCallMessage && (
                    <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] font-mono text-xs text-slate-200 whitespace-pre-wrap">
                      {missedCallMessage}
                    </div>
                  )}
                </div>
              )}

              {/* ENGINE 3: LOYALTY CARD */}
              {activeTab === "loyalty" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#050609] rounded-2xl border border-white/[0.06]">
                    <div>
                      <p className="text-xs font-mono font-bold text-white">Visit Stamps: {loyaltyVisits} / 5</p>
                      <p className="text-[10px] font-mono text-slate-400">UPI Payments automatically record stamps without app installs</p>
                    </div>
                    <Button onClick={handleStampLoyalty} className="text-xs bg-emerald-600 hover:bg-emerald-500">
                      +1 Log Visit Stamp
                    </Button>
                  </div>
                  {loyaltyMessage && (
                    <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] font-mono text-xs text-slate-200 whitespace-pre-wrap">
                      {loyaltyMessage}
                    </div>
                  )}
                </div>
              )}

              {/* ENGINE 4: VIRAL REFERRALS */}
              {activeTab === "referral" && (
                <div className="space-y-4">
                  <Button onClick={handleGenerateReferral} className="text-xs bg-indigo-600 hover:bg-indigo-500">
                    Generate &quot;Gift ₹500, Earn ₹500&quot; WhatsApp Card
                  </Button>
                  {referralInvite && (
                    <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] font-mono text-xs text-slate-200 whitespace-pre-wrap">
                      {referralInvite}
                    </div>
                  )}
                </div>
              )}

              {/* ENGINE 5: REACTIVATOR */}
              {activeTab === "reactivator" && (
                <div className="space-y-4">
                  <Button onClick={handleGenerateReactivator} className="text-xs bg-indigo-600 hover:bg-indigo-500">
                    Generate 35-Day Dead Customer Nudge
                  </Button>
                  {reactivatorMessage && (
                    <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] font-mono text-xs text-slate-200 whitespace-pre-wrap">
                      {reactivatorMessage}
                    </div>
                  )}
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
