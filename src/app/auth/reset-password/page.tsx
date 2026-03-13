"use client";

import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Link from "next/link";
import { ArrowLeft, LockKeyhole, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HackerText } from "@/components/ui/hacker-text";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { play } = useSfx(); 

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    play("click");
    
    if (!email) {
        play("error");
        return toast.error("MISSING DATA // EMAIL REQUIRED");
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      play("success");
      setSent(true);
      toast.success("RECOVERY LINK SECURELY TRANSMITTED");
    } catch (error: any) {
      play("error");
      toast.error("TRANSMISSION FAILED // VERIFY ADDRESS");
    } finally {
      setLoading(false);
    }
  };

  // Note: We do NOT use <main min-h-screen> here because AuthLayout already handles the screen size and background.
  return (
    <div className="w-full max-w-lg space-y-8 bg-black/60 p-8 md:p-12 border border-white/10 rounded-[3rem] backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.5)] relative overflow-hidden group transition-all duration-500">
      
      {/* Dynamic Background Glow */}
      <div className={cn("absolute inset-0 bg-gradient-to-b opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none", sent ? "from-emerald-500/5 to-transparent" : "from-cyan-500/5 to-transparent")} />
      
      {/* Top Accent Line */}
      <div className={cn("absolute top-0 left-0 w-full h-1 transition-colors duration-500 shadow-[0_0_20px_currentColor]", sent ? "bg-emerald-500 text-emerald-500" : "bg-cyan-400 text-cyan-400")} />

      {/* Back Button */}
      {!sent && (
        <div className="relative z-10 flex justify-start mb-6">
          <Link 
            href="/auth/login" 
            onClick={() => play("hover")}
            className="inline-flex items-center gap-2 text-neutral-500 hover:text-cyan-400 font-mono text-[10px] uppercase tracking-widest transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Abort Recovery
          </Link>
        </div>
      )}

      {/* Header Icon */}
      <div className="flex justify-center relative z-10">
        <div className={cn(
          "w-20 h-20 border rounded-3xl flex items-center justify-center transition-all duration-500 hover:scale-110",
          sent ? "bg-emerald-950/50 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.3)]" : "bg-cyan-950/50 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.3)]"
        )}>
          {sent ? (
            <CheckCircle2 size={36} className="text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]" />
          ) : (
            <LockKeyhole size={36} className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
          )}
        </div>
      </div>

      <div className="text-center relative z-10">
        <HackerText 
          text={sent ? "LINK_DISPATCHED" : "SYSTEM_RECOVERY"} 
          className={cn(
            "text-3xl md:text-4xl font-black italic uppercase tracking-tighter mb-4 font-orbitron drop-shadow-lg", 
            sent ? "text-transparent bg-clip-text bg-gradient-to-b from-white to-emerald-500" : "text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-500"
          )}
        />
        
        <div className="flex items-center justify-center gap-2 mt-2 mb-8">
            <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse shadow-[0_0_8px_currentColor]", sent ? "bg-emerald-400 text-emerald-400" : "bg-cyan-400 text-cyan-400")} />
            <p className={cn("text-[10px] font-mono uppercase tracking-[0.3em] drop-shadow-md", sent ? "text-emerald-400" : "text-cyan-400")}>
               {sent ? "Transmission Successful" : "Emergency Override"}
            </p>
        </div>

        <p className={cn("text-[11px] font-mono leading-relaxed uppercase tracking-widest p-4 bg-black/50 border rounded-xl shadow-inner", sent ? "text-emerald-100/60 border-emerald-500/20" : "text-cyan-100/60 border-cyan-500/20")}>
          {sent 
            ? "Recovery protocol deployed. Check your secure inbox immediately to regain access." 
            : "Initiate encrypted recovery protocol to reclaim your operations dashboard."}
        </p>
      </div>

      <div className="relative z-10">
        {!sent ? (
          <form onSubmit={handleReset} className="space-y-8 mt-8">
            <div className="space-y-3">
              <label className="block text-[10px] font-mono text-cyan-400 uppercase tracking-widest pl-1 drop-shadow-[0_0_5px_rgba(34,211,238,0.3)]">
                Primary Target Email
              </label>
              <Input 
                type="email" 
                placeholder="OPERATIVE@DOMAIN.COM" 
                className="w-full h-16 bg-black/50 border-cyan-500/30 focus:border-cyan-400 font-mono text-white text-sm uppercase placeholder:text-cyan-900/50 transition-all rounded-2xl text-center shadow-inner"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="relative group w-full py-5 bg-cyan-600 text-black font-black italic uppercase tracking-[0.2em] hover:bg-cyan-500 disabled:opacity-50 transition-all rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.4)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
              <span className="relative z-10 flex items-center justify-center gap-3">
                {loading ? <Loader2 className="animate-spin" size={18} /> : "TRANSMIT LINK"}
              </span>
            </button>
          </form>
        ) : (
          <div className="mt-8 pt-4">
            <Link href="/auth/login" className="block">
              <button className="relative group w-full py-5 bg-emerald-600 text-black font-black italic uppercase tracking-[0.2em] hover:bg-emerald-500 transition-all rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)] overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  RETURN TO GATEWAY
                </span>
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}