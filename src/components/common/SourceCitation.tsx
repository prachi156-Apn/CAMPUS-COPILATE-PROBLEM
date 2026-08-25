import React, { useState } from 'react';
import { RAGSourceCitation } from '../../types/index.js';
import { FileText, ChevronDown, ChevronUp, ExternalLink, ShieldCheck } from 'lucide-react';

export const SourceCitation: React.FC<{ sources: RAGSourceCitation[] }> = ({ sources }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>Verified Official Document Sources ({sources.length})</span>
      </div>

      <div className="space-y-2">
        {sources.map((src, idx) => {
          const isExpanded = expandedIndex === idx;

          return (
            <div
              key={idx}
              className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/70 dark:bg-slate-800/40 text-xs transition-all"
            >
              <button
                type="button"
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                className="w-full px-3 py-2 flex items-center justify-between text-left hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition"
              >
                <div className="flex items-center gap-2 min-w-0 pr-2">
                  <FileText className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                    {src.documentTitle}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] shrink-0">
                    Page {src.pageNumber}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                    {Math.round((src.confidenceScore || 0.9) * 100)}% match
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-3 pb-3 pt-1 border-t border-slate-200/60 dark:border-slate-700/60 text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-900/50">
                  <p className="italic leading-relaxed font-serif text-[12px] bg-slate-100/60 dark:bg-slate-800/60 p-2 rounded-lg border border-slate-200/50 dark:border-slate-700/50">
                    "{src.snippet}"
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
