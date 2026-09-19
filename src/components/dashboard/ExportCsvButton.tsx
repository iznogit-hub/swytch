'use client';

import React from 'react';
import { Download } from 'lucide-react';

export function ExportCsvButton() {
  const handleExport = () => {
    // Standard browser navigation handles the file download prompt natively
    window.location.href = '/api/export/leads';
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-4 py-2 bg-[#111115] border border-zinc-800 text-zinc-300 font-medium rounded-lg hover:bg-zinc-800 hover:text-white hover:border-emerald-500/50 transition-all shadow-sm group"
    >
      <Download className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
      Export CSV
    </button>
  );
}
