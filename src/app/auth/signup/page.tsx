"use client";

import { useState, useEffect, Suspense } from "react";
import { auth, db, googleProvider } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HackerText } from "@/components/ui/hacker-text";
import { SoundPrompter } from "@/components/ui/sound-prompter";
import { ShieldCheck, Loader2, Globe, Type, Palette, Zap, Cpu, Terminal } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context"; 
import { cn } from "@/lib/utils";
import VideoStage from "@/components/canvas/video-stage";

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
    } catch (error: any) {
      toast.error("AUTH_FAILED", { description: "Authorization protocol interrupted." });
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
    } 
  };

  if (!mounted || authLoading) return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <Loader2 className="animate-spin text-cyan-500" />
    </div>
  );

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden selection:bg-cyan-500 selection:text-black">
      <SoundPrompter />
      
      {/* 🌌 Background Protocol */}
      <div className="absolute inset-0 z-0">
        <VideoStage src="/videos/Master5.mp4" overlayOpacity={0.85} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
      </div>

      <div className="relative z-50 w-full max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Hype Text */}
        <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 bg-cyan-950/30 border border-cyan-500/30 px-4 py-2 rounded-full backdrop-blur-md">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-emerald-500 uppercase tracking-[0.3em]">Batch_001 Slots Open</span>
            </div>
            
            <h1 className="text-5xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] font-orbitron">
                <HackerText text="SECURE YOUR" /> <br/>
                <span className="text-cyan-500 drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]">EMPIRE SLOT</span>
            </h1>
            
            <div className="space-y-4 max-w-md mx-auto lg:mx-0">
              <p className="text-neutral-400 font-mono text-sm leading-relaxed border-l-2 border-cyan-900 pl-4">
                Initialize your digital infrastructure. No templates. No drag-and-drop. Just high-performance code deployed to the edge.
              </p>
            </div>
        </div>

        {/* Right Side: Intake Form */}
        <div className="w-full max-w-md bg-black/80 border border-white/10 p-8 md:p-10 rounded-[40px] backdrop-blur-3xl shadow-[0_0_80px_rgba(0,0,0,0.5)]">
            {!user ? (
               <div className="text-center py-6">
                 <div className="w-20 h-20 bg-cyan-900/20 border border-cyan-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8">
                   <ShieldCheck size={40} className="text-cyan-500" />
                 </div>
                 <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Verify Identity</h3>
                 <p className="text-xs text-neutral-500 font-mono mb-10 uppercase tracking-widest">Connect via External Auth Protocol</p>
                 
                 <Button
                    onClick={handleGoogleAuth}
                    disabled={googleLoading}
                    className="w-full bg-white text-black font-black h-16 rounded-2xl hover:bg-neutral-200 transition-all uppercase tracking-widest text-xs"
                  >
                    {googleLoading ? <Loader2 className="animate-spin" /> : "Protocol: Google Auth"}
                  </Button>
               </div>
            ) : (
               <form onSubmit={handleSubmit(onCompleteProfile)} className="space-y-6">
                  <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-2 mb-2">
                       <Terminal size={14} className="text-cyan-500" />
                       <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-[0.4em]">Intake Form</span>
                    </div>
                    <h3 className="text-white font-black uppercase text-xl">Founder Intel</h3>
                  </div>

                  <div className="space-y-2">
                      <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-2 ml-1">
                          <Type size={12} /> Brand Designation
                      </label>
                      <Input 
                        {...register("brandName")} 
                        placeholder="e.g. Mythos Collective" 
                        className="bg-black/50 border-white/10 h-14 rounded-xl focus:border-cyan-500 transition-all font-mono" 
                      />
                  </div>
                  
                  <div className="space-y-2">
                      <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-2 ml-1">
                          <Globe size={12} /> Core Mission
                      </label>
                      <Input 
                        {...register("mission")} 
                        placeholder="Define your digital footprint..." 
                        className="bg-black/50 border-white/10 h-14 rounded-xl focus:border-cyan-500 transition-all font-mono" 
                      />
                  </div>

                  <div className="space-y-3">
                      <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest ml-1">Visual Palette</label>
                      <div className="grid grid-cols-3 gap-2">
                          {["minimalist", "corporate", "dark_mode"].map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setValue("aesthetic", v as any)}
                              className={cn(
                                "py-4 border text-[9px] font-black uppercase transition-all rounded-xl",
                                selectedAesthetic === v 
                                  ? "bg-cyan-600 border-cyan-400 text-black shadow-[0_0_15px_rgba(8,145,178,0.3)]" 
                                  : "bg-black/40 border-white/5 text-neutral-600 hover:border-white/20"
                              )}
                            >
                              {v.replace("_", " ")}
                            </button>
                          ))}
                      </div>
                  </div>

                  <Button 
                      type="submit" 
                      disabled={submitting}
                      className="w-full h-16 bg-cyan-600 text-black font-black uppercase text-xs tracking-widest shadow-[0_0_30px_rgba(8,145,178,0.2)] hover:bg-cyan-500 transition-all rounded-2xl mt-4"
                  >
                      {submitting ? <Loader2 className="animate-spin" /> : <><Cpu className="mr-2 h-4 w-4" /> Initialize Deployment</>}
                  </Button>
               </form>
            )}
        </div>
      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <SignupContent />
    </Suspense>
  );
}