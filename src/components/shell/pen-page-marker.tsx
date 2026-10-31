"use client";

import { useEffect } from "react";
import { usePenSeparation } from "./pen-separation";

/** Tells the shell this view names AJ Ghost, so Izno copy stays off the page. */
export function PenPageMarker({ ajGhost }: { ajGhost: boolean }) {
  const { setAjGhostOnPage } = usePenSeparation();
  useEffect(() => {
    if (!ajGhost) return;
    setAjGhostOnPage(true);
    return () => setAjGhostOnPage(false);
  }, [ajGhost, setAjGhostOnPage]);
  return null;
}
