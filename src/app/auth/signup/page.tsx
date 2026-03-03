"use client";

import { useState, useEffect, Suspense } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import Image from "next/image"; 
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HackerText } from "@/components/ui/hacker-text";
import { Background } from "@/components/ui/background";
import { SoundPrompter } from "@/components/ui/sound-prompter";
import { ShieldCheck, Loader2, Globe, Type, Palette, LayoutTemplate, Briefcase, MoonStar } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context"; 
import { cn } from "@/lib/utils";

// --- VALIDATION SCHEMA ---
const intakeSchema = z.object({
  brandName: z.string().min(2, "Brand name is required"),
  mission: z.string().min(10, "Please provide a brief 1-sentence description"),
  aesthetic: z.enum(["minimalist", "corporate", "dark_mode"]).catch("Please select an aesthetic vibe" as any),
});

type IntakeValues = z.infer<typeof intakeSchema>;

function SignupContent() {
  const router = useRouter();
  const { play } = useSfx();
  const { user, userData, loading: authLoading } = useAuth(); 
  
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/auth/login");
      } else if (userData?.brandName) {
        // If they already filled this out, send them to the dashboard
        router.push("/dashboard");
      }
    }
  }, [user, userData, authLoading, router]);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<IntakeValues>({
    resolver: zodResolver(intakeSchema),
    defaultValues: {
      aesthetic: "dark_mode"
    }
  });

  const selectedAesthetic = watch("aesthetic");

  const onCompleteProfile = async (data: IntakeValues) => {
    if (!user) return;
    play("click");
    setSubmitting(true);

    try {
      const today = new Date().toISOString().split('T')[0];
      const displayName = user.displayName || `USER_${Math.floor(Math.random()*99999)}`;

      // Setup the user profile for the Trustless Dashboard
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        username: displayName,
        brandName: data.brandName,
        mission: data.mission,
        aesthetic: data.aesthetic,
        wallet: { credits: 0 }, // New users start with 0 credits
        websiteStatus: "pending_deployment", // This triggers the 48hr progress bar
        activeUpgrades: [],
        prDistributions: [],
        status: "active",
        createdAt: new Date().toISOString(),
        lastLogin: today
      }, { merge: true });

      play("success");
      toast.success("INTAKE COMPLETE // BUILDING YOUR WEBSITE");
      window.location.href = "/dashboard"; 
    } catch (error) {
      play("error");
      toast.error("SYSTEM ERROR // PLEASE RETRY");
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || !user) return null;

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center selection:bg-cyan-900 selection:text-white overflow-hidden">
      
      {/* --- IMMERSIVE BACKGROUND LAYER --- */}
      <div className="fixed inset-0 z-[-1] w-full h-full bg-black">
         <Image 
           src="/images/signup-bg.jpg" // Optional: update to a cleaner, tech-focused background image
           alt="Grid" 
           fill 
           className="object-cover object-center opacity-20 grayscale contrast-125" 
         />
         <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="absolute inset-0 z-[-1]">
         <Background /> 
      </div>

      <SoundPrompter />

      {/* TOP NAV BAR */}
      <nav className="fixed top-0 left-0 right-0 z-[100] p-6 flex items-center justify-between pointer-events-none">
        <div className="px-3 py-1 bg-neutral-900/50 border border-white/10 backdrop-blur-md flex items-center gap-2 rounded-full">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_cyan]" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-cyan-400 uppercase">Step 1: Website Initialization</span>
        </div>
      </nav>

      {/* CONTENT GRID */}
      <div className="relative z-50 w-full max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT: THE HOOK / INSTRUCTIONS */}
        <div className="space-y-6 text-center md:text-left">
            <h1 className="text-5xl lg:text-7xl font-black uppercase leading-none tracking-tighter drop-shadow-2xl">
                <HackerText text="CLAIM YOUR" /> <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">FREE WEBSITE</span>
            </h1>
            <p className="text-lg text-neutral-400 leading-relaxed drop-shadow-md max-w-md">
                Google Authentication Verified.<br/><br/>
                Give us the 3 basic details below. Our engineers will deploy your custom Next.js informational website within 48 hours, absolutely free.
            </p>
            
            <div className="p-4 bg-cyan-950/20 border border-cyan-500/30 rounded-lg backdrop-blur-md max-w-md">
                <p className="text-xs text-cyan-400 font-mono uppercase flex items-center gap-3">
                    <ShieldCheck size={16} /> Zero payment required today.
                </p>
            </div>
        </div>

        {/* RIGHT: THE INTAKE FORM */}
        <div className="w-full max-w-md bg-neutral-950 border border-white/10 p-8 rounded-2xl shadow-2xl relative">
            <form onSubmit={handleSubmit(onCompleteProfile)} className="space-y-8">
                
                {/* INPUT 1: BRAND NAME */}
                <div className="space-y-2">
                    <label className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                        <Type size={14} className="text-cyan-500"/> Brand Designation
                    </label>
                    <Input 
                        {...register("brandName")} 
                        placeholder="e.g. Loyalties" 
                        className="h-14 bg-black border-white/10 text-lg text-white focus:border-cyan-500 placeholder:text-neutral-700 transition-colors rounded-lg" 
                    />
                    {errors.brandName && <span className="text-red-500 text-[10px] uppercase font-mono">{errors.brandName.message}</span>}
                </div>
                
                {/* INPUT 2: THE PITCH */}
                <div className="space-y-2">
                    <label className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                        <Globe size={14} className="text-cyan-500"/> The Mission
                    </label>
                    <Input 
                        {...register("mission")} 
                        placeholder="e.g. One click gamified trustless marketing" 
                        className="h-14 bg-black border-white/10 text-sm text-white focus:border-cyan-500 placeholder:text-neutral-700 transition-colors rounded-lg" 
                    />
                    {errors.mission && <span className="text-red-500 text-[10px] uppercase font-mono">{errors.mission.message}</span>}
                </div>

                {/* INPUT 3: AESTHETIC SELECTOR */}
                <div className="space-y-3">
                    <label className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                        <Palette size={14} className="text-cyan-500"/> Select Aesthetic Vibe
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        <button 
                            type="button" 
                            onClick={() => setValue('aesthetic', 'minimalist')} 
                            className={cn(
                                "flex flex-col items-center justify-center gap-2 p-3 border rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all", 
                                selectedAesthetic === 'minimalist' ? "bg-white text-black border-white" : "bg-black text-neutral-500 border-white/10 hover:border-white/30"
                            )}
                        >
                            <LayoutTemplate size={20} /> Clean
                        </button>
                        <button 
                            type="button" 
                            onClick={() => setValue('aesthetic', 'corporate')} 
                            className={cn(
                                "flex flex-col items-center justify-center gap-2 p-3 border rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all", 
                                selectedAesthetic === 'corporate' ? "bg-blue-600 text-white border-blue-400" : "bg-black text-neutral-500 border-white/10 hover:border-white/30"
                            )}
                        >
                            <Briefcase size={20} /> Corporate
                        </button>
                        <button 
                            type="button" 
                            onClick={() => setValue('aesthetic', 'dark_mode')} 
                            className={cn(
                                "flex flex-col items-center justify-center gap-2 p-3 border rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all", 
                                selectedAesthetic === 'dark_mode' ? "bg-neutral-800 text-cyan-400 border-cyan-500" : "bg-black text-neutral-500 border-white/10 hover:border-white/30"
                            )}
                        >
                            <MoonStar size={20} /> Dark Mode
                        </button>
                    </div>
                </div>

                <Button 
                    type="submit" 
                    disabled={submitting}
                    className="w-full h-16 bg-cyan-600 hover:bg-cyan-500 text-black font-black text-lg uppercase tracking-[0.1em] rounded-xl shadow-[0_0_20px_rgba(8,145,178,0.4)] transition-all"
                >
                    {submitting ? <Loader2 className="animate-spin w-6 h-6" /> : "INITIALIZE DEPLOYMENT"}
                </Button>

            </form>
        </div>

      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="animate-spin text-cyan-500 w-8 h-8" /></div>}>
      <SignupContent />
    </Suspense>
  );
}