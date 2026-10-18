import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { UtmCapture } from "@/components/nazarick/utm";
import { featureEnabled } from "@/lib/nazarick/flags";
import "@/styles/throne.css";

export default function NetherfiendLayout({ children }: { children: ReactNode }) {
  if (!featureEnabled("NAZARICK_AGENCY_ENABLED")) notFound();
  return (
    <>
      <UtmCapture />
      {children}
    </>
  );
}
