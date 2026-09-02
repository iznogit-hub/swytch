import { SWYTCHHeader } from '@/components/swytch/header';
import { AnalyticsScreen } from '@/components/swytch/analytics-screen';

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <AnalyticsScreen />
      </main>
    </div>
  );
}
