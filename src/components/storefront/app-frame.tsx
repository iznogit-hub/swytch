"use client";

import type { ReactNode } from "react";

export function AppFrame({ children }: { children: ReactNode }) {
  return <div className="relative min-h-dvh w-full">{children}</div>;
}
