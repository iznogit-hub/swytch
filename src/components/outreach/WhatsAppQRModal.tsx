"use client";

import React, { useState, useEffect } from "react";
import { 
  QrCode, Smartphone, CheckCircle2, RefreshCw, X, ShieldCheck, 
  Zap, Lock, Radio, AlertCircle, Loader2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  organizationName?: string;
  onConnected?: (phone: string) => void;
}

export function WhatsAppQRModal({
  isOpen,
  onClose,
  organizationName = "Exorrhiza Node",
  onConnected
}: Props) {
  const { play } = useSfx();
  const [step, setStep] = useState<"PAIRING" | "CONNECTED">("PAIRING");
  const [secondsRemaining, setSecondsRemaining] = useState(45);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setStep("PAIRING");
    setSecondsRemaining(45);

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          return 45;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  const handleSimulateScan = () => {
    play("success");
    setStep("CONNECTED");
    toast.success("WhatsApp Node Connected successfully!");
    if (onConnected) onConnected("+919876543210");
  };

  const handleRefreshQR = () => {
    play("click");
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setSecondsRemaining(45);
      toast.info("Fresh QR Code generated.");
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
      <div className="glass-panel w-full max-w-md rounded-3xl border border-white/15 bg-[#090b14] shadow-2xl overflow-hidden space-y-6 p-6 sm:p-8 relative">
        
        {/* Header */}
        <div className="flex justify-between items-start border-b border-white/[0.08] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#bbf246]/10 text-[#bbf246] border border-[#bbf246]/30 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                MULTI-TENANT NODE
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-white font-display mt-1">
              Pair WhatsApp Client
            </h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Node: <span className="text-[#bbf246] font-bold">{organizationName}</span>
            </p>
          </div>
          <button
            onClick={() => { play("click"); onClose(); }}
            className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {step === "PAIRING" ? (
          <div className="space-y-6 text-center">
            {/* QR Code Container */}
            <div className="relative mx-auto w-60 h-60 bg-white p-4 rounded-3xl shadow-2xl flex flex-col items-center justify-center">
              {isRefreshing ? (
                <Loader2 className="animate-spin text-slate-900" size={36} />
              ) : (
                <div className="w-full h-full border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center bg-slate-50 p-2 relative group">
                  {/* Stylized QR representation */}
                  <QrCode size={160} className="text-slate-900" />
                  <div className="absolute inset-0 bg-[#bbf246]/10 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
                    <span className="text-[10px] font-mono font-bold bg-black text-[#bbf246] px-2 py-1 rounded-md shadow-md border border-[#bbf246]/40">
                      Scan with WhatsApp
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-400">
              <span>Code expires in: <strong className="text-amber-400">{secondsRemaining}s</strong></span>
              <button
                onClick={handleRefreshQR}
                className="text-[#bbf246] hover:underline ml-1 cursor-pointer flex items-center gap-0.5"
              >
                <RefreshCw size={11} /> Refresh
              </button>
            </div>

            {/* Instruction Steps */}
            <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] text-left text-xs font-mono text-slate-300 space-y-1.5">
              <p className="text-[10px] font-bold text-slate-400 uppercase">How to link:</p>
              <p>1. Open WhatsApp on your phone.</p>
              <p>2. Tap <strong>Settings</strong> ➔ <strong>Linked Devices</strong>.</p>
              <p>3. Tap <strong>Link a Device</strong> and point camera at this screen.</p>
            </div>

            {/* Simulate Scan Button (for testing) */}
            <Button
              onClick={handleSimulateScan}
              className="w-full h-11 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-[#bbf246]/20 cursor-pointer flex items-center justify-center gap-1.5 transition-all hover:scale-105"
            >
              <Smartphone size={14} /> Simulate 1-Tap QR Scan (Pair Session)
            </Button>
          </div>
        ) : (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#bbf246]/10 border border-[#bbf246]/30 text-[#bbf246] flex items-center justify-center mx-auto shadow-lg shadow-[#bbf246]/20">
              <CheckCircle2 size={32} />
            </div>

            <div>
              <h4 className="text-lg font-bold text-white font-display">Session Active & Online</h4>
              <p className="text-xs font-mono text-[#bbf246] mt-1 font-bold">
                Connected Number: +91 98765 43210
              </p>
              <p className="text-xs font-mono text-slate-400 mt-2">
                Paced dispatcher & Inbound LLM Closer are now active for this tenant node.
              </p>
            </div>

            <Button
              onClick={() => { play("click"); onClose(); }}
              className="w-full h-11 bg-[#bbf246] hover:bg-[#a3c46b] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
            >
              Return to Cockpit
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}
