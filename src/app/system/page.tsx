import { SWYTCHHeader } from '@/components/swytch/header';
import { SystemHealthScreen } from '@/components/swytch/system-health-screen';

export default function SystemHealthPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <SystemHealthScreen />
      </main>
    </div>
  );
}
