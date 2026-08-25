import React, { useState, useEffect } from 'react';
import { ApiClient } from '../../lib/api.js';
import { AIInsightReport, InsightMetrics } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import {
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  RefreshCw,
  Clock,
  Building,
  Target
} from 'lucide-react';

export const AdminInsights: React.FC = () => {
  const [insights, setInsights] = useState<AIInsightReport | null>(null);
  const [metrics, setMetrics] = useState<InsightMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  const loadAIInsights = async () => {
    setLoading(true);
    try {
      const [insightsData, metricsData] = await Promise.all([
        ApiClient.getAIInsights(),
        ApiClient.getMetricsSummary()
      ]);
      setInsights(insightsData);
      setMetrics(metricsData);
    } catch (err) {
      console.error('Failed to load AI insights:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAIInsights();
  }, []);

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gemini 3.7 Grounded Analytics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            AI Grounded Campus Insights
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Executive operational briefing generated exclusively from real live ticket logs — zero hallucinated metrics.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={loadAIInsights}
          leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />}
        >
          Regenerate AI Report
        </Button>
      </div>

      {loading ? (
        <Card className="p-12 text-center space-y-3 animate-pulse border-indigo-500/30">
          <RefreshCw className="w-8 h-8 text-indigo-600 mx-auto animate-spin" />
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">
            Analyzing operational telemetry & calculating bottleneck trends...
          </h3>
          <p className="text-xs text-slate-400">
            Grounding real complaint ratios with Gemini 3.7 Flash
          </p>
        </Card>
      ) : insights ? (
        <div className="space-y-6">
          {/* Executive Summary Card */}
          <Card className="p-6 border-indigo-500/30 bg-gradient-to-br from-white via-indigo-50/20 to-purple-50/20 dark:from-slate-900 dark:to-indigo-950/20 space-y-4">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="font-bold text-base text-slate-900 dark:text-white">
                  Operational Executive Brief
                </h2>
              </div>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Clock className="w-3.5 h-3.5" />
                Generated {new Date(insights.generatedAt).toLocaleTimeString()}
              </span>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
              {insights.executiveSummary}
            </p>

            {/* Quick Metrics Tag Bar */}
            {metrics && (
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                  Resolution Rate: {metrics.resolutionRatePercentage}%
                </span>
                <span className="px-3 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 font-semibold">
                  High Priority: {metrics.highPriorityComplaints} open
                </span>
                <span className="px-3 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold">
                  Pending Triage: {metrics.pendingComplaints}
                </span>
              </div>
            )}
          </Card>

          {/* Critical Bottlenecks & Hazards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 border-rose-500/20 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-rose-700 dark:text-rose-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Identified Operational Bottlenecks</span>
              </div>

              <ul className="space-y-2.5">
                {insights.criticalBottlenecks.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-rose-50/50 dark:bg-rose-950/30 p-3 rounded-xl border border-rose-100 dark:border-rose-900/50"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-emerald-700 dark:text-emerald-400">
                <Target className="w-4 h-4" />
                <span>Recommended Action Items</span>
              </div>

              <ul className="space-y-2.5">
                {insights.actionItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-emerald-50/50 dark:bg-emerald-950/30 p-3 rounded-xl border border-emerald-100 dark:border-emerald-900/50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Department Recommended Focus */}
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Building className="w-4 h-4 text-indigo-500" />
              <span>Department Workload & Prioritization Guidance</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(insights.departmentRecommendations).map(([dept, rec]) => (
                <div
                  key={dept}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5"
                >
                  <h4 className="font-bold text-xs text-indigo-600 dark:text-indigo-400">
                    {dept}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {rec}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
};
