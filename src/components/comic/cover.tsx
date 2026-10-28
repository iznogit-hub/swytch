"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/messages";
import { HouseIssue } from "./house-issue";
import { PublisherSeal } from "./seal";
import { UtilityStrip } from "./utility";

const OPEN_COOKIE = "ls_house=open; path=/; max-age=43200; samesite=lax";

export function HouseGate({ initialOpen, locale }: { initialOpen: boolean; locale: Locale }) {
  const [open, setOpen] = useState(initialOpen);
  const [hinge, setHinge] = useState(false);

  useEffect(() => {
    if (initialOpen) return;
    const hash = window.location.hash === "#open";
    let stored = false;
    try {
      stored = window.sessionStorage.getItem("ls-house-open") === "1";
    } catch {
      stored = false;
    }
    if (hash || stored) setOpen(true);
  }, [initialOpen]);

  function openHouse() {
    if (hinge) return;
    setHinge(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      try {
        window.sessionStorage.setItem("ls-house-open", "1");
        document.cookie = OPEN_COOKIE;
      } catch {
        /* storage blocked */
      }
      const url = new URL(window.location.href);
      url.searchParams.set("open", "1");
      url.hash = "open";
      window.history.replaceState(null, "", `${url.pathname}?open=1#open`);
      setOpen(true);
    }, reduce ? 0 : 820);
  }

  function closeHouse() {
    try {
      window.sessionStorage.removeItem("ls-house-open");
      document.cookie = "ls_house=; path=/; max-age=0; samesite=lax";
    } catch {
      /* storage blocked */
    }
    window.history.replaceState(null, "", "/");
    setHinge(false);
    setOpen(false);
  }

  if (!open) {
    return (
      <div className="cb-stage">
        <div className="cb-stage-bar">
          <PublisherSeal />
          <UtilityStrip locale={locale} />
        </div>
        <div className="cb-book-scene">
          <div className={`cb-book ${hinge ? "is-opening" : ""}`}>
            <div className="cb-book-inside" aria-hidden="true">
              <p className="cb-kicker">Issue no. 0</p>
              <p className="cb-issue-title">The House</p>
            </div>
            <button type="button" className="cb-book-face" onClick={openHouse}>
              <PublisherSeal />
              <span className="cb-cover-copy">
                <span className="cb-kicker">Issue no. 0</span>
                <h1 className="cb-cover-title">The House</h1>
                <span className="cb-lede">The tomb that keeps a launch.</span>
              </span>
              <span className="cb-open-cta">Open the house</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cb-issue" id="house">
      <div className="cb-issue-tools">
        <button type="button" className="cb-text-btn" onClick={closeHouse}>
          Close the book
        </button>
      </div>
      <HouseIssue />
    </div>
  );
}
