import React, { useState, useEffect } from 'react';
import { ApiClient } from '../../lib/api.js';
import { Complaint, ComplaintStatus } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge.js';
import { Modal } from '../../components/common/Modal.js';
import {
  ShieldAlert,
  Search,
  Filter,
  MapPin,
  Building,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  History,
  Eye,
  RefreshCw
} from 'lucide-react';

export const MyComplaints: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const loadComplaints = async () => {
    setLoading(true);
    try {
      const data = await ApiClient.getMyComplaints();
      setComplaints(data);
    } catch (err) {
      console.error('Error fetching complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const filtered = complaints.filter((c) => {
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            My Complaints & Grievances
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track real-time progress, assigned maintenance department, and official resolution timeline.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadComplaints}
          leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />}
        >
          Refresh
        </Button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ticket ID, title, or room location..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {['All', 'Pending', 'In Progress', 'Resolved'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                statusFilter === st
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Complaints List */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 bg-slate-100 dark:bg-slate-800/60 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <ShieldAlert className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">No complaints found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {searchQuery || statusFilter !== 'All'
              ? 'Try adjusting your search filters.'
              : 'You have not registered any complaints yet.'}
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <Card
              key={item.id}
              hoverable
              onClick={() => setSelectedComplaint(item)}
              className="p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                      {item.id}
                    </span>
                    <StatusBadge status={item.status} />
                    <PriorityBadge priority={item.priority} />
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1 flex-wrap">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      {item.assignedDepartment}
                    </span>
                  </div>
                </div>

                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt="Defect proof"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
                  />
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Complaint Detail & Timeline Modal */}
      <Modal
        isOpen={!!selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        title={
          selectedComplaint && (
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded">
                {selectedComplaint.id}
              </span>
              <span className="truncate">{selectedComplaint.title}</span>
            </div>
          )
        }
        maxWidth="2xl"
      >
        {selectedComplaint && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 flex-wrap pb-3 border-b border-slate-100 dark:border-slate-800">
              <StatusBadge status={selectedComplaint.status} />
              <PriorityBadge priority={selectedComplaint.priority} />
              <span className="text-xs font-semibold text-slate-500">
                Department: {selectedComplaint.assignedDepartment}
              </span>
            </div>

            {selectedComplaint.imageUrl && (
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Submitted Photo Evidence
                </span>
                <img
                  src={selectedComplaint.imageUrl}
                  alt="Defect"
                  className="w-full max-h-60 rounded-2xl object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                />
              </div>
            )}

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Description
              </span>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl">
                {selectedComplaint.description}
              </p>
            </div>

            {/* AI Analysis Summary if present */}
            {selectedComplaint.aiAnalysis && (
              <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-xs space-y-1">
                <span className="font-bold text-indigo-700 dark:text-indigo-300">
                  AI Inspection Verdict
                </span>
                <p className="text-slate-600 dark:text-slate-300">
                  {selectedComplaint.aiAnalysis.description}
                </p>
                {selectedComplaint.aiAnalysis.recommendedAction && (
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                    Recommended Action: {selectedComplaint.aiAnalysis.recommendedAction}
                  </p>
                )}
              </div>
            )}

            {/* Resolution Note if resolved */}
            {selectedComplaint.resolution && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Resolution Details</span>
                </div>
                <p className="text-slate-700 dark:text-slate-200">
                  {selectedComplaint.resolution.resolutionNotes}
                </p>
                <span className="block mt-1 text-slate-400 text-[10px]">
                  Resolved by {selectedComplaint.resolution.resolvedBy} on{' '}
                  {new Date(selectedComplaint.resolution.resolvedAt).toLocaleString()}
                </span>
              </div>
            )}

            {/* Timeline */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                Lifecycle Timeline
              </span>
              <div className="space-y-3 relative pl-4 border-l-2 border-slate-200 dark:border-slate-700 ml-2">
                {selectedComplaint.timeline?.map((tl, i) => (
                  <div key={i} className="relative">
                    <div className="w-3 h-3 rounded-full bg-indigo-600 absolute -left-[23px] top-1.5 ring-4 ring-white dark:ring-slate-900" />
                    <div className="text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {tl.status}
                      </span>{' '}
                      <span className="text-slate-400 text-[10px]">
                        • {new Date(tl.timestamp).toLocaleString()}
                      </span>
                      <p className="text-slate-600 dark:text-slate-400 mt-0.5">{tl.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
