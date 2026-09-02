"use client";

import React, { useState } from "react";
import { 
  Sparkles, QrCode, Smartphone, MapPin, Building2, 
  ArrowRight, CheckCircle2, ShieldCheck, Zap, Layers,
  Compass, Flame, Check, Loader2, Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { NICHE_DATA } from "@/lib/niche-data";
import { MultiTenantEngine } from "@/lib/outreach/multi-tenancy";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (tenantId: string, nicheKey: string, city: string) => void;
}

export function TenantOnboardingWizard({ isOpen, onClose, onComplete }: Props) {
  const { play } = useSfx();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [agencyName, setAgencyName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isQrPaired, setIsQrPaired] = useState(false);
  const [selectedNiche, setSelectedNiche] = useState("tattoo");
  const [targetCity, setTargetCity] = useState("South Delhi");
  const [isDeploying, setIsDeploying] = useState(false);

  if (!isOpen) return null;

  const handlePairSuccess = () => {
    play("success");
    setIsQrPaired(true);
    toast.success("WhatsApp Node Paired successfully!");
    setCurrentStep(2);
  };

  const handleFinishOnboarding = async () => {
    if (!agencyName.trim() || !targetCity.trim()) {
      toast.error("Please fill in your studio/agency name and target city.");
      return;
    }

    play("success");
    setIsDeploying(true);

    setTimeout(() => {
      const org = MultiTenantEngine.createOrganization({
        name: agencyName,
        ownerEmail: ownerEmail || "client@loyalties.space",
        phone: phone || "+919368812047",
        tier: "growth_saas_2999",
      });

      MultiTenantEngine.updateSessionStatus(org.id, "ONLINE", phone || "+919368812047");
      setIsDeploying(false);
      toast.success(`Autonomous Growth Node Deployed for ${agencyName}!`);
      onComplete(org.id, selectedNiche, targetCity);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[999999] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
      <div className="glass-panel w-full max-w-xl rounded-3xl border border-white/15 bg-[#090b14] shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6 relative">
        
        {/* Step Indicator */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div>
            <span className="bg-[#bbf246]/15 text-[#bbf246] border border-[#bbf246]/30 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold">
              1-CLICK SAAS LAUNCH WIZARD (₹2,999/MO)
            </span>
            <h3 className="text-xl font-extrabold text-white font-display mt-1">
              {currentStep === 1 && "Step 1: Link WhatsApp Node"}
              {currentStep === 2 && "Step 2: Select Your Niche"}
              {currentStep === 3 && "Step 3: Territory & Territory Lock"}
              {currentStep === 4 && "Step 4: Autonomous Pipeline Launch"}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  currentStep === s
                    ? "bg-[#bbf246] text-slate-950 font-black"
                    : currentStep > s
                    ? "bg-emerald-500 text-slate-900 font-bold"
                    : "bg-white/[0.06] text-slate-400"
                }`}
              >
                {currentStep > s ? <Check size={10} /> : s}
              </div>
            ))}
          </div>
        </div>

        {/* STEP 1: QR CODE PAIRING */}
        {currentStep === 1 && (
          <div className="space-y-5 text-center">
            <div className="mx-auto w-48 h-48 bg-white p-3 rounded-2xl flex flex-col items-center justify-center shadow-xl">
              <QrCode size={140} className="text-slate-900" />
            </div>

            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white font-display">Scan with WhatsApp to Pair Node</h4>
              <p className="text-xs text-slate-400 font-mono">
                Settings ➔ Linked Devices ➔ Link a Device
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left">
              <Input
                placeholder="Agency / Brand Name"
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                className="h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-[#bbf246]"
              />
              <Input
                placeholder="WhatsApp Phone (+91...)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-[#bbf246]"
              />
            </div>

            <Button
              onClick={handlePairSuccess}
              className="w-full h-12 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#bbf246]/20 transition-all hover:scale-105"
            >
              <Smartphone size={14} /> Simulate 1-Tap QR Scan & Continue <ArrowRight size={14} />
            </Button>
          </div>
        )}

        {/* STEP 2: NICHE SELECTION */}
        {currentStep === 2 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white font-display">What industry are you targeting?</h4>
              <p className="text-xs text-slate-400 font-mono">
                Swytch OS will automatically hook up tailored value props and live demo links.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
              {Object.entries(NICHE_DATA).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => { play("click"); setSelectedNiche(key); }}
                  className={`p-3 rounded-xl border text-left text-xs font-mono transition-all cursor-pointer ${
                    selectedNiche === key
                      ? "bg-[#bbf246]/15 border-[#bbf246] text-white shadow-md font-bold"
                      : "bg-[#050609] border-white/[0.06] text-slate-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  {data.label}
                </button>
              ))}
            </div>

            <Button
              onClick={() => { play("click"); setCurrentStep(3); }}
              className="w-full h-12 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#bbf246]/20 transition-all hover:scale-105"
            >
              Confirm Target Niche <ArrowRight size={14} />
            </Button>
          </div>
        )}

        {/* STEP 3: TERRITORY SELECTION */}
        {currentStep === 3 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white font-display">Set Your Target Territory / City</h4>
              <p className="text-xs text-slate-400 font-mono">
                The scraper and Google Dorking engine will lock onto this metro area.
              </p>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="e.g. Bandra, Mumbai or South Delhi"
                  value={targetCity}
                  onChange={(e) => setTargetCity(e.target.value)}
                  className="h-12 pl-10 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-[#bbf246]"
                />
              </div>

              <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] space-y-2 text-xs font-mono text-slate-300">
                <p className="font-bold text-[#bbf246] flex items-center gap-1.5">
                  <ShieldCheck size={14} /> Automated Ingestion Profile:
                </p>
                <p>• Scraper: Apify Google Maps Places Extractor</p>
                <p>• Diagnostic Engine: Free Google PageSpeed Insights & CMS Auditor</p>
                <p>• Dispatcher: 180s–420s Paced Jitter • 10:00 AM–7:30 PM Lock</p>
              </div>
            </div>

            <Button
              onClick={() => { play("click"); setCurrentStep(4); }}
              className="w-full h-12 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#bbf246]/20 transition-all hover:scale-105"
            >
              Review & Launch Node <ArrowRight size={14} />
            </Button>
          </div>
        )}

        {/* STEP 4: LAUNCH NODE */}
        {currentStep === 4 && (
          <div className="space-y-5 text-center">
            <div className="w-14 h-14 rounded-full bg-[#bbf246]/10 border border-[#bbf246]/30 text-[#bbf246] flex items-center justify-center mx-auto shadow-lg shadow-[#bbf246]/20">
              <Zap size={28} />
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white font-display">Ready For Autonomous Ingestion</h4>
              <p className="text-xs font-mono text-slate-400">
                Node: <strong className="text-white">{agencyName || "My Agency"}</strong> • Niche: <strong className="text-[#bbf246]">{selectedNiche}</strong> • City: <strong className="text-emerald-400">{targetCity}</strong>
              </p>
            </div>

            <Button
              onClick={handleFinishOnboarding}
              disabled={isDeploying}
              className="w-full h-14 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-2xl shadow-[#bbf246]/30 transition-all hover:scale-[1.02]"
            >
              {isDeploying ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Provisioning Private Workspace...
                </>
              ) : (
                <>
                  <Play size={16} /> Launch My Autonomous Engine
                </>
              )}
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}
