"use client";

import { useEffect, useState, useCallback } from "react";

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  image?: string;
  isGuest?: boolean;
}

export interface AuthSession {
  user: AuthUser;
  expiresAt: string;
}

// Client-side Better Auth SDK & Sovereign Session Provider
export function useSession() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isPending, setIsPending] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function checkSession() {
      try {
        // 1. Check local sovereign guest / fast session first
        if (typeof window !== "undefined") {
          const cached = localStorage.getItem("ls_auth_session");
          if (cached) {
            try {
              const parsed = JSON.parse(cached);
              if (mounted) setSession(parsed);
            } catch {
              localStorage.removeItem("ls_auth_session");
            }
          }
        }

        // 2. Fetch live session from Better Auth API
        const res = await fetch("/api/auth/session", { credentials: "include" });
        if (res.ok) {
          const data = await res.json();
          if (data?.user && mounted) {
            const liveSession: AuthSession = {
              user: data.user,
              expiresAt: data.session?.expiresAt || new Date(Date.now() + 30 * 86400000).toISOString(),
            };
            setSession(liveSession);
            if (typeof window !== "undefined") {
              localStorage.setItem("ls_auth_session", JSON.stringify(liveSession));
            }
          }
        }
      } catch {
        // Safe offline / network failover
      } finally {
        if (mounted) setIsPending(false);
      }
    }

    checkSession();
    return () => {
      mounted = false;
    };
  }, []);

  return { data: session, isPending };
}

export const authClient = {
  signIn: {
    email: async ({ email, password }: { email: string; password?: string }) => {
      const res = await fetch("/api/auth/sign-in/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || "Failed to sign in");
      if (typeof window !== "undefined" && data?.user) {
        localStorage.setItem("ls_auth_session", JSON.stringify({ user: data.user, expiresAt: new Date(Date.now() + 86400000).toISOString() }));
      }
      return data;
    },
    magicLink: async ({ email }: { email: string }) => {
      const res = await fetch("/api/auth/sign-in/magic-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || "Failed to send magic link");
      if (typeof window !== "undefined" && data?.user) {
        localStorage.setItem(
          "ls_auth_session",
          JSON.stringify({
            user: data.user,
            expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
          })
        );
      }
      return data;
    },
  },
  signUp: {
    email: async ({ email, password, name }: { email: string; password?: string; name?: string }) => {
      const res = await fetch("/api/auth/sign-up/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || "Failed to sign up");
      if (typeof window !== "undefined" && data?.user) {
        localStorage.setItem(
          "ls_auth_session",
          JSON.stringify({
            user: data.user,
            expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
          })
        );
      }
      return data;
    },
  },
  signOut: async () => {
    try {
      await fetch("/api/auth/sign-out", { method: "POST" });
    } catch {
      // Ignored
    }
    if (typeof window !== "undefined") {
      localStorage.removeItem("ls_auth_session");
    }
    window.location.href = "/";
  },
  /** Direct sovereign guest / link token unlock: immediate frictionless reading & library access */
  continueAsGuest: (emailOrName?: string) => {
    const isEmail = emailOrName && emailOrName.includes("@");
    const email = isEmail ? emailOrName : "sovereign.reader@loyalties.space";
    const name = isEmail ? emailOrName.split("@")[0] : (emailOrName || "Sovereign Reader");
    const guestUser: AuthUser = {
      id: `usr_${Math.random().toString(36).slice(2, 9)}`,
      email,
      name,
      isGuest: !isEmail,
    };
    const guestSession: AuthSession = {
      user: guestUser,
      expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
    };
    if (typeof window !== "undefined") {
      localStorage.setItem("ls_auth_session", JSON.stringify(guestSession));
    }
    return guestSession;
  },
};
