"use client";

import { usePathname, useRouter } from "next/navigation";
import { animatePageOut } from "@/utils/transition";
import { Slot } from "@radix-ui/react-slot";
import React from "react";

// ⚡ EXTEND: Inherit all standard HTML Button props
interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href: string;
  label?: string;
  asChild?: boolean; // Required to prevent nested <button> errors
}

export function TransitionLink({
  href,
  label,
  children,
  className,
  onClick,
  asChild = false,
  ...props 
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // 1. Prevent default to handle transition manually
    e.preventDefault();

    // 2. Run any onClick handler passed from the parent (e.g., plays sound)
    if (onClick) {
      onClick(e);
    }

    // 3. Run transition logic
    if (pathname !== href) {
      // 🛡️ Ensure animatePageOut is calling router.push(href)
      animatePageOut(href, router);
      
      // 🛡️ THE FIX FOR BLACK SCREEN: Force Next.js to re-sync server/client data
      // If your animatePageOut is asynchronous, you might need to refresh inside that utility
      setTimeout(() => {
        router.refresh();
      }, 500); // Small delay to allow chunk loading
    }
  };

  // If asChild is true, we use Radix Slot to merge props into the child component
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={className}
      onClick={handleClick}
      // @ts-ignore - Comp can be button or Slot
      role="link"
      {...props}
    >
      {children || label}
    </Comp>
  );
}