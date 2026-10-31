"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isListeningPath } from "./listening-paths";

/** Marks the comic shell so the sidebar and tabs can replace the dense top nav. */
export function ListeningMode() {
  const path = usePathname() || "/";
  const listening = isListeningPath(path);

  useEffect(() => {
    const root = document.querySelector(".ls");
    if (!root) return;
    root.classList.toggle("ls-listening", listening);
    return () => root.classList.remove("ls-listening");
  }, [listening]);

  return null;
}
