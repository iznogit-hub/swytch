import { PrismaClient } from '@prisma/client';
import { Phone, UserCircle, Target, Clock, MessageSquareQuote } from 'lucide-react';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function CapturedLeadsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const sourceFilter = typeof searchParams.source === 'string' ? searchParams.source : undefined;

  const convertedLeads = await prisma.liveIntentLead.findMany({
    where: { 
      status: 'CONVERTED',
      ...(sourceFilter ? { source: sourceFilter } : {})
    },
    orderBy: { updatedAt: 'desc' },
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
            Captured Leads
          </h1>
          <p className="text-zinc-400 mt-2 flex items-center gap-2">
            <UserCircle className="w-4 h-4 text-violet-500" />
            Verified contacts ingested from Telegram Contact Traps
          </p>
        </header>

        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <span className="text-sm text-zinc-500 font-medium mr-2">Filter by Source:</span>
          <a href="/leads" className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${!sourceFilter ? 'bg-violet-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}>
            All Leads
          </a>
          <a href="/leads?source=reddit" className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${sourceFilter === 'reddit' ? 'bg-violet-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}>
            Reddit
          </a>
          <a href="/leads?source=bluesky" className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${sourceFilter === 'bluesky' ? 'bg-violet-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}>
            Bluesky
          </a>
          <a href="/leads?source=telegram_direct" className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${sourceFilter === 'telegram_direct' ? 'bg-violet-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}>
            Telegram
          </a>
        </div>

        {convertedLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 border border-zinc-800 rounded-2xl bg-[#111115]">
            <Target className="w-16 h-16 text-violet-500/50 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">No Verified Leads Yet</h2>
            <p className="text-zinc-500">The Telegram trap is active and waiting for inbound interactions.</p>
          </div>
        ) : (
          <div className="bg-[#111115] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-zinc-300">
                <thead className="text-xs uppercase bg-black/40 text-zinc-500 border-b border-zinc-800">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Contact Info</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Source / Intent</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Context Snippet</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Captured At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {convertedLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-black/20 transition-colors group">
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2 text-white font-medium text-base mb-1">
                            <Phone className="w-4 h-4 text-emerald-400" />
                            +{lead.phoneNumber}
                          </div>
                          <span className="text-xs text-zinc-500 font-mono">
                            TG: {lead.telegramId}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex flex-col items-start gap-2">
                          <span className="px-2.5 py-1 bg-zinc-800 text-[10px] font-bold rounded-md text-zinc-300 uppercase tracking-wider">
                            {lead.source}
                          </span>
                          <span className="text-xs text-violet-400 font-semibold bg-violet-500/10 px-2 py-0.5 rounded">
                            {lead.topic}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="max-w-md flex items-start gap-2">
                          <MessageSquareQuote className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                            "{lead.content}"
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-xs text-zinc-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(lead.updatedAt).toLocaleString(undefined, {
                          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
