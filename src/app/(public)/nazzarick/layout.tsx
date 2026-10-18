import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { featureEnabled } from "@/lib/nazarick/flags";

export default function NazzarickLayout({ children }: { children: ReactNode }) {
  if (!featureEnabled("NAZARICK_AGENCY_ENABLED")) notFound();
  return children;
}
