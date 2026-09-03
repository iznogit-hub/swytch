import { SWYTCHHeader } from '@/components/swytch/header';
import { PublisherScreen } from '@/components/swytch/publisher-screen';

export default function PublishingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050508] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <PublisherScreen />
      </main>
    </div>
  );
}
