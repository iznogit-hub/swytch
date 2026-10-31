"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { createContext, useContext, useMemo, useState } from "react";
import { pathHidesIzno } from "@/lib/pen-names";

interface PenSeparationValue {
  ajGhostOnPage: boolean;
  setAjGhostOnPage: (value: boolean) => void;
}

const PenSeparationContext = createContext<PenSeparationValue | null>(null);

export function PenSeparationProvider({ children }: { children: React.ReactNode }) {
  const [ajGhostOnPage, setAjGhostOnPage] = useState(false);
  const value = useMemo(() => ({ ajGhostOnPage, setAjGhostOnPage }), [ajGhostOnPage]);
  return <PenSeparationContext.Provider value={value}>{children}</PenSeparationContext.Provider>;
}

export function usePenSeparation(): PenSeparationValue {
  const value = useContext(PenSeparationContext);
  if (!value) {
    return { ajGhostOnPage: false, setAjGhostOnPage: () => undefined };
  }
  return value;
}

export function useHideOtherHouse(): boolean {
  const path = usePathname() || "/";
  const { ajGhostOnPage } = usePenSeparation();
  return ajGhostOnPage || pathHidesIzno(path);
}

export function HouseByline({
  houseName,
  houseLine,
  brandName,
}: {
  houseName: string;
  houseLine: string;
  brandName: string;
}) {
  const hide = useHideOtherHouse();
  if (hide) {
    return (
      <p style={{ fontWeight: 700 }}>
        {houseName} is {houseLine}. Reviews are never bought. Lists are never rented. The house keeps the letters, the library, and the launch desk.
      </p>
    );
  }
  return (
    <p style={{ fontWeight: 700 }}>
      {houseName} is {houseLine}. President Izno writes {brandName}. Reviews are never bought. Lists are never rented. The house keeps the letters, the library, and the launch desk.
    </p>
  );
}

export function FooterNav({ links }: { links: readonly { href: string; label: string }[] }) {
  const hide = useHideOtherHouse();
  const shown = hide
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label) && !/\bizno\b/i.test(link.label))
    : links;
  return (
    <>
      {shown.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </>
  );
}
