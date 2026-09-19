'use client';

import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';

interface SmartAdSlotProps {
  adUnitPath: string;
  size: [number, number] | [number, number][];
  slotId: string;
  targeting?: { key: string; value: string | string[] };
  onAdBlocked?: () => void;
}

export interface SmartAdSlotRef {
  refreshAd: (targeting?: Record<string, string>) => void;
}

// Ensure the global googletag is available on window for TS
declare global {
  interface Window {
    googletag: any;
  }
}

export const SmartAdSlot = forwardRef<SmartAdSlotRef, SmartAdSlotProps>(
  ({ adUnitPath, size, slotId, targeting, onAdBlocked }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const lastRefreshRef = useRef<number>(0);
    const slotRef = useRef<any>(null);
    const [isBlocked, setIsBlocked] = useState(false);

    useEffect(() => {
      let isMounted = true;
      let timer: any = null;

      // Initialize GPT if it doesn't exist
      window.googletag = window.googletag || { cmd: [] };

      const initAd = () => {
        window.googletag.cmd.push(() => {
          if (!isMounted) return;
          
          // Define the slot and attach it to the div ID
          const slot = window.googletag.defineSlot(adUnitPath, size, slotId);
          if (slot) {
            slot.addService(window.googletag.pubads());
            if (targeting) {
              slot.setTargeting(targeting.key, targeting.value);
            }
            slotRef.current = slot;
          }
          
          window.googletag.display(slotId);
        });

        // Ad-blocker detection check after 2 seconds
        timer = setTimeout(() => {
          if (isMounted && containerRef.current) {
            const height = containerRef.current.offsetHeight;
            if (height === 0) {
              setIsBlocked(true);
              if (onAdBlocked) onAdBlocked();
            }
          }
        }, 2000);
      };

      // IAB TCF v2.2 Consent Guard
      if (typeof window.__tcfapi !== 'undefined') {
        window.__tcfapi('addEventListener', 2, (tcData: any, success: boolean) => {
          if (success && (tcData.eventStatus === 'tcloaded' || tcData.eventStatus === 'useractioncomplete')) {
            initAd();
          }
        });
      } else {
        // Non-EEA/UK traffic or TCF not present, proceed normally
        initAd();
      }

      return () => {
        isMounted = false;
        clearTimeout(timer);
        // Clean up the specific GPT slot on unmount
        if (slotRef.current) {
          window.googletag.cmd.push(() => {
            window.googletag.destroySlots([slotRef.current]);
          });
        }
      };
    }, [adUnitPath, size, slotId, onAdBlocked]);

    useImperativeHandle(ref, () => ({
      refreshAd: (targeting?: Record<string, string>) => {
        if (isBlocked || !slotRef.current) return;

        const now = Date.now();
        const COOLDOWN_MS = 30000; // Strict 30-second circuit breaker

        if (now - lastRefreshRef.current >= COOLDOWN_MS) {
          lastRefreshRef.current = now;
          
          window.googletag.cmd.push(() => {
            if (targeting) {
              Object.entries(targeting).forEach(([key, val]) => {
                slotRef.current.setTargeting(key, val);
              });
            }
            window.googletag.pubads().refresh([slotRef.current]);
          });
        } else {
          console.log(`[SmartAdSlot] Refresh bypassed. Waiting for ${COOLDOWN_MS}ms interval.`);
        }
      }
    }));

    if (isBlocked) return null; // Let the parent component handle the UI swap if blocked

    return (
      <div 
        ref={containerRef} 
        id={slotId} 
        className="w-full h-full flex items-center justify-center bg-zinc-900/50 rounded-xl overflow-hidden min-h-[250px]"
      />
    );
  }
);

SmartAdSlot.displayName = 'SmartAdSlot';
