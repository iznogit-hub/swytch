'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NicheDemoPageRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-zinc-400 font-mono text-xs">
      Redirecting to Swytch OS Command Center...
    </div>
  );
}