"use client";

import React, { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { FestivalListItem } from "@/lib/festivals/load";
import { pinsForGlobe, type GlobePinMode } from "@/lib/festivals/cluster";
import type { VenuePin } from "@/lib/places/types";

interface FestivalGlobeProps {
  festivals: FestivalListItem[];
  venues?: VenuePin[];
  showVenues?: boolean;
  selectedFestival: FestivalListItem | null;
  onSelectFestival?: (festival: FestivalListItem) => void;
  pinMode?: GlobePinMode;
  className?: string;
}

/**
 * Chroma keys for Languages & Genres (documented for legend & marker semantics):
 * - English: Crimson (#dc2626 / [0.86, 0.15, 0.15])
 * - Multilingual (Bengali+English / Malayalam+English): Amber Gold (#d97706 / [0.85, 0.47, 0.02])
 * - French: Orchid Violet (#7c3aed / [0.49, 0.23, 0.93])
 *
 * Tier sizing:
 * - T1 Major: 0.085
 * - T2 Strong: 0.065
 * - T3 Niche: 0.045
 * - T4 Seed: 0.035
 */
export function FestivalGlobe({
  festivals,
  venues = [],
  showVenues = false,
  selectedFestival,
  onSelectFestival: _onSelectFestival,
  pinMode = "cluster",
  className = "",
}: FestivalGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(4.7); // Initial camera centered around North America (US-first)
  const thetaRef = useRef(0.3); // Slight tilt down to Northern Hemisphere
  const targetPhiRef = useRef<number | null>(null);
  const targetThetaRef = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // When a festival is selected, smoothly rotate globe to its coordinates
  useEffect(() => {
    if (!selectedFestival) return;
    // Longitude to phi in cobe: lng in degrees -> phi in radians
    // lng of -118 (LA) corresponds to phi ~ 4.7
    // general formula: phi = Math.PI - (lng * Math.PI) / 180 (modulo 2PI)
    const radLng = (selectedFestival.lng * Math.PI) / 180;
    const targetPhi = -radLng + Math.PI / 2;
    const targetTheta = (selectedFestival.lat * Math.PI) / 180 * 0.5;

    targetPhiRef.current = targetPhi;
    targetThetaRef.current = Math.max(-0.6, Math.min(0.8, targetTheta));
  }, [selectedFestival]);

  useEffect(() => {
    if (prefersReducedMotion || !canvasRef.current) return;

    const pins = pinsForGlobe(festivals, pinMode);
    const markers = pins.map((pin) => {
      const f = pin.festival;
      let size = 0.045;
      if (f.tier === "T1") size = 0.085;
      else if (f.tier === "T2") size = 0.065;
      else if (f.tier === "T3") size = 0.045;
      else if (f.tier === "T4") size = 0.035;
      if (pin.count > 1) size = Math.min(0.14, size + Math.log2(pin.count) * 0.012);
      if (selectedFestival?.id === f.id) size = 0.12;

      return {
        location: [pin.lat, pin.lng] as [number, number],
        size,
      };
    });

    if (showVenues) {
      for (const venue of venues) {
        if (!Number.isFinite(venue.lat) || !Number.isFinite(venue.lng)) continue;
        markers.push({ location: [venue.lat, venue.lng], size: 0.02 });
      }
    }

    let currentPhi = phiRef.current;
    let currentTheta = thetaRef.current;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 1000,
      height: 1000,
      phi: currentPhi,
      theta: currentTheta,
      dark: 1,
      diffuse: 1.25,
      mapSamples: 16000,
      mapBrightness: 5.5,
      baseColor: [0.12, 0.1, 0.09], // Comic dark parchment
      markerColor: [220 / 255, 38 / 255, 38 / 255], // Comic punch red / crimson
      glowColor: [180 / 255, 83 / 255, 9 / 255], // Gold ambiance (#b45309)
      markers,
      onRender: (state) => {
        if (!pointerInteracting.current) {
          // If animating towards a target selected point:
          if (targetPhiRef.current !== null) {
            const diffPhi = targetPhiRef.current - currentPhi;
            currentPhi += diffPhi * 0.05;
            if (Math.abs(diffPhi) < 0.002) targetPhiRef.current = null;
          } else {
            // Gentle continuous rotation
            currentPhi += 0.0025;
          }

          if (targetThetaRef.current !== null) {
            const diffTheta = targetThetaRef.current - currentTheta;
            currentTheta += diffTheta * 0.05;
            if (Math.abs(diffTheta) < 0.002) targetThetaRef.current = null;
          }
        } else {
          currentPhi += pointerInteractionMovement.current;
          pointerInteractionMovement.current = 0;
        }

        phiRef.current = currentPhi;
        thetaRef.current = currentTheta;
        state.phi = currentPhi;
        state.theta = currentTheta;
      },
    });

    setTimeout(() => {
      if (canvasRef.current) canvasRef.current.style.opacity = "1";
    }, 50);

    return () => globe.destroy();
  }, [festivals, venues, showVenues, selectedFestival, prefersReducedMotion, pinMode]);

  if (!mounted) {
    return (
      <div className={`relative flex items-center justify-center min-h-[380px] ${className}`}>
        <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Fallback for reduced-motion
  if (prefersReducedMotion) {
    return (
      <div className={`p-6 border-2 border-stone-800 bg-stone-900/40 rounded-xl text-center ${className}`}>
        <p className="text-sm uppercase tracking-widest text-amber-400 font-bold mb-2">
          Interactive Globe Paused (Reduced Motion)
        </p>
        <p className="text-xs text-stone-200 max-w-md mx-auto">
          {festivals.length} gatherings on the roster. The directory below stays usable while the globe is paused.
        </p>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      <div
        className="relative w-full max-w-[540px] aspect-square flex items-center justify-center cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - pointerInteractionMovement.current;
          targetPhiRef.current = null; // Cancel automated camera on manual drag
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = (e.clientX - pointerInteracting.current) * 0.005;
            pointerInteractionMovement.current = delta;
            pointerInteracting.current = e.clientX;
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = (e.touches[0].clientX - pointerInteracting.current) * 0.005;
            pointerInteractionMovement.current = delta;
            pointerInteracting.current = e.touches[0].clientX;
          }
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            width: "100%",
            height: "100%",
            maxWidth: 540,
            maxHeight: 540,
            opacity: 0,
            transition: "opacity 0.6s ease",
          }}
        />

        {/* Floating Controls Overlay */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-mono text-stone-200 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-stone-700">
          <span>
            Drag to spin · {pinsForGlobe(festivals, pinMode).length} pins · {festivals.length} on the roster
          </span>
          {selectedFestival && (
            <span className="truncate max-w-[200px] text-amber-400 font-bold">
              ★ {selectedFestival.name} ({selectedFestival.city})
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
