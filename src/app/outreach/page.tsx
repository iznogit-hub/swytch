import { PrismaClient } from '@prisma/client';
import { OutreachCockpit } from '@/components/outreach/OutreachCockpit';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function OutreachDashboard() {
  const draftedLeads = await prisma.liveIntentLead.findMany({
    where: { status: 'DRAFTED' },
    orderBy: { intentScore: 'desc' },
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">
            Sniper Cockpit
          </h1>
          <p className="text-zinc-400 mt-2">
            Review and actuate AI-drafted responses for high-intent leads.
          </p>
        </header>

        <OutreachCockpit initialLeads={draftedLeads} />
      </div>
    </div>
  );
}
