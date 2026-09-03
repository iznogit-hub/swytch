import { SWYTCHHeader } from '@/components/swytch/header';
import { AnalyticsScreen } from '@/components/swytch/analytics-screen';

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050508] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <AnalyticsScreen />
      </main>
    </div>
  );
}
