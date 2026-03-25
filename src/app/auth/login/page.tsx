"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Loader2, Building2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { play } = useSfx();
  
  // Pull in global auth state
  const { user, loading: authLoading } = useAuth(); 
  const [googleLoading, setGoogleLoading] = useState(false);

  // Automatically redirect once Firebase fully synchronizes the user
  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  const handleGoogleLogin = async () => {
    play("click");
    setGoogleLoading(true);
    toast.loading("Signing you in securely...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      play("success");
      toast.success("Login Successful", { id: "google-auth", description: "Redirecting to your dashboard." });
      // The useEffect above will handle the redirect smoothly once data arrives
    } catch (error: any) {
      play("error");
      console.error("GOOGLE_AUTH_ERROR:", error.code, error.message);
      toast.error("Sign In Failed", { id: "google-auth", description: "The authentication process was interrupted. Please try again." });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md min-h-[450px] flex flex-col justify-center bg-white p-8 md:p-12 border border-slate-200 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 relative z-10 overflow-hidden transition-all duration-500">
      
      {/* Soft Top Glow */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-400" />
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-50/50 blur-[80px] rounded-full pointer-events-none" />

      {/* If loading data or redirecting, show the spinner */}
      {(authLoading || user) ? (
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500 relative z-10">
          <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
            <Loader2 className="animate-spin text-indigo-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-2">Preparing Dashboard</h3>
          <span className="text-sm font-medium text-slate-500">Loading your business workspace...</span>
        </div>
      ) : (
        <div className="space-y-8 relative z-10 animate-in fade-in duration-700">
          
          <div className="text-center">
            <div className="w-20 h-20 bg-indigo-50 border border-indigo-100 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Building2 className="h-10 w-10 text-indigo-600" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Welcome
            </h2>
            
            <div className="flex items-center justify-center gap-2 mt-2 mb-6">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Secure Access</p>
            </div>

            <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-sm mx-auto mb-10 px-4">
              Sign in to manage your premium website, track your marketing plans, and grow your business.
            </p>

            {/* Clean Google Auth Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="relative w-full h-14 bg-indigo-600 text-white font-bold tracking-wider uppercase text-sm hover:bg-indigo-700 disabled:opacity-70 transition-all rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-indigo-600/20 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                {googleLoading ? (
                  <Loader2 className="animate-spin w-5 h-5" />
                ) : (
                  <>
                    {/* Minimal Google G Icon (SVG) */}
                    <svg className="w-5 h-5 bg-white rounded-full p-1 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Continue with Google
                  </>
                )}
              </span>
            </button>
            
            <p className="text-[11px] font-medium text-slate-400 text-center mt-6">
              Having trouble signing in? <a href="#" className="text-indigo-600 hover:underline">Contact Support</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}