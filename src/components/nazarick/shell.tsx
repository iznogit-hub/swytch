import type { ReactNode } from "react";
import Link from "next/link";
import { BRAND_LINE, PARENT_NAME, PRODUCT_NAME } from "@/lib/nazarick/site";

const LINKS = [
  { href: "/nazarick/services", label: "Services" },
  { href: "/nazarick/pricing", label: "Pricing" },
  { href: "/nazarick/how-it-works", label: "How it works" },
  { href: "/nazarick/faq", label: "FAQ" },
  { href: "/nazarick/contact", label: "Contact" },
];

export function NazarickShell({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-[#12100e] text-[#f4efe6]">
      <header className="border-b border-[#3a322b] bg-[#12100e]/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link href="/nazarick" className="group">
            <span className="block font-serif text-2xl tracking-tight text-[#f4efe6]">{PRODUCT_NAME}</span>
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#c4b6a4]">
              Presented by {PARENT_NAME}
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-[#d9cbb8]">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
            <Link
              href="/nazarick/authors/apply"
              className="rounded-full bg-[#d4652f] px-4 py-2 font-medium text-[#1a100c] hover:bg-[#e38a5c]"
            >
              Start
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-20 border-t border-[#3a322b]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 py-8 text-sm text-[#b7aa98]">
          <p>
            {BRAND_LINE}. Served at loyalties.space. Reviews are never bought, and scraping is not part of this offer.
          </p>
          <div className="flex gap-4">
            <Link href="/nazarick/privacy">Privacy</Link>
            <Link href="/nazarick/publishing-101">Publishing 101</Link>
            <Link href="/privacy">Swytch privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function PageIntro({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-16">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#d4652f]">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-[#f7f1e8] sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#d9cbb8]">{lede}</p>
    </header>
  );
}
