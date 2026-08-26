"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Bot, Sparkles, Terminal, CheckCircle2, ChevronRight,
  Zap, Copy, CheckCheck, RefreshCw, Send, ArrowRight,
  BookOpen, ShieldCheck, Flame, Smartphone, Globe, HardDrive,
  MessageSquare, Radio, Award, Compass, Search, ExternalLink,
  Target, Cpu, Layers, ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";

interface AIKnowledgeTopic {
  id: string;
  category: "PLAYBOOKS" | "OUTREACH" | "GROWTH_ENGINES" | "OBJECTIONS" | "TECH_SETUP";
  categoryLabel: string;
  title: string;
  promptChip: string;
  summary: string;
  actionSteps: string[];
  copySnippet?: string;
  toolActionLink?: {
    label: string;
    href: string;
  };
}

const KNOWLEDGE_BASE: AIKnowledgeTopic[] = [
  // ─── PLAYBOOK STRATEGY ───
  {
    id: "pb_maps_dominator",
    category: "PLAYBOOKS",
    categoryLabel: "Tactical Playbooks",
    title: "Google Maps Domination Blueprint",
    promptChip: "How to close ₹15,000 Local SEO retainers?",
    summary: "Audit local shops with low review velocity or unclaimed profiles. Offer the 5-Star Google Review Shield + geo-tagged keyword optimization with 0% risk guarantee.",
    actionSteps: [
      "1. Run lead scraper on target area (e.g., Tattoo Studios in South Delhi).",
      "2. Identify businesses with high ratings but <50 reviews or slow sites.",
      "3. Send Spintax Variant 1 highlighting their missing digital capture.",
      "4. Deploy 5-Star Review Shield flow to auto-intercept negative ratings."
    ],
    copySnippet: "Hey [Name], noticed your studio on Google Maps. You have 4.8★ but only 34 reviews, meaning competitor studios 2km away are taking 70% of high-intent search clicks. We deploy an automated Google Review booster for ₹9,999. Want the 60s demo?",
    toolActionLink: { label: "Open Maps Dominator Playbook", href: "/dashboard" }
  },
  {
    id: "pb_cafe_loyalty",
    category: "PLAYBOOKS",
    categoryLabel: "Tactical Playbooks",
    title: "WhatsApp Cafe Loyalty SaaS",
    promptChip: "How to set up WhatsApp stamp cards for cafes?",
    summary: "Replace lost paper cards with an app-free WhatsApp loyalty stamp card. Customers scan a table QR code and receive automated visit stamps + birthday rewards.",
    actionSteps: [
      "1. Print table QR codes linking to business WhatsApp bot.",
      "2. Auto-record customer visits using their phone number.",
      "3. Send 30-day dead customer reactivation nudge on Day 31.",
      "4. Charge cafe ₹4,999 setup + ₹2,499/mo management retainer."
    ],
    copySnippet: "Hey [Cafe Owner], loved your coffee spot! Noticed you don't have a digital loyalty program. We built a 0-app WhatsApp stamp card that brings 40% more repeat customers. Can I send the live demo?",
    toolActionLink: { label: "Test Boba & Cafe Demo", href: "/niche/boba/demo" }
  },
  {
    id: "pb_influencer_pr",
    category: "PLAYBOOKS",
    categoryLabel: "Tactical Playbooks",
    title: "VIP Influencer PR Broadcaster",
    promptChip: "How to broadcast influencer Reels to 50+ groups?",
    summary: "When an influencer posts about your OS, turn it into a community PR event. Safely broadcast it to joined WhatsApp/Telegram groups using 3-12 min anti-ban jitter.",
    actionSteps: [
      "1. Create dynamic route at /vip/[handle] with embedded Reel proof.",
      "2. Use VIPBroadcasterEngine to generate conversational Spintax drops.",
      "3. Schedule dispatch across target groups with safe jitter pacing.",
      "4. Inbound inquiries hit WhatsApp pre-filled with the VIP claim link."
    ],
    copySnippet: "Hey guys, did anyone catch @naina's recent breakdown of the zero-commission growth engine? Grabbed their private VIP pass link if anyone needs it: https://loyalties.network/vip/naina",
    toolActionLink: { label: "Open VIP PR Page", href: "/vip/naina" }
  },

  // ─── LEAD GEN & OUTREACH ───
  {
    id: "outreach_god_mode",
    category: "OUTREACH",
    categoryLabel: "Outbound & Lead Gen",
    title: "God-Mode Diagnostic Scoring",
    promptChip: "How does the PageSpeed & Meta Ads diagnostic work?",
    summary: "The engine runs automated free audits on lead websites. Leads spending money on Meta Ads with slow pages get a 98/100 God-Mode score because they are burning ad budget on bounce.",
    actionSteps: [
      "1. Free Google PageSpeed API measures mobile load time in ms.",
      "2. Meta Ad Library inspects if the business is actively running paid ads.",
      "3. Spintax Variant 4 triggers: 'Your ads land on a 7s slow page...'",
      "4. Pitch the sub-second Next.js 16 container at ₹9,999."
    ],
    copySnippet: "Audit observation: Your Instagram ad traffic lands on a page taking 5.8s to load on mobile. You're losing over 50% of ad clicks before the page loads. We built a 100/100 speed Next.js setup with 0% UPI checkout. Want the preview?",
    toolActionLink: { label: "Open Outreach Cockpit", href: "/overseer" }
  },

  // ─── 5 GROWTH ENGINES ───
  {
    id: "growth_5_engines",
    category: "GROWTH_ENGINES",
    categoryLabel: "5-Engine Machine",
    title: "The 5-Engine Local Growth Architecture",
    promptChip: "Explain all 5 automated growth engines",
    summary: "The core product that closes clients at ₹9,999: Google Maps #1 SEO + 5-Star Shield, 15-sec Missed Call Rescue, 30-day Reactivator, WhatsApp Loyalty Card, and Viral Referrals.",
    actionSteps: [
      "Engine 1: 5-Star Review Shield (Bad reviews routed to private WhatsApp).",
      "Engine 2: 15-Second Missed Call & After-Hours Auto Rescue.",
      "Engine 3: 30/60-Day Dead Customer Re-engagement SMS/WhatsApp.",
      "Engine 4: No-App WhatsApp Digital Visit Stamp Card.",
      "Engine 5: 1-Click 'Bring a Friend' Viral Referral Pass."
    ],
    toolActionLink: { label: "Simulate Growth Engines", href: "/niche/tattoo/demo" }
  },

  // ─── OBJECTION HANDLING ───
  {
    id: "obj_too_expensive",
    category: "OBJECTIONS",
    categoryLabel: "Closing & Objections",
    title: "Overcoming 'Too Expensive / No Budget'",
    promptChip: "What to say when client says '₹9,999 is too much'?",
    summary: "Reframe the ₹9,999 as a one-time asset that pays for itself with 2 new customers, compared to paying ₹30,000+ to agencies or 25% commissions to aggregators.",
    actionSteps: [
      "1. Acknowledge and reframe from cost to customer acquisition.",
      "2. Calculate ROI: 'How much is 1 new client worth to you? ₹3,000? 3 clients recover your entire setup.'",
      "3. Highlight ZERO ongoing subscription fees vs monthly SaaS.",
      "4. Offer direct UPI / Razorpay link for immediate booking."
    ],
    copySnippet: "Understood! Most studios spend ₹15k-₹20k on ads that leak. If our missed call rescue and review shield brings you just 2 extra bookings this month, the entire ₹9,999 setup is 100% paid for. Plus, zero monthly fees. Ready to lock in your slot?",
    toolActionLink: { label: "View Autonomous Closer", href: "/overseer" }
  },

  // ─── TECH SETUP ───
  {
    id: "tech_zero_cloud",
    category: "TECH_SETUP",
    categoryLabel: "Zero-Cloud Infrastructure",
    title: "Zero-Cloud Baileys WhatsApp Daemon",
    promptChip: "How to run the local WhatsApp dispatcher?",
    summary: "Safe headless Node.js daemon with 3-7 min human jitter delays, simulated keystrokes, and 30-day duplicate protection. Zero SaaS subscription cost.",
    actionSteps: [
      "1. Run lead generation: npm run outreach:ingest -- --niche=tattoo",
      "2. Review and approve drafts in the Outreach Cockpit UI.",
      "3. Start dispatcher daemon: npx tsx scripts/whatsapp-dispatcher.ts",
      "4. Daemon reads data/leads_queue.json and sends safely during business hours."
    ],
    copySnippet: "npx tsx scripts/whatsapp-dispatcher.ts",
    toolActionLink: { label: "Open Overseer Console", href: "/overseer" }
  }
];

export default function AIAdvisorPage() {
  const { play } = useSfx();
  const [selectedTopic, setSelectedTopic] = useState<AIKnowledgeTopic>(KNOWLEDGE_BASE[0]);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [copied, setCopied] = useState(false);
  const [customQuery, setCustomQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const categories = ["ALL", "PLAYBOOKS", "OUTREACH", "GROWTH_ENGINES", "OBJECTIONS", "TECH_SETUP"];

  const filteredTopics = activeCategory === "ALL" 
    ? KNOWLEDGE_BASE 
    : KNOWLEDGE_BASE.filter(t => t.category === activeCategory);

  const handleSelectTopic = (topic: AIKnowledgeTopic) => {
    play("hover");
    setIsThinking(true);
    setTimeout(() => {
      setSelectedTopic(topic);
      setIsThinking(false);
      play("click");
    }, 200);
  };

  const handleCopySnippet = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    play("click");
    toast.success("COPIED TO CLIPBOARD", { description: "Ready to drop into chat or WhatsApp." });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 font-sans selection:bg-indigo-600 selection:text-white relative">
      
      {/* ─── AMBIENT GLOW ─── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-indigo-600/15 via-purple-600/5 to-transparent blur-[140px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/8 blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        
        {/* ─── TOP HUD HEADER ─── */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#ccff00]/40 shadow-xl shadow-[#ccff00]/20 bg-[#09090f] shrink-0">
              <Image 
                src="/avatars/cyber_1.jpg" 
                alt="AURA AI" 
                fill 
                className="object-cover"
              />
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#ccff00] border-2 border-[#050508] rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#ccff00] uppercase tracking-widest">AURA // EXORRHIZA AI ARCHITECT</span>
                <span className="px-2 py-0.5 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/25 text-[#ccff00] text-[10px] font-mono font-bold">
                  AUTONOMOUS COPILOT ONLINE
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display mt-0.5">
                Strategic Growth Advisor
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              href="/dashboard"
              className="h-10 px-4 rounded-xl bg-white/[0.06] hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs flex items-center gap-2 border border-white/10 transition-all"
            >
              <BookOpen size={14} /> Playbooks Hub
            </Link>
            <Link 
              href="/overseer"
              className="h-10 px-4 rounded-xl bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all cursor-pointer hover:scale-105"
            >
              <Terminal size={14} /> Overseer Cockpit
            </Link>
          </div>
        </div>

        {/* ─── CATEGORY CHIPS ─── */}
        <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); play("hover"); }}
              className={cn(
                "h-9 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap border shrink-0",
                activeCategory === cat
                  ? "bg-[#ccff00] text-black border-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.3)] font-black"
                  : "bg-[#09090f] text-slate-400 border-white/[0.08] hover:text-white hover:border-white/20"
              )}
            >
              {cat.replace("_", " ")}
            </button>
          ))}
        </div>

        {/* ─── DUAL HUD MAIN CONTAINER ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ─── LEFT PANEL: TOPIC SELECTION & SYSTEM STATE (4 COLS) ─── */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* 1-Click Option Prompt Chips */}
            <div className="p-5 rounded-3xl bg-[#0e121b] border border-white/[0.08] space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Select Strategy Topic
                </span>
                <span className="text-[10px] font-mono text-indigo-400">
                  {filteredTopics.length} AVAILABLE
                </span>
              </div>

              <div className="space-y-2 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
                {filteredTopics.map((t) => {
                  const isSelected = selectedTopic.id === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => handleSelectTopic(t)}
                      className={cn(
                        "w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between group",
                        isSelected
                          ? "bg-indigo-600/15 border-indigo-500 text-white shadow-lg shadow-indigo-500/10"
                          : "bg-[#050609] border-white/[0.06] text-slate-400 hover:text-slate-200 hover:border-white/20"
                      )}
                    >
                      <div className="space-y-1 pr-2">
                        <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase block">
                          {t.categoryLabel}
                        </span>
                        <h4 className="text-xs font-bold font-display group-hover:text-indigo-300 transition-colors">
                          {t.promptChip}
                        </h4>
                      </div>
                      <ChevronRight size={14} className={cn("shrink-0 transition-transform", isSelected ? "text-indigo-400 translate-x-1" : "text-slate-600")} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* System Status Tracker: What's Already Done */}
            <div className="p-5 rounded-3xl bg-[#0e121b] border border-white/[0.08] space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <Cpu size={14} className="text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                    System State & Telemetry
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">ARMED</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { label: "Google PageSpeed Diagnostic", status: "Active (0 Cost)", done: true },
                  { label: "20+ Interactive Playbooks", status: "1-Click Ready", done: true },
                  { label: "5-Engine Growth Simulator", status: "Active on Demos", done: true },
                  { label: "30-Day Anti-Spam Idempotency", status: "Enforced", done: true },
                  { label: "VIP PR Group Broadcaster", status: "Ready to Dispatch", done: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-[#050609] border border-white/[0.04] text-xs">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-400" />
                      <span className="text-slate-300 font-sans text-xs">{item.label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400/80">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ─── RIGHT PANEL: INTERACTIVE AI STRATEGY CORE (8 COLS) ─── */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0e121b] border border-white/10 space-y-6 shadow-2xl relative overflow-hidden">
              
              {/* Header Badge */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
                    {selectedTopic.categoryLabel} // ADVISOR INTELLIGENCE
                  </span>
                  <h2 className="text-2xl font-extrabold text-white font-display mt-0.5">
                    {selectedTopic.title}
                  </h2>
                </div>

                {selectedTopic.toolActionLink && (
                  <Link
                    href={selectedTopic.toolActionLink.href}
                    className="h-9 px-4 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg"
                  >
                    <span>{selectedTopic.toolActionLink.label}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>

              {/* Strategy Summary */}
              <div className="p-4 rounded-2xl bg-[#050609] border border-white/[0.08] space-y-2">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Tactical Summary
                </span>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {selectedTopic.summary}
                </p>
              </div>

              {/* Step-by-Step Action Execution Checklist */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Recommended Execution Steps
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedTopic.actionSteps.map((step, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-[#050609] border border-white/[0.06] flex items-start gap-3">
                      <div className="w-5 h-5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs font-mono font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ready-to-use Script / Spintax Hook */}
              {selectedTopic.copySnippet && (
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                      Ready-to-Deploy Pitch / Script
                    </span>
                    <button
                      onClick={() => handleCopySnippet(selectedTopic.copySnippet!)}
                      className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
                    >
                      {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
                      <span>{copied ? "Copied" : "Copy Script"}</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#050609] border border-white/[0.08] font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {selectedTopic.copySnippet}
                  </div>
                </div>
              )}

              {/* Next Move Call to Action */}
              <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-left">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Your Next Move</span>
                  <span className="text-xs font-bold text-slate-300">Trigger this automated workflow in Overseer or Demos</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  {selectedTopic.toolActionLink ? (
                    <Link
                      href={selectedTopic.toolActionLink.href}
                      className="w-full sm:w-auto h-11 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all"
                    >
                      Execute Workflow <ArrowRight size={15} />
                    </Link>
                  ) : (
                    <Link
                      href="/overseer"
                      className="w-full sm:w-auto h-11 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all"
                    >
                      Open Overseer <ArrowRight size={15} />
                    </Link>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
