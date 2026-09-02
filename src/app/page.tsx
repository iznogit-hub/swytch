import { SWYTCHHeader } from '@/components/swytch/header';
import { CommandCenter } from '@/components/swytch/command-center';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <CommandCenter />
      </main>
    </div>
  );
}