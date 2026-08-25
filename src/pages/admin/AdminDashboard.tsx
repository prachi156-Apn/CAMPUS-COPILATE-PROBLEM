import React, { useState, useEffect } from 'react';
import { ApiClient } from '../../lib/api.js';
import { Complaint, InsightMetrics } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge.js';
import {
  BarChart3,
  ShieldAlert,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Building,
  TrendingUp,
  MapPin
} from 'lucide-react';

export const AdminDashboard: React.FC<{
  setActiveTab: (tab: string) => void;
}> = ({ setActiveTab }) => {
  const [metrics, setMetrics] = useState<InsightMetrics | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [metricsData, complaintsData] = await Promise.all([
          ApiClient.getMetricsSummary(),
          ApiClient.getAllComplaints()
        ]);
        setMetrics(metricsData);
        setComplaints(complaintsData);
      } catch (err) {
        console.error('Failed to load admin metrics:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const urgentComplaints = complaints.filter(
    (c) => c.priority === 'High' && c.status !== 'Resolved' && c.status !== 'Rejected'
  );

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Operations Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Administrator Overview
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time status of university complaints, AI routing accuracy, and maintenance turnaround.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveTab('admin-insights')}
            leftIcon={<Sparkles className="w-4 h-4 text-purple-500" />}
          >
            AI Grounded Insights
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setActiveTab('admin-complaints')}
          >
            Manage All Tickets
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      {metrics && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <Card className="p-4 bg-slate-900 text-white">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Total Tickets</span>
            <p className="text-2xl font-black mt-1">{metrics.totalComplaints}</p>
          </Card>

          <Card className="p-4 border-amber-500/30">
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase">Pending</span>
            <p className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">{metrics.pendingComplaints}</p>
          </Card>

          <Card className="p-4 border-blue-500/30">
            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase">In Progress</span>
            <p className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">{metrics.inProgressComplaints}</p>
          </Card>

          <Card className="p-4 border-emerald-500/30">
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">Resolved</span>
            <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{metrics.resolvedComplaints}</p>
          </Card>

          <Card className="p-4 border-rose-500/30">
            <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 uppercase">High Priority</span>
            <p className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">{metrics.highPriorityComplaints}</p>
          </Card>

          <Card className="p-4 bg-gradient-to-tr from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-indigo-950/40">
            <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">Resolution Rate</span>
            <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{metrics.resolutionRatePercentage}%</p>
          </Card>
        </div>
      )}

      {/* Urgent High Priority Attention Box */}
      {urgentComplaints.length > 0 && (
        <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 text-rose-600 animate-pulse" />
              <span>Requires Immediate Administrative Action ({urgentComplaints.length})</span>
            </div>
            <button
              onClick={() => setActiveTab('admin-complaints')}
              className="text-xs font-semibold text-rose-700 dark:text-rose-300 hover:underline flex items-center gap-1"
            >
              <span>View in tickets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {urgentComplaints.map((item) => (
              <Card
                key={item.id}
                hoverable
                onClick={() => setActiveTab('admin-complaints')}
                className="p-3.5 bg-white/80 dark:bg-slate-900/80 border-rose-200"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-rose-600">{item.id}</span>
                  <StatusBadge status={item.status} />
                </div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.location} • {item.assignedDepartment}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Department Breakdown & Category Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Building className="w-4 h-4 text-indigo-500" />
            <span>Department Load Distribution</span>
          </h3>

          {metrics?.departmentBreakdown ? (
            <div className="space-y-3">
              {Object.entries(metrics.departmentBreakdown).map(([dept, count]) => {
                const countNum = Number(count) || 0;
                const pct = metrics.totalComplaints > 0 ? Math.round((countNum / metrics.totalComplaints) * 100) : 0;
                return (
                  <div key={dept} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{dept}</span>
                      <span className="text-slate-500 font-mono">{countNum} tickets ({pct}%)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400">Loading department statistics...</p>
          )}
        </Card>

        <Card className="p-6 space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-purple-500" />
            <span>Category Incident Frequency</span>
          </h3>

          {metrics?.categoryBreakdown ? (
            <div className="space-y-3">
              {Object.entries(metrics.categoryBreakdown).map(([cat, count]) => {
                const countNum = Number(count) || 0;
                const pct = metrics.totalComplaints > 0 ? Math.round((countNum / metrics.totalComplaints) * 100) : 0;
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{cat}</span>
                      <span className="text-slate-500 font-mono">{countNum} incidents</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-purple-600 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400">Loading category breakdown...</p>
          )}
        </Card>
      </div>
    </div>
  );
};
