import type { ReactNode } from "react";

export default function ExploreLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen w-full bg-[#050505] text-slate-100">{children}</div>;
}
