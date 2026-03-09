"use client";

import { useEffect, useRef } from "react";
import { animatePageIn } from "@/utils/transition";

export default function Template({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      animatePageIn(containerRef.current);
    }
  }, []);

  return (
    <div id="page-transition-container" ref={containerRef} className="invisible-hold">
      {children}
    </div>
  );
}