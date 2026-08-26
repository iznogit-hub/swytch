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
    categoryLabel: "Strategy Guides",
    title: "How to Rank Local Businesses #1 on Google Maps",
    promptChip: "How to get ₹15,000 monthly local SEO clients?",
    summary: "Find local shops near you that have good ratings but very few reviews or slow websites. Offer them a 5-star Google review booster and local search optimization with zero risk.",
    actionSteps: [
      "1. Search target local businesses on Google Maps (e.g. Tattoo studios, Salons, or Cafes in your city).",
      "2. Look for shops with 4.5+ stars but less than 40 reviews or no proper website.",
      "3. Send them a friendly WhatsApp message showing how nearby competitors are taking their customers.",
      "4. Set up an automated 5-star Google review booster to collect positive ratings from happy customers."
    ],
    copySnippet: "Hi [Name], I noticed your business on Google Maps. You have a great 4.8★ rating, but only 34 reviews. Nearby shops with 150+ reviews are getting most of the customers searching in your area. We set up an automated 5-star Google Review booster for ₹9,999 one-time. Can I send you a 1-minute video demo?",
    toolActionLink: { label: "View Maps Ranking Guide", href: "/dashboard" }
  },
  {
    id: "pb_cafe_loyalty",
    category: "PLAYBOOKS",
    categoryLabel: "Strategy Guides",
    title: "WhatsApp Loyalty Program for Cafes & Restaurants",
    promptChip: "How to set up WhatsApp stamp cards for cafes?",
    summary: "Replace lost paper punch cards with digital WhatsApp stamp cards. Customers scan a table QR code on their phone to collect visit stamps and get birthday offers without downloading any app.",
    actionSteps: [
      "1. Place smart table QR cards on cafe tables that open WhatsApp directly.",
      "2. Automatically record customer visits using their phone number.",
      "3. Send an automated reminder message to customers who have not visited in 30 days.",
      "4. Charge the cafe ₹4,999 setup + ₹2,499/month for monthly customer broadcasts."
    ],
    copySnippet: "Hi [Cafe Owner], love your coffee spot! I noticed you don't have a digital loyalty program yet. We built a zero-app WhatsApp stamp card where customers get points every time they visit. It brings back 40% more repeat customers. Can I share a quick live demo with you?",
    toolActionLink: { label: "Try Cafe Demo", href: "/niche/boba/demo" }
  },
  {
    id: "pb_influencer_pr",
    category: "PLAYBOOKS",
    categoryLabel: "Strategy Guides",
    title: "Getting Clients from Influencer Videos",
    promptChip: "How to share influencer Reels across business groups?",
    summary: "When a creator or influencer posts a video praising your work, create a dedicated VIP link. Safely share it across WhatsApp and Telegram groups with smart delays so your number stays protected.",
    actionSteps: [
      "1. Create a dedicated landing page for the influencer (e.g. /vip/influencer_name).",
      "2. Write a short, natural recommendation message linking to the VIP pass.",
      "3. Share it across relevant business groups with 3-12 min natural delays.",
      "4. Direct all interested leads straight to your WhatsApp inbox."
    ],
    copySnippet: "Hey everyone, did anyone see @naina's video on how local businesses are saving 20% commission on orders? I got their private VIP link if anyone wants to check it out: https://loyalties.network/vip/naina",
    toolActionLink: { label: "View VIP Demo Page", href: "/vip/naina" }
  },

  // ─── LEAD GEN & OUTREACH ───
  {
    id: "outreach_god_mode",
    category: "OUTREACH",
    categoryLabel: "Finding Clients",
    title: "Free Website Speed & Ad Audit",
    promptChip: "How to pitch businesses spending money on slow websites?",
    summary: "Run a free test on a local business website. If they are spending money running Instagram or Facebook ads but their website takes 6+ seconds to load on mobile, show them how much money they are losing.",
    actionSteps: [
      "1. Run a free Google PageSpeed test to check mobile load time.",
      "2. Check Meta Ad Library to see if the business is actively running paid ads.",
      "3. Send a message: 'Your Instagram ads land on a page taking 6 seconds to load...'",
      "4. Offer them a super-fast website that loads in under 1 second for ₹9,999."
    ],
    copySnippet: "Hi! I saw your Instagram ad today, but noticed your website takes 5.8 seconds to load on mobile phones. You are losing over 50% of people who click your ad before the page even opens. We build super-fast websites that load in under 1 second with direct UPI payment. Would you like to see a quick preview?",
    toolActionLink: { label: "Open Message Sender", href: "/overseer" }
  },

  // ─── 5 GROWTH ENGINES ───
  {
    id: "growth_5_engines",
    category: "GROWTH_ENGINES",
    categoryLabel: "5 Growth Tools",
    title: "The 5 Tools that Bring Repeat Customers",
    promptChip: "Explain all 5 automated growth tools",
    summary: "The 5 tools included in the ₹9,999 Growth Pack: #1 Google Maps SEO + 5-Star Review Booster, 15-sec Missed Call Reply, 30-day Inactive Customer Reminder, WhatsApp Digital Loyalty Card, and 1-Click Referral Pass.",
    actionSteps: [
      "Tool 1: 5-Star Review Booster (Unhappy customers routed to private WhatsApp to fix issues first).",
      "Tool 2: 15-Second Missed Call & After-Hours WhatsApp Auto-Reply.",
      "Tool 3: 30/60-Day Inactive Customer Reminder Messages on WhatsApp.",
      "Tool 4: No-App WhatsApp Digital Visit Stamp Card.",
      "Tool 5: 1-Click 'Bring a Friend' Referral Pass for Customers."
    ],
    toolActionLink: { label: "Try Growth Simulator", href: "/niche/tattoo/demo" }
  },

  // ─── OBJECTION HANDLING ───
  {
    id: "obj_too_expensive",
    category: "OBJECTIONS",
    categoryLabel: "Handling Objections",
    title: "What to Say When a Client Says 'Too Expensive'",
    promptChip: "How to respond when client says '₹9,999 is too much'?",
    summary: "Explain that ₹9,999 is a one-time investment that pays for itself with just 2-3 new customers, compared to paying ₹25,000+ to agencies or 25% commissions to food/service aggregators.",
    actionSteps: [
      "1. Acknowledge their concern calmly.",
      "2. Calculate ROI: 'How much is 1 new customer worth to you? Just 2-3 new bookings recover your entire cost.'",
      "3. Emphasize that there are ZERO monthly fees compared to other software.",
      "4. Send a direct UPI payment link to book their setup slot."
    ],
    copySnippet: "I completely understand! Many business owners spend ₹15,000 every month on ads that don't convert. If our missed-call auto reply and 5-star review booster brings you just 2 extra customers this month, the entire ₹9,999 setup is 100% paid for. Plus, there are zero monthly fees. Shall I book your setup slot today?",
    toolActionLink: { label: "View Message Templates", href: "/overseer" }
  },

  // ─── TECH SETUP ───
  {
    id: "tech_zero_cloud",
    category: "TECH_SETUP",
    categoryLabel: "Simple Technical Setup",
    title: "How to Run the Safe WhatsApp Message Sender",
    promptChip: "How to send automated WhatsApp messages safely?",
    summary: "A safe, automated WhatsApp script that sends messages with natural 3-7 min delays, random variations, and duplicate protection so your account stays 100% safe.",
    actionSteps: [
      "1. Generate your target lead list inside the dashboard.",
      "2. Review and approve message drafts in the Message Sender UI.",
      "3. Start the safe dispatcher script during business hours.",
      "4. The system automatically sends messages with natural human-like delays."
    ],
    copySnippet: "npx tsx scripts/whatsapp-dispatcher.ts",
    toolActionLink: { label: "Open Message Sender Console", href: "/overseer" }
  }
];

export default function AIAdvisorPage() {
  const { play } = useSfx();
  const [selectedTopic, setSelectedTopic] = useState<AIKnowledgeTopic>(KNOWLEDGE_BASE[0]);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [copied, setCopied] = useState(false);

  const categories = ["ALL", "PLAYBOOKS", "OUTREACH", "GROWTH_ENGINES", "OBJECTIONS", "TECH_SETUP"];

  const filteredTopics = activeCategory === "ALL" 
    ? KNOWLEDGE_BASE 
    : KNOWLEDGE_BASE.filter(t => t.category === activeCategory);

  const handleSelectTopic = (topic: AIKnowledgeTopic) => {
    play("hover");
    setSelectedTopic(topic);
    play("click");
  };

  const handleCopySnippet = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    play("click");
    toast.success("COPIED TO CLIPBOARD", { description: "Ready to paste into WhatsApp or chat." });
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
                alt="AI Advisor" 
                fill 
                className="object-cover"
              />
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#ccff00] border-2 border-[#050508] rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#ccff00] uppercase tracking-widest">AURA // AI BUSINESS COACH</span>
                <span className="px-2 py-0.5 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/25 text-[#ccff00] text-[10px] font-mono font-bold">
                  ONLINE & READY TO HELP
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display mt-0.5">
                Strategic Business Advisor
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              href="/dashboard"
              className="h-10 px-4 rounded-xl bg-white/[0.06] hover:bg-white/10 text-slate-300 hover:text-white font-bold text-xs flex items-center gap-2 border border-white/10 transition-all"
            >
              <BookOpen size={14} /> View All Playbooks
            </Link>
            <Link 
              href="/overseer"
              className="h-10 px-4 rounded-xl bg-[#ccff00] hover:bg-[#d8ff33] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all cursor-pointer hover:scale-105"
            >
              <Terminal size={14} /> Message Sender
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
                  Choose a Question
                </span>
                <span className="text-[10px] font-mono text-indigo-400">
                  {filteredTopics.length} TOPICS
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
                          ? "bg-[#bbf246]/15 border-[#bbf246] text-white shadow-lg shadow-[#bbf246]/10"
                          : "bg-[#050609] border-white/[0.06] text-slate-400 hover:text-slate-200 hover:border-white/20"
                      )}
                    >
                      <div className="space-y-1 pr-2">
                        <span className="text-[10px] font-mono font-bold text-[#bbf246] uppercase block">
                          {t.categoryLabel}
                        </span>
                        <h4 className="text-xs font-bold font-display group-hover:text-[#bbf246] transition-colors">
                          {t.promptChip}
                        </h4>
                      </div>
                      <ChevronRight size={14} className={cn("shrink-0 transition-transform", isSelected ? "text-[#bbf246] translate-x-1" : "text-slate-600")} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* System Status Tracker: What's Already Done */}
            <div className="p-5 rounded-3xl bg-[#0e121b] border border-white/[0.08] space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <Cpu size={14} className="text-[#bbf246]" />
                  <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                    Tools Ready in Dashboard
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#bbf246] font-bold">READY</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { label: "Free Website Speed Test", status: "Active (Free)", done: true },
                  { label: "20+ Step-by-Step Playbooks", status: "Ready to Read", done: true },
                  { label: "5-Engine Growth Simulator", status: "Active on Demos", done: true },
                  { label: "30-Day Anti-Spam Protection", status: "Active", done: true },
                  { label: "VIP Influencer Broadcaster", status: "Ready to Send", done: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-[#050609] border border-white/[0.04] text-xs">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-[#bbf246]" />
                      <span className="text-slate-300 font-sans text-xs">{item.label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#bbf246]/80">{item.status}</span>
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
                  <span className="text-xs font-mono font-bold text-[#bbf246] uppercase tracking-widest">
                    {selectedTopic.categoryLabel} // AI ADVICE
                  </span>
                  <h2 className="text-2xl font-extrabold text-white font-display mt-0.5">
                    {selectedTopic.title}
                  </h2>
                </div>

                {selectedTopic.toolActionLink && (
                  <Link
                    href={selectedTopic.toolActionLink.href}
                    className="h-9 px-4 bg-[#bbf246]/15 hover:bg-[#bbf246] text-[#bbf246] hover:text-slate-950 border border-[#bbf246]/30 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg"
                  >
                    <span>{selectedTopic.toolActionLink.label}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>

              {/* Strategy Summary */}
              <div className="p-4 rounded-2xl bg-[#050609] border border-white/[0.08] space-y-2">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Quick Summary
                </span>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {selectedTopic.summary}
                </p>
              </div>

              {/* Step-by-Step Action Execution Checklist */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Step-by-Step Action Plan
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedTopic.actionSteps.map((step, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-[#050609] border border-white/[0.06] flex items-start gap-3">
                      <div className="w-5 h-5 rounded-lg bg-[#bbf246]/15 border border-[#bbf246]/30 flex items-center justify-center text-[#bbf246] text-xs font-mono font-bold shrink-0 mt-0.5">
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
                    <span className="text-xs font-mono font-bold text-[#bbf246] uppercase tracking-wider">
                      Ready-to-Send WhatsApp Message
                    </span>
                    <button
                      onClick={() => handleCopySnippet(selectedTopic.copySnippet!)}
                      className="text-xs font-mono text-[#bbf246] hover:text-[#a3c46b] flex items-center gap-1 transition-colors"
                    >
                      {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
                      <span>{copied ? "Copied" : "Copy Message"}</span>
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
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Next Step</span>
                  <span className="text-xs font-bold text-slate-300">Try this workflow in your dashboard or view live demos</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  {selectedTopic.toolActionLink ? (
                    <Link
                      href={selectedTopic.toolActionLink.href}
                      className="w-full sm:w-auto h-11 px-6 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#bbf246]/20 transition-all hover:scale-105 active:scale-95"
                    >
                      Try It Now <ArrowRight size={15} />
                    </Link>
                  ) : (
                    <Link
                      href="/overseer"
                      className="w-full sm:w-auto h-11 px-6 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#bbf246]/20 transition-all hover:scale-105 active:scale-95"
                    >
                      Open Sender <ArrowRight size={15} />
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
