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
    <div className="bg-neutral-950/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
      
      {/* Top Accent Line */}
      <div className={cn("absolute top-0 left-0 w-full h-1 transition-colors duration-500", sent ? "bg-green-500" : "bg-cyan-500")} />

      {/* Back Button */}
      {!sent && (
        <Link 
          href="/auth/login" 
          onClick={() => play("hover")}
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-cyan-400 font-mono text-[10px] uppercase tracking-widest transition-colors mb-8 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Abort Recovery
        </Link>
      )}

      {/* Header Icon */}
      <div className="flex justify-center mb-6">
        <div className={cn(
          "w-16 h-16 border rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner",
          sent ? "border-green-500/50 bg-green-950/30 text-green-500 shadow-[0_0_30px_rgba(34,197,94,0.2)]" : "border-cyan-500/30 bg-cyan-950/20 text-cyan-500"
        )}>
          {sent ? <CheckCircle2 size={32} /> : <LockKeyhole size={32} />}
        </div>
      </div>

      <div className="text-center mb-8">
        <HackerText 
          text={sent ? "LINK_DISPATCHED" : "SYSTEM_RECOVERY"} 
          className={cn("text-2xl font-black uppercase tracking-widest mb-2", sent ? "text-green-400" : "text-white")}
        />
        <p className="text-[10px] md:text-xs font-mono text-neutral-400 tracking-[0.1em] uppercase leading-relaxed">
          {sent 
            ? "Recovery protocol deployed. Check your secure inbox immediately to regain access." 
            : "Initiate encrypted recovery protocol to reclaim your operations dashboard."}
        </p>
      </div>

      {!sent ? (
        <form onSubmit={handleReset} className="space-y-6">
          <div className="space-y-3">
            <label className="block text-[10px] font-mono text-cyan-500 uppercase tracking-widest pl-1">
              Primary Target Email
            </label>
            <Input 
              type="email" 
              placeholder="OPERATIVE@DOMAIN.COM" 
              className="h-14 bg-black border border-white/10 focus:border-cyan-500 font-mono text-white text-sm uppercase placeholder:text-neutral-700 transition-all rounded-xl text-center shadow-inner"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
          </div>
          
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full h-14 bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.2em] text-xs uppercase shadow-[0_0_20px_rgba(8,145,178,0.2)] transition-all rounded-xl mt-4"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "TRANSMIT LINK"}
          </Button>
        </form>
      ) : (
        <Link href="/auth/login" className="block mt-4">
          <Button className="w-full h-14 font-black bg-green-600 hover:bg-green-500 text-black uppercase tracking-[0.2em] text-xs shadow-[0_0_20px_rgba(34,197,94,0.2)] rounded-xl transition-all">
            RETURN TO GATEWAY
          </Button>
        </Link>
      )}
    </div>
  );
}