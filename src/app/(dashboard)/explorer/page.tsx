import { PrismaClient } from '@prisma/client';
import { Database, Search, Filter } from 'lucide-react';
import { ExportCsvButton } from '@/components/dashboard/ExportCsvButton';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function CRMExplorerPage() {
  // Fetch up to 100 historical leads for the UI table
  const leads = await prisma.liveIntentLead.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
  });

  const totalCount = await prisma.liveIntentLead.count();

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 py-12 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-zinc-900/40 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <Database className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">CRM Data Explorer</h1>
              <p className="text-sm text-zinc-400 font-mono mt-1">Total Historical Records: {totalCount.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <ExportCsvButton />
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="text-xs uppercase bg-black text-zinc-500 border-b border-zinc-800 font-mono tracking-wider">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold whitespace-nowrap">Timestamp</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Source</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Topic & Score</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Contact Data</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {leads.map((lead) => {
                  
                  // Status Badge Colors
                  let badgeColor = 'bg-zinc-800 text-zinc-400 border-zinc-700';
                  if (lead.status === 'CONVERTED') badgeColor = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
                  if (lead.status === 'DRAFTED') badgeColor = 'bg-sky-500/10 text-sky-400 border-sky-500/20';
                  if (lead.status === 'SHADOWBANNED') badgeColor = 'bg-red-500/10 text-red-400 border-red-500/20';

                  return (
                    <tr key={lead.id} className="hover:bg-zinc-900/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-400 font-mono">
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
                        }).format(new Date(lead.createdAt))}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2.5 py-1 bg-[#111] text-[10px] font-bold rounded-md text-zinc-300 uppercase tracking-wider border border-zinc-800">
                          {lead.source}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-zinc-200 font-medium truncate max-w-[200px]">{lead.topic}</span>
                          <span className="text-[10px] text-zinc-500 font-mono bg-zinc-900 px-1.5 py-0.5 rounded">
                            {lead.intentScore}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-mono text-xs">
                        <div className="flex flex-col gap-1">
                          {lead.phoneNumber ? (
                            <span className="text-emerald-400">+{lead.phoneNumber}</span>
                          ) : (
                            <span className="text-zinc-600">--</span>
                          )}
                          {lead.telegramId && (
                            <span className="text-sky-400 text-[10px]">TG: {lead.telegramId}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded border tracking-wider ${badgeColor}`}>
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 bg-black border-t border-zinc-800 text-xs text-zinc-500 font-mono flex items-center justify-between">
            <span>Showing top {leads.length} historical records</span>
            <span className="flex items-center gap-1"><Filter className="w-3 h-3"/> Limited view for UI performance</span>
          </div>
        </div>

      </div>
    </div>
  );
}
