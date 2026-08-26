"use client";

import React, { useState } from "react";
import { 
  Sparkles, Zap, MessageSquare, ArrowRight, CheckCircle2, 
  MapPin, Building2, Phone, ShieldCheck, Flame 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";

interface Props {
  nicheKey: string;
  nicheLabel: string;
  defaultBusinessName?: string;
  defaultCity?: string;
  onUpdateBrand?: (name: string, city: string) => void;
}

export function PersonalizeLeadMagnet({
  nicheKey,
  nicheLabel,
  defaultBusinessName = "",
  defaultCity = "",
  onUpdateBrand
}: Props) {
  const { play } = useSfx();
  const [businessName, setBusinessName] = useState(defaultBusinessName);
  const [city, setCity] = useState(defaultCity);
  const [isLocked, setIsLocked] = useState(false);

  const handleApply = () => {
    if (!businessName.trim()) {
      toast.error("Please enter your business or studio name.");
      return;
    }
    play("success");
    setIsLocked(true);
    if (onUpdateBrand) onUpdateBrand(businessName, city || "Your City");
    toast.success(`Demo tailored for ${businessName}!`);
  };

  const whatsappMessage = `Hi! I just tested the live interactive demo for *${businessName || "my business"}* in *${city || "my city"}* (${nicheLabel}). I want to lock in the ₹9,999 Growth Pack with the 5 Growth Multipliers. Let's get our framework live!`;

  return (
    <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 bg-gradient-to-br from-[#0c0f1d] to-[#07080f] shadow-2xl relative overflow-hidden space-y-6">
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 blur-[100px] pointer-events-none" />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1">
              <Flame size={11} className="text-emerald-400" /> INSTANT PREVIEW CUSTOMIZER
            </span>
            <span className="text-xs font-mono text-slate-400">• {nicheLabel}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display mt-1 tracking-tight">
            Personalize This Live Setup For Your Business
          </h3>
        </div>

        <div className="text-left sm:text-right">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Growth Pack Offer</span>
          <span className="text-2xl font-extrabold text-emerald-400 font-display">₹9,999</span>
          <span className="text-[10px] font-mono text-slate-400 block">Flat One-Time • Zero Monthly Fees</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Your Business Name (e.g. Dark Needle Studio)"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="h-12 pl-10 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500"
          />
        </div>

        <div className="relative">
          <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="City / Area (e.g. Bandra, South Delhi)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="h-12 pl-10 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500"
          />
        </div>

        <Button
          onClick={handleApply}
          className="h-12 bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs rounded-xl shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Sparkles size={14} className="text-indigo-600" /> Apply To Live Demo
        </Button>
      </div>

      {/* Value Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/[0.06]">
        {[
          "5-Star Review Shield",
          "15s Missed Call Rescue",
          "WhatsApp Loyalty Pass",
          "Direct 0% UPI Checkout",
        ].map((f, i) => (
          <div key={i} className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
            <CheckCircle2 size={13} className="text-emerald-400 shrink-0" /> {f}
          </div>
        ))}
      </div>

      {/* Direct WhatsApp CTA Button */}
      <div className="pt-2">
        <a
          href={`https://wa.me/919638812047?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noreferrer"
          className="w-full h-14 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:from-emerald-600 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 shadow-2xl transition-all cursor-pointer hover:scale-[1.01]"
        >
          <Zap size={18} /> Claim My ₹9,999 Setup For {businessName || "My Business"} via WhatsApp
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}
