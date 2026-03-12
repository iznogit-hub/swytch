"use client";

import { useState, useEffect, Suspense } from "react";
import { auth, db, googleProvider } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HackerText } from "@/components/ui/hacker-text";
import { ShieldCheck, Loader2, Globe, Type, Cpu, Terminal, Fingerprint } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context"; 
import { cn } from "@/lib/utils";

const intakeSchema = z.object({
  brandName: z.string().min(2, "Designation required"),
  mission: z.string().min(10, "Provide a brief mission directive"),
  aesthetic: z.enum(["minimalist", "corporate", "dark_mode"]),
});

type IntakeValues = z.infer<typeof intakeSchema>;

function SignupContent() {
  const router = useRouter();
  const { play } = useSfx();
  const { user, userData, loading: authLoading } = useAuth(); 
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // If already fully onboarded, kick them straight to the Command Center
  useEffect(() => {
    if (mounted && !authLoading && user && userData?.deployment?.brandData?.name) {
      router.replace("/dashboard");
    }
  }, [user, userData, authLoading, router, mounted]);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<IntakeValues>({
    resolver: zodResolver(intakeSchema),
    defaultValues: { aesthetic: "dark_mode" }
  });

  const selectedAesthetic = watch("aesthetic");

  const handleGoogleAuth = async () => {
    play("click");
    setGoogleLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("IDENTITY_VERIFIED", { description: "Biometrics accepted. Proceed to intake." });
      play("success");
    } catch (error: any) {
      console.error("SIGNUP_AUTH_ERROR:", error);
      toast.error("AUTH_FAILED", { description: "Authorization protocol interrupted." });
      play("error");
    } finally {
      setGoogleLoading(false);
    }
  };

  const onCompleteProfile = async (data: IntakeValues) => {
    if (!user) return;
    setSubmitting(true);
    play("click");

    try {
      const colorHex = data.aesthetic === "minimalist" ? "#ffffff" : data.aesthetic === "corporate" ? "#3b82f6" : "#06b6d4";
      
      await setDoc(doc(db, "users", user.uid), {
        deployment: {
          brandData: {
            name: data.brandName,
            mission: data.mission,
            colors: colorHex
          },
          paymentStatus: "idle" 
        },
        status: "active",
        websiteStatus: "pending"
      }, { merge: true });

      play("success");
      toast.success("SLOT_SECURED", { description: "Architecture reserved. Routing to Command Center." });
      router.push("/dashboard"); 
    } catch (error) {
      setSubmitting(false);
      toast.error("DATABASE_WRITE_ERROR");
      play("error");
    } 
  };

  if (!mounted || authLoading) return (
    <div className="flex flex-col items-center justify-center p-12">
      <Loader2 className="animate-spin text-cyan-500 w-8 h-8 mb-4" />
      <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Verifying Uplink...</span>
    </div>
  );

  return (
    <div className="w-full bg-black/80 p-8 md:p-12 border border-white/10 rounded-[40px] backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all duration-500">
      
      {/* 🔴 Top Accent Line changes based on state */}
      <div className={cn("absolute top-0 left-0 w-full h-1 transition-colors duration-500", user ? "bg-emerald-500" : "bg-cyan-500")} />

      {!user ? (
        // ==========================================
        // STEP 1: INITIAL AUTHENTICATION
        // ==========================================
        <div className="text-center animate-in fade-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-cyan-950/20 border border-cyan-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.1)] group hover:border-cyan-400 transition-all">
            <Fingerprint className="h-10 w-10 text-cyan-500 group-hover:scale-110 transition-transform" />
          </div>
          
          <HackerText text="SECURE YOUR SLOT" className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-2" />
          
          <div className="flex items-center justify-center gap-2 mt-2 mb-8">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <p className="text-[10px] text-emerald-500 font-mono uppercase tracking-[0.3em]">Batch_001 Enrollment Open</p>
          </div>

          <p className="text-xs font-mono text-neutral-400 leading-relaxed max-w-sm mx-auto mb-10 uppercase tracking-widest">
            Initialize your digital infrastructure. No templates. Just high-performance edge architecture.
          </p>
          
          <Button
            onClick={handleGoogleAuth}
            disabled={googleLoading}
            className="w-full bg-white text-black font-black h-16 rounded-2xl hover:bg-neutral-200 transition-all uppercase tracking-widest text-xs shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            {googleLoading ? <Loader2 className="animate-spin w-5 h-5" /> : "Protocol: Google Auth"}
          </Button>

          <div className="text-center mt-8 pt-8 border-t border-white/5">
            <Link href="/auth/login" className="group text-[10px] font-mono text-neutral-500 hover:text-cyan-400 transition-colors uppercase tracking-widest">
              Already possess an uplink? <span className="text-cyan-500 font-black group-hover:text-cyan-400">Initialize Login.</span>
            </Link>
          </div>
        </div>

      ) : (
        // ==========================================
        // STEP 2: INTAKE FORM (After Auth)
        // ==========================================
        <form onSubmit={handleSubmit(onCompleteProfile)} className="space-y-8 animate-in slide-in-from-right-8 fade-in duration-500">
          
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <ShieldCheck size={20} className="text-emerald-500" />
            </div>
            <h3 className="text-2xl font-black uppercase text-white tracking-widest mb-1">Founder Intel</h3>
            <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.4em]">Biometrics Accepted. Complete Dossier.</span>
          </div>

          <div className="space-y-6">
            {/* Brand Name */}
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest flex items-center gap-2 ml-1">
                  <Type size={14} /> Brand Designation
              </label>
              <Input 
                {...register("brandName")} 
                placeholder="e.g. Mythos Collective" 
                className="bg-neutral-950 border-white/10 h-14 rounded-xl focus:border-cyan-500 transition-all font-mono shadow-inner text-white" 
              />
              {errors.brandName && <p className="text-red-500 text-[10px] font-mono uppercase">{errors.brandName.message}</p>}
            </div>
            
            {/* Mission */}
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest flex items-center gap-2 ml-1">
                  <Globe size={14} /> Core Mission
              </label>
              <Input 
                {...register("mission")} 
                placeholder="Define your digital footprint..." 
                className="bg-neutral-950 border-white/10 h-14 rounded-xl focus:border-cyan-500 transition-all font-mono shadow-inner text-white" 
              />
              {errors.mission && <p className="text-red-500 text-[10px] font-mono uppercase">{errors.mission.message}</p>}
            </div>

            {/* Aesthetic Selector */}
            <div className="space-y-4">
              <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest ml-1">Initial Visual Palette</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "minimalist", label: "Minimal", hex: "bg-white" },
                  { id: "corporate", label: "Corporate", hex: "bg-blue-500" },
                  { id: "dark_mode", label: "Dark Mode", hex: "bg-cyan-500" },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setValue("aesthetic", v.id as any)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 py-4 border text-[9px] font-black uppercase transition-all rounded-xl",
                      selectedAesthetic === v.id 
                        ? "bg-cyan-950/40 border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(8,145,178,0.2)]" 
                        : "bg-black/40 border-white/5 text-neutral-500 hover:border-white/20 hover:text-neutral-300"
                    )}
                  >
                    <div className={cn("w-3 h-3 rounded-full shadow-inner border border-white/20", v.hex)} />
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={submitting}
            className="w-full h-16 bg-cyan-600 text-black font-black uppercase text-xs tracking-[0.2em] shadow-[0_0_30px_rgba(8,145,178,0.2)] hover:bg-cyan-500 transition-all rounded-2xl mt-4"
          >
            {submitting ? <Loader2 className="animate-spin" /> : <><Cpu className="mr-2 h-4 w-4" /> Initialize Deployment</>}
          </Button>
        </form>
      )}
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-black"><Loader2 className="animate-spin text-cyan-500" /></div>}>
      <SignupContent />
    </Suspense>
  );
}