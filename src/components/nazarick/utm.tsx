"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export function readUtmCookie(): Record<string, string> {
  if (typeof document === "undefined") return {};
  const raw = document.cookie.split("; ").find((item) => item.startsWith("nz_utm="));
  if (!raw) return {};
  try {
    return JSON.parse(decodeURIComponent(raw.slice("nz_utm=".length))) as Record<string, string>;
  } catch {
    return {};
  }
}

export function UtmCapture() {
  const pathname = usePathname();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const incoming = Object.fromEntries(KEYS.map((key) => [key, params.get(key) || ""]));
    if (KEYS.some((key) => incoming[key])) {
      document.cookie = `nz_utm=${encodeURIComponent(JSON.stringify(incoming))}; Path=/; Max-Age=2592000; SameSite=Lax`;
    }
    const utm = { ...readUtmCookie(), ...Object.fromEntries(KEYS.filter((key) => incoming[key]).map((key) => [key, incoming[key]])) };
    void fetch("/api/nazarick/analytics", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ path: pathname, ...utm }),
    }).catch(() => undefined);
  }, [pathname]);

  return null;
}
