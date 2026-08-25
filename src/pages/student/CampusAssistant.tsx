import React, { useState } from 'react';
import { ApiClient } from '../../lib/api.js';
import { RAGAnswerResponse } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import { SourceCitation } from '../../components/common/SourceCitation.js';
import {
  Sparkles,
  Search,
  FileText,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  CornerDownLeft,
  ChevronRight,
  BookOpen,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

export const CampusAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RAGAnswerResponse | null>(null);
  const [history, setHistory] = useState<Array<{ question: string; response: RAGAnswerResponse }>>([]);

  const sampleQuestions = [
    'What is the minimum attendance required to sit for semester exams?',
    'What are the hostel gate curfew timings on weekends vs weekdays?',
    'How do I apply for the Merit-cum-Means scholarship and what is the deadline?',
    'What is the procedure for grade re-evaluation after final results?'
  ];

  const handleAsk = async (questionToAsk: string) => {
    if (!questionToAsk.trim()) return;
    setLoading(true);
    setQuery(questionToAsk);

    try {
      const data = await ApiClient.askDocuments(questionToAsk);
      setResult(data);
      setHistory((prev) => [{ question: questionToAsk, response: data }, ...prev]);
    } catch (err) {
      console.error('Error asking document AI:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-400/30">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Official University Document RAG Grounding</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            AI Campus Document Assistant
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Ask any question about academic rules, hostel regulations, examination policies, or scholarship criteria. Every answer is grounded directly in official university circulars with precise page citations.
          </p>
        </div>
        <div className="absolute right-0 top-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Query Search Input Bar */}
      <Card className="p-4 sm:p-6 shadow-md border-indigo-500/20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(query);
          }}
          className="space-y-4"
        >
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="E.g., What is the medical leave attendance relaxation policy?"
              className="w-full pl-12 pr-28 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <Button
              type="submit"
              size="md"
              variant="primary"
              isLoading={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2"
            >
              Ask AI
            </Button>
          </div>

          {/* Quick Click Prompts */}
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
              Frequently Asked Regulations:
            </span>
            <div className="flex flex-wrap gap-2">
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAsk(q)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-700 text-xs text-left transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </form>
      </Card>

      {/* Answer Result Display Card */}
      {loading && (
        <Card className="p-8 text-center space-y-3 animate-pulse border-indigo-500/30">
          <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 flex items-center justify-center mx-auto animate-spin">
            <RefreshCw className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
            Searching official university rulebooks & circulars...
          </h3>
          <p className="text-xs text-slate-400">
            Extracting relevant text chunks and verifying citations with Gemini 3.7
          </p>
        </Card>
      )}

      {result && !loading && (
        <Card className="p-6 border-indigo-500/40 shadow-lg relative">
          <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  Official Verified Answer
                </h3>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Grounding Confidence: {Math.round((result.confidence || 0.95) * 100)}%
                </span>
              </div>
            </div>

            {result.answerFound ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Found in Rulebook</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-600 border border-amber-500/20">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Not in Official Circulars</span>
              </span>
            )}
          </div>

          <div className="text-slate-800 dark:text-slate-100 text-sm leading-relaxed whitespace-pre-line">
            {result.answer}
          </div>

          {/* Sources Section */}
          <SourceCitation sources={result.sources} />
        </Card>
      )}

      {/* Query History */}
      {history.length > 1 && (
        <div className="space-y-3 pt-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            Previous Queries In This Session
          </h3>
          <div className="space-y-3">
            {history.slice(1).map((item, idx) => (
              <Card key={idx} className="p-4 bg-slate-50/50 dark:bg-slate-900/50">
                <p className="font-semibold text-xs text-indigo-600 dark:text-indigo-400 mb-1">
                  Q: {item.question}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                  {item.response.answer}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
