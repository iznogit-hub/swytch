import { SWYTCHHeader } from '@/components/swytch/header';
import { EngagementScreen } from '@/components/swytch/engagement-screen';

export default function EngagementPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <EngagementScreen />
      </main>
    </div>
  );
}
