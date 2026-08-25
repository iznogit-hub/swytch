"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Loader2, ShieldCheck, LayoutGrid, Lock } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { play } = useSfx();
  
  const { user, loading: authLoading } = useAuth(); 
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  const handleGoogleLogin = async () => {
    play("click");
    setGoogleLoading(true);
    toast.loading("Signing in with Google...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      play("success");
      toast.success("Welcome Back", { id: "google-auth", description: "Redirecting to your dashboard." });
    } catch (error: any) {
      play("error");
      console.error("AUTH_ERROR:", error.code);
      toast.error("Sign In Failed", { id: "google-auth", description: "Authentication process interrupted." });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md min-h-[460px] flex flex-col justify-center bg-white p-8 md:p-10 border border-slate-200 rounded-2xl shadow-sm relative z-10 overflow-hidden">
      
      {/* Background Soft Tint */}
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#F0E6FF] blur-[80px] rounded-full pointer-events-none" />

      {/* Loading state */}
      {(authLoading || user) ? (
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300 relative z-10">
          <div className="w-14 h-14 bg-[#F0E6FF] text-[#9146FF] border border-purple-200 rounded-xl flex items-center justify-center mb-4">
            <Loader2 className="animate-spin w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#1F1F23] tracking-tight mb-1">Loading Dashboard</h3>
          <span className="text-xs text-[#6B6B76]">Verifying user credentials...</span>
        </div>
      ) : (
        <div className="space-y-6 relative z-10 animate-in fade-in duration-500 text-center">
          
          <div>
            <div className="w-14 h-14 bg-[#F0E6FF] text-[#9146FF] border border-purple-200 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-xs">
              <LayoutGrid className="h-7 w-7" />
            </div>
            
            <h2 className="text-2xl font-extrabold text-[#1F1F23] tracking-tight mb-1.5">
              Client Sign In
            </h2>
            
            <div className="flex items-center justify-center gap-1.5 mb-6 text-xs text-emerald-600 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Secure Authentication Protocol</span>
            </div>

            <p className="text-xs text-[#6B6B76] leading-relaxed max-w-xs mx-auto mb-8">
              Sign in with your Google account to access your website dashboard and services.
            </p>

            {/* Google Sign In Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full h-12 bg-[#9146FF] hover:bg-[#772CE8] text-white font-semibold text-sm transition-all rounded-lg flex items-center justify-center gap-3 shadow-sm hover:shadow-md disabled:opacity-50"
            >
              {googleLoading ? (
                <Loader2 className="animate-spin w-4 h-4" />
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#FFFFFF"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#FFFFFF" opacity="0.8"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FFFFFF" opacity="0.8"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#FFFFFF"/>
                  </svg>
                  Continue with Google
                </>
              )}
            </button>
            
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-[#6B6B76]">
               <Lock size={12} />
               <span>256-Bit SSL Encrypted Connection</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}