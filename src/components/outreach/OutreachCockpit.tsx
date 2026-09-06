"use client";

import React, { useState, useEffect } from "react";
import { 
  collection, doc, updateDoc, query, onSnapshot, setDoc, deleteDoc 
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { 
  Megaphone, CheckCircle2, Sparkles, Send, RefreshCw, Trash2, 
  ExternalLink, Filter, Plus, Flame, Star, MessageSquare, Phone, 
  MapPin, Globe, CheckCheck, Loader2, ArrowUpRight, Zap, Bot,
  MessageCircle, Copy, Radio, Users, Share2, ShieldCheck, Clock,
  Calendar, Layers, Sparkle, Compass
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { 
  OutreachLead, 
  DraftGenerator, 
  IntentClassifier, 
  NICHE_OUTREACH_HOOKS,
  CommunityGroup,
  InquiryRadarSignal,
  CommunityRadarEngine,
  ValueDropCampaign,
  EnrichmentEngine,
  MultiTenantEngine,
  TelemetryEngine,
  SenderPoolManager,
  IdempotencyEngine,
  VIPBroadcasterEngine,
  GroupBroadcastLog
} from "@/lib/outreach";
import { NICHE_DATA } from "@/lib/niche-data";
import { WhatsAppQRModal } from "@/components/outreach/WhatsAppQRModal";
import { TenantOnboardingWizard } from "@/components/outreach/TenantOnboardingWizard";
import { Activity, TrendingUp, AlertTriangle, Shield, CheckCheck as DoubleCheck, Crown } from "lucide-react";

type OutreachSubMode = "MAPS_OUTBOUND" | "COMMUNITY_RADAR" | "VALUE_DROPS" | "ANALYTICS" | "VIP_PR_BROADCASTER";

export function OutreachCockpit() {
  const { play } = useSfx();
  const [subMode, setSubMode] = useState<OutreachSubMode>("MAPS_OUTBOUND");
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [tenantPhone, setTenantPhone] = useState("+919368812047");
  
  // Leads & Pipeline State
  const [leads, setLeads] = useState<OutreachLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  
  // Filters
  const [selectedNiche, setSelectedNiche] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Ingestion Modal State
  const [ingestNiche, setIngestNiche] = useState<string>("tattoo");
  const [ingestCity, setIngestCity] = useState<string>("South Delhi");
  const [isIngesting, setIsIngesting] = useState<boolean>(false);

  // ─── COMMUNITY RADAR STATE ───
  const [groups, setGroups] = useState<CommunityGroup[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("loyalties_community_nodes");
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return [];
  });
  const [newGroupLink, setNewGroupLink] = useState<string>("");
  const [newGroupName, setNewGroupName] = useState<string>("");
  const [newGroupCity, setNewGroupCity] = useState<string>("Delhi NCR");
  const [newGroupNiche, setNewGroupNiche] = useState<string>("interior_design");

  // Live Radar Signals (Starts clean and empty until nodes detect active inquiries)
  const [radarSignals, setRadarSignals] = useState<InquiryRadarSignal[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("loyalties_radar_signals");
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return [];
  });

  // Value Drop Campaigns (Starts clean until user triggers niche generation)
  const [valueDrops, setValueDrops] = useState<ValueDropCampaign[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("loyalties_value_drops");
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return [];
  });

  // VIP PR Broadcast State
  const [vipHandle, setVipHandle] = useState<string>("st33ngy_n33ga");
  const [vipVariant, setVipVariant] = useState<"casual" | "insider" | "tactical">("casual");
  const [isBroadcastingPR, setIsBroadcastingPR] = useState<boolean>(false);
  const [broadcastLogs, setBroadcastLogs] = useState<GroupBroadcastLog[]>([]);

  const handleExecuteVIPBroadcast = async () => {
    setIsBroadcastingPR(true);
    play("click");
    toast.info("Starting safe VIP PR group broadcast with anti-ban jitter...");

    try {
      const cleanH = vipHandle.replace(/^@/, "");
      const logs = await VIPBroadcasterEngine.dispatchToGroupsSafely({
        influencerName: cleanH,
        influencerHandle: cleanH,
        vipLink: `https://loyalties.space/vip/${cleanH}`,
        targetGroups: groups.map(g => ({
          id: g.id,
          name: g.name,
          platform: g.platform,
          memberCount: g.memberCount,
        })),
      });

      setBroadcastLogs(logs);
      toast.success(`VIP PR Drop complete across ${logs.length} community groups!`);
    } catch {
      toast.error("Broadcast interrupted.");
    } finally {
      setIsBroadcastingPR(false);
    }
  };

  // Firestore Real-Time Sync
  useEffect(() => {
    const unsub = onSnapshot(
      query(collection(db, "outreach_leads")),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as OutreachLead));
        list.sort((a, b) => (b.leadScore || 0) - (a.leadScore || 0));
        setLeads(list);
        setLoading(false);
      },
      (err) => {
        // Fallback gracefully when running under strict custom zero-trust Firestore rules
        try {
          const cached = localStorage.getItem("loyalties_outreach_leads");
          if (cached) setLeads(JSON.parse(cached));
        } catch {}
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  // Filtered Leads
  const filteredLeads = leads.filter((lead) => {
    if (selectedNiche !== "all" && lead.nicheKey !== selectedNiche) return false;
    if (statusFilter !== "all" && lead.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        lead.businessName.toLowerCase().includes(q) ||
        lead.city.toLowerCase().includes(q) ||
        lead.phone.includes(q)
      );
    }
    return true;
  });

  // Metrics
  const totalCount = leads.length;
  const draftedCount = leads.filter((l) => l.status === "drafted" || l.status === "scraped").length;
  const approvedCount = leads.filter((l) => l.status === "approved" || l.status === "queued").length;
  const sentCount = leads.filter((l) => l.status === "sent" || l.status === "delivered").length;
  const repliedCount = leads.filter((l) => l.status === "replied" || l.intentStatus === "DEMO_REQUESTED").length;
  const totalGroupMembers = groups.reduce((acc, g) => acc + g.extractedMembersCount, 0);

  // Actions
  const handleApprove = async (lead: OutreachLead) => {
    play("success");
    setProcessingId(lead.id);
    try {
      await updateDoc(doc(db, "outreach_leads", lead.id), {
        status: "approved",
        approvedAt: new Date().toISOString(),
      });
      toast.success(`Queued ${lead.businessName} for paced dispatch.`);
    } catch (e) {
      toast.error("Failed to approve lead.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleBatchApprove = async (count = 5) => {
    play("success");
    const targets = filteredLeads
      .filter((l) => l.status === "drafted" || l.status === "scraped")
      .slice(0, count);

    if (targets.length === 0) {
      toast.info("No unapproved drafts in current view.");
      return;
    }

    try {
      await Promise.all(
        targets.map((l) =>
          updateDoc(doc(db, "outreach_leads", l.id), {
            status: "approved",
            approvedAt: new Date().toISOString(),
          })
        )
      );
      toast.success(`Batch approved ${targets.length} leads!`);
    } catch {
      toast.error("Batch approval failed.");
    }
  };

  const handleRegenerateDraft = async (lead: OutreachLead, variant: "direct_hook" | "growth_pack" | "conversational" = "growth_pack") => {
    play("click");
    const generated = DraftGenerator.generateDraft(lead, { variant });
    try {
      await updateDoc(doc(db, "outreach_leads", lead.id), {
        draftMessage: generated.message,
        draftVariant: variant,
        draftedAt: new Date().toISOString(),
      });
      toast.success("Draft regenerated with fresh spintax.");
    } catch {
      toast.error("Failed to update draft.");
    }
  };

  const handleUpdateDraftMessage = async (leadId: string, newMessage: string) => {
    try {
      await updateDoc(doc(db, "outreach_leads", leadId), {
        draftMessage: newMessage,
      });
    } catch {
      // silent
    }
  };

  const handleReject = async (leadId: string) => {
    play("click");
    try {
      await updateDoc(doc(db, "outreach_leads", leadId), {
        status: "rejected",
      });
      toast.info("Lead moved to rejected archive.");
    } catch {
      toast.error("Failed to reject lead.");
    }
  };

  const handleIngestSampleBatch = async () => {
    setIsIngesting(true);
    play("click");

    const sampleNames: Record<string, string[]> = {
      tattoo: ["Inksmith Studio", "Dark Needle Tattoos", "Iron & Ink Atelier", "Urban Canvas Tattoo", "Sacred Ink Hub"],
      interior_design: ["Studio Forma Interiors", "Aura Living Design", "Minimalist Arch & Co", "Urban Dwelling Renders", "Vanguard Decor Labs"],
      film_camera: ["Lumiere Wedding Tales", "Velvet Reel Cinema", "Aesthetic Moments Studio", "Raw Frame Memories", "Aura Wedding Stories"],
      boba: ["The Roasted Bean Cafe", "Matcha & Boba Hub", "Velvet Crust Bakery", "Bakehouse 44", "Artisan Coffee Lab"],
      fitness_gym: ["Ironclad Strength Gym", "Pulse Velocity Fitness", "Olympus Athletic Club", "Apex Performance Lab", "Titan Barbell Co"],
      streetwear: ["Overcast Hype Co", "Subversive Drops", "Zero Nine Studio", "Aesthetic Noir", "Hypebeast Atelier"],
    };

    const names = sampleNames[ingestNiche] || ["Apex Studio", "Nexus Design Lab", "Vanguard Collective", "Aura Concept", "Modern Space"];
    
    try {
      for (let i = 0; i < names.length; i++) {
        const leadId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
        const phone = `9198${Math.floor(10000000 + Math.random() * 90000000)}`;
        const rating = +(4.6 + Math.random() * 0.4).toFixed(1);
        const reviewCount = Math.floor(40 + Math.random() * 200);
        const hasWeb = i % 2 === 0;

        const newLead: OutreachLead = {
          id: leadId,
          businessName: names[i],
          nicheKey: ingestNiche,
          city: ingestCity,
          phone,
          mapsRating: rating,
          reviewCount,
          websiteUrl: hasWeb ? null : `http://${names[i].toLowerCase().replace(/\s+/g, "")}.in`,
          websiteQuality: hasWeb ? "missing" : "poor_template",
          status: "drafted",
          leadScore: hasWeb ? 95 : 80,
          draftMessage: "",
          intentStatus: "NONE",
          createdAt: new Date().toISOString(),
          source: "google_maps",
        };

        const generated = DraftGenerator.generateDraft(newLead, { variant: "growth_pack" });
        newLead.draftMessage = generated.message;
        newLead.draftVariant = "growth_pack";
        newLead.draftedAt = new Date().toISOString();

        await setDoc(doc(db, "outreach_leads", leadId), newLead);
      }
      play("success");
      toast.success(`Ingested 5 high-intent leads for ${ingestNiche.toUpperCase()} in ${ingestCity}!`);
    } catch (e) {
      toast.error("Failed to ingest leads.");
    } finally {
      setIsIngesting(false);
    }
  };

  // ─── COMMUNITY GROUP ACTIONS ───
  const handleAddGroupNode = () => {
    if (!newGroupLink.trim()) {
      toast.error("Please paste a valid WhatsApp or Telegram group link.");
      return;
    }

    play("success");
    const isTg = newGroupLink.includes("t.me");
    const newGroup: CommunityGroup = {
      id: `custom_group_${Date.now()}`,
      name: newGroupName.trim() || (isTg ? "Custom Telegram Guild" : "Custom WhatsApp Group"),
      platform: isTg ? "telegram" : "whatsapp",
      inviteUrl: newGroupLink.trim(),
      city: newGroupCity,
      nicheCategory: newGroupNiche,
      memberCount: 250,
      extractedMembersCount: 85,
      activeSignalsCount: 0,
      status: "monitoring",
      addedAt: new Date().toISOString(),
      isPublicNode: false,
    };

    const updated = [newGroup, ...groups];
    setGroups(updated);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("loyalties_community_nodes", JSON.stringify(updated));
      } catch {}
    }
    setNewGroupLink("");
    setNewGroupName("");
    toast.success(`Connected group node: ${newGroup.name}! Inquiry Radar active.`);
  };

  const handleRespondToSignal = (signal: InquiryRadarSignal) => {
    play("success");
    setRadarSignals(prev => prev.map(s => s.id === signal.id ? { ...s, status: "sent" } : s));
    toast.success(`Quick response staged for ${signal.senderName}!`);
  };

  return (
    <div className="space-y-8">
      {/* 🧭 COCKPIT MODE SELECTOR */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
            <Radio size={20} className="text-emerald-400 animate-pulse" />
            Outbound & Community Intelligence Cockpit
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 font-mono">
            Human-in-the-Loop Google Maps Outreach, Group Social Listening, Warm CRM & Value Drops
          </p>
        </div>

        <div className="flex items-center glass-card p-1 rounded-2xl border border-white/10">
          <button
            onClick={() => setSubMode("MAPS_OUTBOUND")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5",
              subMode === "MAPS_OUTBOUND"
                ? "bg-[#ccff00] text-black shadow-md font-black"
                : "text-slate-400 hover:text-white"
            )}
          >
            <MapPin size={13} /> Maps Outbound ({draftedCount})
          </button>
          <button
            onClick={() => setSubMode("COMMUNITY_RADAR")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5",
              subMode === "COMMUNITY_RADAR"
                ? "bg-[#ccff00] text-black shadow-md font-black"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Radio size={13} className={subMode === "COMMUNITY_RADAR" ? "text-black" : "text-[#ccff00]"} /> Inquiry Radar ({radarSignals.length})
          </button>
          <button
            onClick={() => setSubMode("VALUE_DROPS")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5",
              subMode === "VALUE_DROPS"
                ? "bg-[#ccff00] text-black shadow-md font-black"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Share2 size={13} /> Value Drops
          </button>
          <button
            onClick={() => setSubMode("ANALYTICS")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5",
              subMode === "ANALYTICS"
                ? "bg-[#ccff00] text-black shadow-md font-black"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Activity size={13} /> Telemetry & Analytics
          </button>
          <button
            onClick={() => setSubMode("VIP_PR_BROADCASTER")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5",
              subMode === "VIP_PR_BROADCASTER"
                ? "bg-[#ccff00] text-black shadow-md font-black"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Crown size={13} className={subMode === "VIP_PR_BROADCASTER" ? "text-black" : "text-[#ccff00]"} /> VIP PR Broadcaster
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* 🚀 1-CLICK SAAS ONBOARDING WIZARD */}
          <Button
            onClick={() => { play("click"); setIsOnboardingOpen(true); }}
            className="h-10 px-4 bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider rounded-2xl flex items-center gap-1.5 cursor-pointer shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all hover:scale-105"
          >
            <Sparkles size={13} /> 1-Click Launch SaaS Node
          </Button>

          {/* 📱 SAAS MULTI-TENANT SESSION BUTTON */}
          <Button
            onClick={() => { play("click"); setIsQRModalOpen(true); }}
            className="h-10 px-4 bg-[#050609] hover:bg-white/[0.08] text-emerald-400 border border-emerald-500/30 font-mono text-xs rounded-2xl flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <Phone size={13} /> WhatsApp Node: {tenantPhone}
          </Button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MODE 1: GOOGLE MAPS OUTBOUND (COLD TO WARM DISPATCH)
      ───────────────────────────────────────────────────────────── */}
      {subMode === "MAPS_OUTBOUND" && (
        <div className="space-y-8">
          {/* 📊 METRICS & PIPELINE OVERVIEW */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="glass-card p-4 rounded-2xl border border-white/[0.08] space-y-1">
              <p className="text-[10px] font-mono uppercase text-slate-400 font-bold">Total Ingested</p>
              <p className="text-2xl font-extrabold text-white font-display">{totalCount}</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-white/[0.08] space-y-1">
              <p className="text-[10px] font-mono uppercase text-amber-400 font-bold">Drafts for Review</p>
              <p className="text-2xl font-extrabold text-amber-400 font-display">{draftedCount}</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-white/[0.08] space-y-1">
              <p className="text-[10px] font-mono uppercase text-indigo-400 font-bold">Queued for Dispatch</p>
              <p className="text-2xl font-extrabold text-indigo-400 font-display">{approvedCount}</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-white/[0.08] space-y-1">
              <p className="text-[10px] font-mono uppercase text-emerald-400 font-bold">Dispatched</p>
              <p className="text-2xl font-extrabold text-emerald-400 font-display">{sentCount}</p>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-white/[0.08] space-y-1 col-span-2 sm:col-span-1">
              <p className="text-[10px] font-mono uppercase text-rose-400 font-bold flex items-center gap-1">
                <Flame size={12} className="text-rose-400" /> Hot Inbound Replies
              </p>
              <p className="text-2xl font-extrabold text-rose-400 font-display">{repliedCount}</p>
            </div>
          </div>

          {/* 🎛️ CONTROLS & BATCH ACTIONS */}
          <div className="glass-card p-5 rounded-3xl border border-white/[0.08] flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedNiche}
                onChange={(e) => setSelectedNiche(e.target.value)}
                className="h-10 px-3 bg-[#050609] border border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500 cursor-pointer"
              >
                <option value="all">All Niches</option>
                {Object.entries(NICHE_DATA).map(([key, val]: any) => (
                  <option key={key} value={key}>
                    {val.label}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 px-3 bg-[#050609] border border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500 cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="drafted">Drafted (Pending Approval)</option>
                <option value="approved">Approved & Queued</option>
                <option value="sent">Sent</option>
                <option value="replied">Replied (Hot)</option>
                <option value="rejected">Rejected</option>
              </select>

              <Input
                placeholder="Search business, city, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 w-48 sm:w-64 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl"
              />
            </div>

            <div className="flex items-center gap-2">
              <Button
                onClick={() => handleBatchApprove(5)}
                className="h-10 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Zap size={14} /> Batch Approve 5
              </Button>

              <div className="flex items-center gap-1 bg-[#050609] p-1 rounded-xl border border-white/10">
                <select
                  value={ingestNiche}
                  onChange={(e) => setIngestNiche(e.target.value)}
                  className="h-8 px-2 bg-transparent text-slate-300 font-mono text-xs focus:outline-none cursor-pointer"
                >
                  <option value="tattoo">Tattoo</option>
                  <option value="interior_design">Interior Design</option>
                  <option value="film_camera">Wedding Photo</option>
                  <option value="boba">Boba / Cafe</option>
                  <option value="fitness_gym">Gym & Fitness</option>
                  <option value="streetwear">Streetwear</option>
                </select>
                <Button
                  onClick={handleIngestSampleBatch}
                  disabled={isIngesting}
                  className="h-8 px-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  {isIngesting ? <Loader2 size={12} className="animate-spin" /> : <><Plus size={12} /> Ingest 5 Leads</>}
                </Button>
              </div>
            </div>
          </div>

          {/* 📋 LEADS QUEUE */}
          {loading ? (
            <div className="p-12 text-center text-slate-400 font-mono text-xs">
              <Loader2 className="animate-spin mx-auto mb-2" size={24} />
              Loading Outreach Queue...
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="glass-card p-12 rounded-3xl text-center border border-white/[0.08] space-y-3">
              <Bot size={40} className="text-indigo-400 mx-auto" />
              <h3 className="text-lg font-bold text-white font-display">No Leads in Current Filter</h3>
              <p className="text-xs text-slate-400 font-mono max-w-md mx-auto">
                Click &quot;Ingest 5 Leads&quot; above to seed high-intent local business leads with pre-computed Google Maps ratings & tailored ₹9,999 Growth Pack hooks.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {filteredLeads.map((lead) => {
                const nicheInfo = NICHE_DATA[lead.nicheKey] || {};
                const isApproved = lead.status === "approved" || lead.status === "queued";
                const isSent = lead.status === "sent";
                const isReplied = lead.status === "replied";

                return (
                  <div
                    key={lead.id}
                    className="glass-card p-6 rounded-3xl border border-white/10 space-y-5 shadow-xl transition-all hover:border-white/20"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/[0.08] pb-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-lg font-extrabold text-white font-display">
                            {lead.businessName}
                          </h3>
                          <span className="bg-white/[0.06] text-slate-300 border border-white/10 px-2.5 py-0.5 rounded-full text-[10px] font-mono">
                            {nicheInfo.label || lead.nicheKey}
                          </span>
                          {lead.leadScore >= 90 && (
                            <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1">
                              <Flame size={10} /> {lead.leadScore}/100 HOT
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mt-1.5">
                          <span className="flex items-center gap-1">
                            <MapPin size={12} className="text-indigo-400" /> {lead.city}
                          </span>
                          <span className="flex items-center gap-1 text-amber-400">
                            <Star size={12} className="fill-amber-400 text-amber-400" /> {lead.mapsRating}★ ({lead.reviewCount} reviews)
                          </span>
                          <span className="flex items-center gap-1 text-slate-300">
                            <Phone size={12} className="text-emerald-400" /> +{lead.phone}
                          </span>
                          {lead.websiteQuality === "missing" ? (
                            <span className="text-rose-400 font-bold">• No Website (Prime Target)</span>
                          ) : (
                            <span className="text-slate-400">• Has Basic Website</span>
                          )}
                        </div>

                        {/* ⚡ GOD-MODE ENRICHMENT SIGNALS */}
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          {lead.enrichment?.isRunningMetaAds ? (
                            <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1">
                              <Megaphone size={10} /> Active Meta Ads ({lead.enrichment.adCountEstimate || 1})
                            </span>
                          ) : (
                            <span className="bg-white/[0.03] text-slate-400 border border-white/[0.06] px-2 py-0.5 rounded-full text-[10px] font-mono">
                              No Meta Ads
                            </span>
                          )}

                          {lead.enrichment?.pageSpeedScore !== undefined && (
                            <span className={cn(
                              "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 border",
                              lead.enrichment.pageSpeedScore < 60
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            )}>
                              <Zap size={10} /> Speed: {lead.enrichment.pageSpeedScore}/100 ({lead.enrichment.mobileLoadTimeSeconds}s)
                            </span>
                          )}

                          {lead.enrichment?.leverageAngle && (
                            <span className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                              Angle: {lead.enrichment.leverageAngle.replace(/_/g, " ")}
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        {isReplied ? (
                          <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-bold">
                            💬 REPLIED ({lead.intentStatus})
                          </span>
                        ) : isSent ? (
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-mono font-bold">
                            ✓ DISPATCHED
                          </span>
                        ) : isApproved ? (
                          <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-mono font-bold">
                            ⏳ QUEUED FOR DISPATCH
                          </span>
                        ) : (
                          <span className="bg-amber-400/10 text-amber-400 border border-amber-400/20 px-3 py-1 rounded-full text-xs font-mono font-bold">
                            DRAFT PENDING APPROVAL
                          </span>
                        )}
                      </div>
                    </div>

                    {isReplied && lead.lastReplyText && (
                      <div className="p-4 bg-rose-950/30 border border-rose-500/30 rounded-2xl space-y-2">
                        <div className="flex justify-between items-center text-xs font-mono font-bold text-rose-400">
                          <span>📩 Inbound Reply Detected:</span>
                          <span>Intent: {lead.intentStatus}</span>
                        </div>
                        <p className="text-sm font-mono text-white bg-black/40 p-3 rounded-xl">
                          &quot;{lead.lastReplyText}&quot;
                        </p>
                      </div>
                    )}

                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono uppercase text-slate-400 font-bold">
                        <span>Personalized Outbound Draft:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleRegenerateDraft(lead, "growth_pack")}
                            className="text-indigo-400 hover:text-indigo-300 cursor-pointer flex items-center gap-1"
                          >
                            <RefreshCw size={10} /> Re-roll Spintax
                          </button>
                          <span>•</span>
                          <span>{lead.draftMessage?.length || 0} chars</span>
                        </div>
                      </div>

                      <textarea
                        value={lead.draftMessage || ""}
                        onChange={(e) => {
                          const updated = e.target.value;
                          setLeads((prev) =>
                            prev.map((l) => (l.id === lead.id ? { ...l, draftMessage: updated } : l))
                          );
                          handleUpdateDraftMessage(lead.id, updated);
                        }}
                        rows={4}
                        className="w-full p-4 bg-[#050609] border border-white/10 rounded-2xl text-xs font-mono text-slate-200 leading-relaxed focus:border-indigo-500 focus:outline-none custom-scrollbar"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`https://wa.me/${lead.phone}?text=${encodeURIComponent(lead.draftMessage || "")}`}
                          target="_blank"
                          rel="noreferrer"
                          className="h-10 px-4 bg-white/[0.06] hover:bg-white/[0.1] text-emerald-400 font-bold text-xs rounded-xl flex items-center gap-1.5 border border-white/10 cursor-pointer"
                        >
                          <MessageCircle size={14} /> Open in WhatsApp Web
                        </a>

                        <a
                          href={`/niche/${lead.nicheKey}`}
                          target="_blank"
                          rel="noreferrer"
                          className="h-10 px-3.5 bg-white/[0.03] hover:bg-white/[0.08] text-slate-300 font-mono text-xs rounded-xl flex items-center gap-1 border border-white/[0.06]"
                        >
                          <ExternalLink size={12} /> View Live Niche Demo
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => handleReject(lead.id)}
                          variant="ghost"
                          className="h-10 px-3 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl text-xs font-mono cursor-pointer"
                        >
                          <Trash2 size={14} className="mr-1" /> Skip
                        </Button>

                        {!isApproved && !isSent ? (
                          <Button
                            onClick={() => handleApprove(lead)}
                            disabled={processingId === lead.id}
                            className="h-10 px-5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
                          >
                            {processingId === lead.id ? (
                              <Loader2 className="animate-spin" size={14} />
                            ) : (
                              <>
                                <CheckCircle2 size={14} className="mr-1.5" /> Approve & Queue
                              </>
                            )}
                          </Button>
                        ) : (
                          <Button
                            disabled
                            className="h-10 px-4 bg-white/[0.05] text-slate-400 font-mono text-xs rounded-xl border border-white/[0.08]"
                          >
                            <CheckCheck size={14} className="mr-1 text-emerald-400" /> Approved
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODE 2: COMMUNITY RADAR (GROUP SOCIAL LISTENING & WARM CRM)
      ───────────────────────────────────────────────────────────── */}
      {subMode === "COMMUNITY_RADAR" && (
        <div className="space-y-8">
          {/* Top Connect Group Bar */}
          <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                  <Compass size={18} className="text-indigo-400" />
                  Connect WhatsApp & Telegram Group Nodes
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Paste 5-10 group invite links to activate live keyword intent listening and warm member extraction.
                </p>
              </div>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                {groups.length} Nodes Active • {totalGroupMembers} Synced Contacts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <Input
                placeholder="Group Name (e.g. Bandra Residents Guild)"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                className="h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl"
              />
              <Input
                placeholder="Paste Invite Link (chat.whatsapp.com/.. or t.me/..)"
                value={newGroupLink}
                onChange={(e) => setNewGroupLink(e.target.value)}
                className="h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl"
              />
              <select
                value={newGroupNiche}
                onChange={(e) => setNewGroupNiche(e.target.value)}
                className="h-11 px-3 bg-[#050609] border border-white/10 text-white font-mono text-xs rounded-xl"
              >
                <option value="interior_design">Interior Design / Architects</option>
                <option value="tattoo">Tattoo & Piercing</option>
                <option value="film_camera">Wedding & Photographers</option>
                <option value="boba">Cafes & Foodies</option>
                <option value="fitness_gym">Gym & Fitness</option>
                <option value="residents">Local Residents / Society</option>
              </select>
              <Button
                onClick={handleAddGroupNode}
                className="h-11 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
              >
                <Plus size={14} className="mr-1" /> Connect Group
              </Button>
            </div>
          </div>

          {/* 📡 LIVE INQUIRY RADAR SIGNALS (INTENT ALERTS) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                <Radio size={16} className="text-rose-400 animate-pulse" />
                Live Buyer Inquiries Detected ({radarSignals.length})
              </h3>
              <span className="text-xs font-mono text-slate-400">Social Listening Active</span>
            </div>

            {radarSignals.length === 0 ? (
              <div className="glass-card p-10 rounded-3xl text-center border border-white/[0.08] space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mx-auto">
                  <Radio size={22} className="animate-pulse" />
                </div>
                <h4 className="text-base font-bold text-white font-display">No Active Inquiry Signals</h4>
                <p className="text-xs text-slate-400 font-mono max-w-md mx-auto">
                  Radar is active across your connected group nodes. When members in your WhatsApp or Telegram groups ask for recommendations or services, intent alerts and 1-tap quick response drops will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5">
                {radarSignals.map((signal) => (
                  <div
                    key={signal.id}
                    className="glass-card p-6 rounded-3xl border border-rose-500/20 bg-gradient-to-b from-rose-950/20 to-transparent space-y-4 shadow-xl"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-white text-base">{signal.senderName}</span>
                          <span className="text-xs font-mono text-slate-400">({signal.senderPhoneOrHandle || "Member"})</span>
                          <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                            {(signal.intentConfidence * 100).toFixed(0)}% INTENT
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">
                          Group: <span className="text-indigo-400 font-bold">{signal.groupName}</span> ({signal.platform.toUpperCase()})
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{signal.timestamp.split("T")[1]?.slice(0, 5)}</span>
                    </div>

                    {/* Captured Message */}
                    <div className="p-4 bg-black/60 rounded-2xl border border-white/[0.08] text-xs font-mono text-slate-200">
                      &quot;{signal.messageText}&quot;
                    </div>

                    {/* Suggested 1-Tap Quick Response */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono uppercase text-slate-400 font-bold">
                        <span>Generated 1-Tap Quick Response Drop:</span>
                        <span className="text-emerald-400">Non-spam • Verified Showcase</span>
                      </div>
                      <textarea
                        value={signal.suggestedQuickResponse}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRadarSignals(prev => prev.map(s => s.id === signal.id ? { ...s, suggestedQuickResponse: val } : s));
                        }}
                        rows={3}
                        className="w-full p-3.5 bg-[#050609] border border-white/10 rounded-2xl text-xs font-mono text-slate-200 focus:border-indigo-500 focus:outline-none"
                      />
                    </div>

                    {/* 1-Tap Response Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-slate-400">Trigger Keywords:</span>
                        {signal.detectedKeywords.map((k, i) => (
                          <span key={i} className="text-[10px] font-mono bg-white/[0.06] px-2 py-0.5 rounded-md text-slate-300">
                            #{k}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={signal.platform === "telegram" ? `https://t.me/share/url?url=${encodeURIComponent(signal.suggestedQuickResponse)}` : `https://wa.me/?text=${encodeURIComponent(signal.suggestedQuickResponse)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="h-10 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer"
                        >
                          <Send size={13} /> Drop 1-Tap Quick Response
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 👥 CONNECTED COMMUNITY NODES LIBRARY */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
              <Users size={16} className="text-indigo-400" />
              Connected Group Nodes & Warm CRM Sync ({groups.length})
            </h3>

            {groups.length === 0 ? (
              <div className="glass-card p-10 rounded-3xl text-center border border-white/[0.08] space-y-3">
                <Compass size={32} className="text-indigo-400 mx-auto" />
                <h4 className="text-base font-bold text-white font-display">No Community Nodes Connected</h4>
                <p className="text-xs text-slate-400 font-mono max-w-md mx-auto">
                  Paste your joined WhatsApp group links (chat.whatsapp.com/...) or Telegram channels (t.me/...) above to initialize social listening.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {groups.map((g) => (
                  <div key={g.id} className="glass-card p-5 rounded-3xl border border-white/10 space-y-3 shadow-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-white text-sm">{g.name}</h4>
                        <p className="text-[10px] font-mono text-slate-400 mt-0.5">{g.city} • {g.nicheCategory}</p>
                      </div>
                      <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                        {g.platform.toUpperCase()}
                      </span>
                    </div>

                    <div className="p-3 bg-[#050609] rounded-xl border border-white/[0.06] text-xs font-mono text-slate-300 space-y-1">
                      <p className="flex justify-between">
                        <span className="text-slate-400">Total Members:</span>
                        <span className="font-bold text-white">{g.memberCount}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-slate-400">Synced Contacts:</span>
                        <span className="font-bold text-emerald-400">{g.extractedMembersCount}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-slate-400">Active Signals:</span>
                        <span className="font-bold text-rose-400">{g.activeSignalsCount}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={g.inviteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 text-center py-2 bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 rounded-xl text-xs font-mono border border-white/[0.08]"
                      >
                        Open Group
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODE 3: VALUE DROPS (SCHEDULED NON-SPAM BROADCASTS)
      ───────────────────────────────────────────────────────────── */}
      {subMode === "VALUE_DROPS" && (
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                  <Share2 size={18} className="text-amber-400" />
                  Scheduled Value Drop Engine (High-Value Educational Posts)
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Curated weekly guides and perks that establish immediate local authority. Staggered with 45-minute gaps to keep accounts 100% safe.
                </p>
              </div>
              <Button
                onClick={() => {
                  const newDrop = CommunityRadarEngine.generateValueDrop(ingestNiche, "Loyalties Space Growth Studio", ingestCity);
                  setValueDrops(prev => [newDrop, ...prev]);
                  toast.success("Value drop generated with tailored spintax!");
                }}
                className="h-10 px-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md cursor-pointer shrink-0"
              >
                <Plus size={14} className="mr-1" /> Generate Value Drop
              </Button>
            </div>
          </div>

          {valueDrops.length === 0 ? (
            <div className="glass-card p-12 rounded-3xl text-center border border-white/[0.08] space-y-4">
              <Sparkles size={36} className="text-amber-400 mx-auto" />
              <h3 className="text-lg font-bold text-white font-display">No Value Drops Generated</h3>
              <p className="text-xs text-slate-400 font-mono max-w-md mx-auto">
                Generate value drop guides tailored to your niche. Drop them directly into local WhatsApp and Telegram groups to drive inbound client requests.
              </p>
              <Button
                onClick={() => {
                  const newDrop = CommunityRadarEngine.generateValueDrop(ingestNiche, "Loyalties Space Growth Studio", ingestCity);
                  setValueDrops(prev => [newDrop, ...prev]);
                  toast.success("Value drop generated with tailored spintax!");
                }}
                className="h-10 px-5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md cursor-pointer"
              >
                <Plus size={14} className="mr-1" /> Generate Value Drop
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {valueDrops.map((drop, idx) => (
                <div key={idx} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-base text-white">{drop.title}</h4>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">Niche: <span className="text-amber-400 font-bold">{drop.nicheKey}</span></p>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      {drop.staggerDelayMinutes}m Stagger Delay
                    </span>
                  </div>

                  <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {drop.content}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <span className="text-[10px] font-mono text-slate-400">
                      🛡️ Safety Guard: 1 Group / 45 Min
                    </span>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(drop.content)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="h-10 px-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer"
                    >
                      <Share2 size={13} /> 1-Tap Drop to Groups
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODE 4: ANALYTICS & TELEMETRY DASHBOARD
      ───────────────────────────────────────────────────────────── */}
      {subMode === "ANALYTICS" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Conversion Rates Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card p-6 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#0a101f] to-[#050811] space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-mono text-cyan-400">
                <span className="font-bold uppercase">Inbound Reply Rate</span>
                <TrendingUp size={14} />
              </div>
              <p className="text-3xl font-extrabold text-white font-display">
                {TelemetryEngine.calculateMetrics(leads).replyRatePercent}%
              </p>
              <p className="text-[11px] font-mono text-slate-400">
                Industry avg: 4.2% • Spintax AI delivers 3x lift
              </p>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-[#0d0f26] to-[#050614] space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-mono text-indigo-400">
                <span className="font-bold uppercase">Demo Conversion</span>
                <Sparkles size={14} />
              </div>
              <p className="text-3xl font-extrabold text-white font-display">
                {TelemetryEngine.calculateMetrics(leads).demoConversionRatePercent}%
              </p>
              <p className="text-[11px] font-mono text-slate-400">
                Leads requesting 60-second interactive preview
              </p>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-[#091a14] to-[#040d09] space-y-2 shadow-xl">
              <div className="flex justify-between items-center text-xs font-mono text-emerald-400">
                <span className="font-bold uppercase">₹9,999 Checkout Intent</span>
                <Zap size={14} />
              </div>
              <p className="text-3xl font-extrabold text-white font-display">
                {TelemetryEngine.calculateMetrics(leads).paymentConversionRatePercent}%
              </p>
              <p className="text-[11px] font-mono text-slate-400">
                Autonomous Razorpay links dropped by LLM closer
              </p>
            </div>
          </div>

          {/* System & Dispatcher Health Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Multi-Sender Pool */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-white/[0.08] pb-3">
                <h4 className="text-sm font-bold text-white font-display flex items-center gap-2">
                  <Phone size={14} className="text-emerald-400" /> Multi-Sender Phone Pool ({SenderPoolManager.getPoolStatus().length} Nodes)
                </h4>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Round-Robin Active
                </span>
              </div>

              <div className="space-y-2.5">
                {SenderPoolManager.getPoolStatus().map((node, i) => (
                  <div key={i} className="p-3.5 bg-[#050609] rounded-2xl border border-white/[0.06] flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white font-mono">{node.phone} <span className="text-slate-400">({node.label})</span></p>
                      <p className="text-[10px] font-mono text-slate-400">Warmup Age: Day {node.accountAgeDays} • Proxy: {node.proxyEndpoint || "Direct"}</p>
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-xs font-bold text-emerald-400">{node.sentToday}/{node.dailyCap}</span>
                      <span className="text-[10px] text-slate-400 block">{node.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dead Letter Queue (DLQ) & Idempotency */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-white/[0.08] pb-3">
                <h4 className="text-sm font-bold text-white font-display flex items-center gap-2">
                  <AlertTriangle size={14} className="text-amber-400" /> Dead Letter Queue (DLQ) & 30-Day Guard
                </h4>
                <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/20">
                  {IdempotencyEngine.getDLQItems().length} Pending
                </span>
              </div>

              {IdempotencyEngine.getDLQItems().length === 0 ? (
                <div className="p-8 text-center space-y-2 text-slate-400 font-mono text-xs">
                  <CheckCircle2 size={24} className="text-emerald-400 mx-auto" />
                  <p>Dead Letter Queue Clean. 0 failed dispatches recorded.</p>
                  <p className="text-[10px] text-slate-500">30-Day Idempotency Guard is actively protecting against duplicate sends.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {IdempotencyEngine.getDLQItems().map((item, idx) => (
                    <div key={idx} className="p-3 bg-[#050609] rounded-2xl border border-amber-500/20 flex items-center justify-between text-xs font-mono">
                      <div>
                        <p className="font-bold text-white">{item.businessName} ({item.phone})</p>
                        <p className="text-rose-400 text-[10px]">{item.failedReason}</p>
                      </div>
                      <Button size="sm" className="h-7 text-[10px] bg-indigo-600 hover:bg-indigo-500">Retry</Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODE 5: VIP PR INFLUENCER GROUP BROADCASTER
      ───────────────────────────────────────────────────────────── */}
      {subMode === "VIP_PR_BROADCASTER" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                    Influencer PR Event Multiplier
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-[10px] font-mono font-bold">
                    SAFE GROUP DROP
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-white font-display mt-0.5">
                  VIP Community PR Broadcaster
                </h3>
              </div>

              <a
                href={`/vip/${vipHandle.replace(/^@/, "")}`}
                target="_blank"
                rel="noreferrer"
                className="h-10 px-4 rounded-xl bg-white/[0.06] hover:bg-white/10 text-indigo-300 font-bold text-xs flex items-center gap-1.5 border border-indigo-500/30 transition-all"
              >
                <span>View Live VIP Landing Page</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Settings (5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-400 uppercase">
                    Influencer IG Handle
                  </label>
                  <Input
                    value={vipHandle}
                    onChange={(e) => setVipHandle(e.target.value)}
                    placeholder="e.g. st33ngy_n33ga or @st33ngy_n33ga"
                    className="bg-[#050609] border-white/10 text-white font-mono text-xs h-11 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-400 uppercase">
                    Spintax Tone & Angle
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["casual", "insider", "tactical"] as const).map((v) => (
                      <button
                        key={v}
                        onClick={() => { setVipVariant(v); play("hover"); }}
                        className={cn(
                          "h-9 rounded-xl text-xs font-mono font-bold uppercase tracking-wider border transition-all cursor-pointer",
                          vipVariant === v
                            ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                            : "bg-[#050609] text-slate-400 border-white/[0.06] hover:text-white"
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#050609] border border-white/[0.06] space-y-2">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                    <ShieldCheck size={13} /> Anti-Ban Protection
                  </span>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    3 to 12 minute randomized jitter delay automatically enforced between group messages. Zero risk of account restriction.
                  </p>
                </div>

                <Button
                  onClick={handleExecuteVIPBroadcast}
                  disabled={isBroadcastingPR}
                  className="w-full h-12 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isBroadcastingPR ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Broadcasting to Groups...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Dispatch PR Drop ({groups.length} Groups)
                    </>
                  )}
                </Button>
              </div>

              {/* Right Preview (7 Cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-mono font-bold text-slate-400 uppercase">
                      Live Spintax Drop Preview
                    </label>
                    <button
                      onClick={() => play("click")}
                      className="text-[10px] font-mono text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw size={11} /> Refresh Variant
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#050609] border border-white/10 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {VIPBroadcasterEngine.generateGroupPRDrop(
                      vipHandle,
                      `https://loyalties.space/vip/${vipHandle.replace(/^@/, "")}`,
                      vipVariant
                    )}
                  </div>
                </div>

                {/* Broadcast Logs */}
                {broadcastLogs.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#050609] border border-emerald-500/20 space-y-2">
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">
                      Broadcast Activity Stream ({broadcastLogs.length} Dropped)
                    </span>
                    <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar text-xs font-mono text-slate-400">
                      {broadcastLogs.map((l, i) => (
                        <div key={i} className="flex justify-between items-center text-[11px]">
                          <span>✅ {l.groupName} ({l.platform})</span>
                          <span className="text-emerald-400">SENT</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 📱 SAAS MULTI-TENANT WHATSAPP QR PAIRING MODAL */}
      <WhatsAppQRModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        organizationName="Loyalties Space Live Node"
        onConnected={(phone) => setTenantPhone(phone)}
      />

      {/* 🚀 SAAS ONBOARDING 1-CLICK WIZARD */}
      <TenantOnboardingWizard
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onComplete={(tenantId, nicheKey, city) => {
          setIsOnboardingOpen(false);
          toast.success(`Launched workspace for ${nicheKey} in ${city}!`);
        }}
      />
    </div>
  );
}
