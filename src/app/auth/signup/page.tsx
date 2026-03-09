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
import { ShieldCheck, Loader2, Globe, Type, Palette, LayoutTemplate, Briefcase, MoonStar } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context"; 
import { cn } from "@/lib/utils";

const intakeSchema = z.object({
  brandName: z.string().min(2, "Brand name is required"),
  mission: z.string().min(10, "Please provide a brief 1-sentence description"),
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

  // 1. Prevent Hydration Mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // 2. Controlled Redirect Logic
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
      toast.success("IDENTITY_VERIFIED");
    } catch (error: any) {
      toast.error("AUTH_FAILED", { description: error.message });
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
        }
      }, { merge: true });

      play("success");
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
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden">
      <SoundPrompter />
      
      <div className="relative z-50 w-full max-w-5xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter">
                <HackerText text="CLAIM YOUR" /> <br/>
                <span className="text-cyan-500">FREE WEBSITE</span>
            </h1>
            <p className="text-neutral-400 font-mono">Initialization protocol v2.0 active.</p>
        </div>

        <div className="w-full max-w-md bg-neutral-950 border border-white/10 p-8 shadow-2xl">
            {!user ? (
               <div className="text-center py-8">
                 <ShieldCheck size={48} className="text-cyan-500 mx-auto mb-6" />
                 <h3 className="text-xl font-black text-white mb-8 uppercase">Verify Identity</h3>
                 <Button
                    onClick={handleGoogleAuth}
                    disabled={googleLoading}
                    className="w-full bg-white text-black font-bold h-14 hover:bg-cyan-500 transition-all"
                  >
                    {googleLoading ? <Loader2 className="animate-spin" /> : "CONTINUE WITH GOOGLE"}
                  </Button>
               </div>
            ) : (
               <form onSubmit={handleSubmit(onCompleteProfile)} className="space-y-6">
                  <div className="space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest flex items-center gap-2">
                          <Type size={14} /> Brand Designation
                      </label>
                      <Input {...register("brandName")} placeholder="e.g. Loyalties" className="bg-black border-white/10 h-12" />
                  </div>
                  
                  <div className="space-y-2">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest flex items-center gap-2">
                          <Globe size={14} /> Core Mission
                      </label>
                      <Input {...register("mission")} placeholder="Target mission statement..." className="bg-black border-white/10 h-12" />
                  </div>

                  <div className="space-y-3">
                      <label className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">Select Vibe</label>
                      <div className="grid grid-cols-3 gap-2">
                          {["minimalist", "corporate", "dark_mode"].map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setValue("aesthetic", v as any)}
                              className={cn(
                                "p-3 border text-[10px] font-bold uppercase transition-all",
                                selectedAesthetic === v ? "bg-cyan-600 border-cyan-400 text-black" : "bg-black border-white/10 text-neutral-500"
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
                      className="w-full h-14 bg-cyan-600 text-black font-black uppercase shadow-[0_0_20px_rgba(8,145,178,0.3)]"
                  >
                      {submitting ? <Loader2 className="animate-spin" /> : "INITIALIZE DEPLOYMENT"}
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