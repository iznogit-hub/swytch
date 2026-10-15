import type { Metadata } from "next";
import { MODULES } from "@/lib/nazarick/catalog";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "Services · Nazarick" },
  description: "Author marketing modules from the approved price book. Excluded Swytch tools are not offered.",
  alternates: { canonical: absoluteUrl("/nazarick/services") },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-serif text-5xl">Services</h1>
      <p className="mt-4 max-w-2xl text-[#d9cbb8]">
        These are the modules an author can buy. Scrapers, group spinners, spintax, sender pools, review farming, and
        Web3 gating stay in the parent Swytch product and are not sold by Nazarick.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {MODULES.map((mod) => (
          <article key={mod.id} className="border border-[#3a322b] bg-[#1b1714] p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#d4652f]">{mod.id}</p>
            <h2 className="mt-2 font-serif text-2xl">{mod.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#d9cbb8]">{mod.summary}</p>
            <p className="mt-4 text-sm">
              {mod.priceUsd === 0 ? "$0" : `$${mod.priceUsd}${mod.cadence === "monthly" ? "/mo" : ""}`}
              {mod.includedIn.length ? ` · included in ${mod.includedIn.join(", ")}` : ""}
              {mod.unlocksWebsite ? " · unlocks the website" : ""}
            </p>
            <p className="mt-2 text-xs text-[#b7aa98]">{mod.compliance}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
