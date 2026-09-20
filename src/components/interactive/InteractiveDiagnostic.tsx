'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SmartAdSlot, SmartAdSlotRef } from '@/components/ads/SmartAdSlot';

export function InteractiveDiagnostic({ topic }: { topic?: string }) {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({ energy: '', duration: '' });
  const [isAdBlocked, setIsAdBlocked] = useState(false);
  const adRef = useRef<SmartAdSlotRef>(null);

  const energies = ['Career', 'Love', 'Inner Growth', 'Creative Block'];
  const durations = ['Today', 'Next Lunar Cycle', 'Year'];

  const handleStepTransition = (key: string, value: string) => {
    const newSelections = { ...selections, [key]: value };
    setSelections(newSelections);
    
    // Attempt Ad Refresh on state transition
    if (adRef.current) {
      adRef.current.refreshAd({ intent: value });
    }

    if (step < 3) {
      setStep(step + 1);
    } else {
      // Step 3 Completion: Fire Telemetry
      const payload = {
        intent: newSelections,
        screenWidth: window.innerWidth,
        screenHeight: window.innerHeight,
        referrer: document.referrer || '',
      };
      
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon('/api/telemetry/event', blob);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-[#0a0a0a] rounded-3xl border border-zinc-800 shadow-2xl relative overflow-hidden">
      
      {/* Dynamic Ad Placement / Fallback */}
      <div className="mb-8 min-h-[250px] w-full relative flex items-center justify-center">
        {!isAdBlocked ? (
          <SmartAdSlot 
            ref={adRef}
            adUnitPath="/1234567/ShiningTarot_InContent"
            size={[300, 250]}
            slotId="div-gpt-ad-1234567-0"
            onAdBlocked={() => setIsAdBlocked(true)}
          />
        ) : (
          <motion.a
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            href="https://t.me/ShiningTarotBot"
            target="_blank"
            className="w-full h-[250px] bg-gradient-to-br from-violet-600/20 to-sky-600/20 border border-violet-500/30 rounded-2xl flex flex-col items-center justify-center gap-4 text-center p-6 group transition-all hover:border-violet-400/50"
          >
            <span className="text-4xl">🔮</span>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white tracking-tight">Unlock Your Reading</h3>
              <p className="text-sm text-zinc-400">Verify via Telegram to bypass ads</p>
            </div>
            <button className="px-6 py-2 bg-violet-500 text-white font-semibold rounded-full group-hover:bg-violet-400 transition-colors">
              Verify Now
            </button>
          </motion.a>
        )}
      </div>

      {/* Obsidian Wizard UI */}
      <div className="relative min-h-[300px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-extrabold text-white">What is your current energetic dilemma?</h2>
              <div className="grid grid-cols-2 gap-4">
                {energies.map((energy) => (
                  <button
                    key={energy}
                    onClick={() => handleStepTransition('energy', energy)}
                    className="p-4 bg-[#111115] border border-zinc-800 rounded-xl text-zinc-300 font-medium hover:bg-zinc-800 hover:text-white transition-all text-left"
                  >
                    {energy}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-extrabold text-white">How far into the future should we look?</h2>
              <div className="grid grid-cols-1 gap-4">
                {durations.map((duration) => (
                  <button
                    key={duration}
                    onClick={() => handleStepTransition('duration', duration)}
                    className="p-4 bg-[#111115] border border-zinc-800 rounded-xl text-zinc-300 font-medium hover:bg-zinc-800 hover:text-white transition-all text-left"
                  >
                    {duration}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center space-y-6 text-center pt-8"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-2xl animate-pulse">
                ✨
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white mb-2">The Cards Have Spoken</h2>
                <p className="text-zinc-400 max-w-md mx-auto">
                  Your reading regarding <strong className="text-white">{selections.energy}</strong> focusing on <strong className="text-white">{selections.duration}</strong> is ready.
                </p>
              </div>
              <button 
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-sky-500 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all hover:scale-105"
                onClick={() => window.location.href = '#reveal'}
              >
                Reveal The Insight
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
