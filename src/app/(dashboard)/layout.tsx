'use client';

import React from 'react';
import { SWYTCHSidebar } from '@/components/swytch/sidebar';
import { SystemHealthScreen } from '@/components/swytch/system-health-screen';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#050505] font-sans selection:bg-lime-500/30">
      <SWYTCHSidebar />
      
      <div className="flex flex-1 flex-col relative overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        
        {/* Persistent System Health Footer */}
        <div className="absolute bottom-0 left-0 w-full z-40">
          <SystemHealthScreen />
        </div>
      </div>
    </div>
  );
}
