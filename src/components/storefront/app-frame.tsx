"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SWYTCHSidebar } from "@/components/swytch/sidebar";

const PUBLIC = [
  /^\/$/,
  /^\/services(?:\/|$)/,
  /^\/tiers(?:\/|$)/,
  /^\/modules(?:\/|$)/,
  /^\/catalog(?:\/|$)/,
  /^\/nazarick(?:\/|$)/,
  /^\/nazzarick(?:\/|$)/,
  /^\/netherfiend(?:\/|$)/,
  /^\/privacy(?:\/|$)/,
  /^\/terms(?:\/|$)/,
  /^\/unsubscribe(?:\/|$)/,
  /^\/data-deletion(?:\/|$)/,
  /^\/auth(?:\/|$)/,
  /^\/books(?:\/|$)/,
  /^\/library(?:\/|$)/,
  /^\/sagas(?:\/|$)/,
  /^\/story(?:\/|$)/,
  /^\/seats(?:\/|$)/,
  /^\/letters(?:\/|$)/,
  /^\/read(?:\/|$)/,
  /^\/arc(?:\/|$)/,
  /^\/a(?:\/|$)/,
  /^\/cart(?:\/|$)/,
  /^\/checkout(?:\/|$)/,
  /^\/account(?:\/|$)/,
  /^\/sign-in(?:\/|$)/,
];

export function AppFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  if (PUBLIC.some((pattern) => pattern.test(pathname))) {
    return <div className="relative min-h-dvh w-full">{children}</div>;
  }

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0a0a0a] text-slate-100 md:flex-row">
      <SWYTCHSidebar />
      <div className="relative flex flex-1 flex-col overflow-x-hidden overflow-y-auto">{children}</div>
    </div>
  );
}
