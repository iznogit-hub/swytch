"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function StoreNav({ links }: { links: readonly { href: string; label: string }[] }) {
  const pathname = usePathname() || "/";
  return (
    <>
      {links.map((link) => {
        const current = link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
