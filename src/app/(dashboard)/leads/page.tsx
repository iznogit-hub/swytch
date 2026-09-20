import { PrismaClient } from '@prisma/client';
import { Database, Link as LinkIcon, Activity, Clock, Layers } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function ExtractedDataPage() {
  const processedData = await prisma.processedData.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100, // Show latest 100
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">
            Raw Intelligence Stream
          </h1>
          <p className="text-zinc-400 mt-2 flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-500" />
            Parsed JSON payloads from the Stealth Scraper Data Pipeline
          </p>
        </header>

        {processedData.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 border border-zinc-800 rounded-2xl bg-[#111115]">
            <Layers className="w-16 h-16 text-emerald-500/50 mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">No Processed Data Yet</h2>
            <p className="text-zinc-500">The stealth collector is running, waiting for data to pass through DeepSeek parsing.</p>
          </div>
        ) : (
          <div className="bg-[#111115] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-zinc-300">
                <thead className="text-xs uppercase bg-black/40 text-zinc-500 border-b border-zinc-800">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Source URL</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Sentiment</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Extracted Entities (JSON)</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Processed At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {processedData.map((data) => {
                    const entities = data.extractedEntities as any;
                    const entityString = typeof entities === 'string' ? entities : JSON.stringify(entities, null, 2);
                    
                    return (
                      <tr key={data.id} className="hover:bg-black/20 transition-colors group">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 max-w-[250px]">
                            <LinkIcon className="w-4 h-4 text-zinc-500 shrink-0" />
                            <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer" className="truncate text-emerald-400 hover:underline">
                              {data.sourceUrl}
                            </a>
                          </div>
                        </td>
                        <td className="px-6 py-5 whitespace-nowrap">
                          <span className={`px-2.5 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider ${
                            data.sentiment.toLowerCase() === 'positive' ? 'bg-lime-500/10 text-lime-400' :
                            data.sentiment.toLowerCase() === 'negative' ? 'bg-red-500/10 text-red-400' :
                            'bg-zinc-800 text-zinc-300'
                          }`}>
                            <Activity className="w-3 h-3 inline mr-1" />
                            {data.sentiment}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="max-w-md max-h-32 overflow-y-auto bg-black/40 p-2 rounded border border-zinc-800 custom-scrollbar">
                            <pre className="text-[10px] text-zinc-400 font-mono whitespace-pre-wrap break-all">
                              {entityString || '[]'}
                            </pre>
                          </div>
                        </td>
                        <td className="px-6 py-5 whitespace-nowrap text-xs text-zinc-500 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(data.createdAt).toLocaleString(undefined, {
                            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                          })}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
