import React, { useState, useEffect } from 'react';
import { useAuth } from '../../lib/authContext.js';
import { ApiClient } from '../../lib/api.js';
import { Complaint, CollegeEvent } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge.js';
import {
  Sparkles,
  Camera,
  Mic,
  FileSearch,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Building,
  MapPin,
  Search,
  Info
} from 'lucide-react';

export const StudentDashboard: React.FC<{
  setActiveTab: (tab: string) => void;
  onOpenVoice: () => void;
}> = ({ setActiveTab, onOpenVoice }) => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [events, setEvents] = useState<CollegeEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [heroPrompt, setHeroPrompt] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [complaintsData, eventsData] = await Promise.all([
          ApiClient.getMyComplaints(),
          ApiClient.getEvents()
        ]);
        setComplaints(complaintsData);
        setEvents(eventsData.slice(0, 3));
      } catch (err) {
        console.error('Error loading student dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroPrompt.trim()) {
      setActiveTab('assistant');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Sleek Hero AI Search Section */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-500/10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            AI Campus Assistant
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            How can I help you today, {user.name.split(' ')[0]}?
          </h1>
          <p className="text-indigo-100 text-sm mt-2 font-medium">
            Ask about course schedules, hostel regulations, cafeteria menus, or campus maintenance.
          </p>

          <form onSubmit={handleHeroSubmit} className="mt-6 flex items-center bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
            <Search className="w-5 h-5 text-indigo-200 ml-3 shrink-0" />
            <input
              type="text"
              placeholder="Ask anything about campus life, policies, or report an issue..."
              value={heroPrompt}
              onChange={(e) => setHeroPrompt(e.target.value)}
              className="bg-transparent border-none text-white placeholder-indigo-200 text-sm w-full px-3 py-2 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-white text-indigo-600 px-4 py-2.5 rounded-xl font-bold text-xs hover:bg-indigo-50 transition shadow-sm shrink-0 flex items-center gap-1.5"
            >
              <span>Ask AI</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Quick suggestion pills */}
          <div className="flex items-center gap-2 mt-4 flex-wrap text-xs">
            <span className="text-indigo-200 text-[11px] font-medium">Popular:</span>
            <button
              onClick={() => setActiveTab('assistant')}
              className="bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-indigo-100 transition text-[11px]"
            >
              Library hours?
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className="bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-indigo-100 transition text-[11px]"
            >
              Hostel curfew rule
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className="bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-indigo-100 transition text-[11px]"
            >
              Report AC leakage
            </button>
          </div>
        </div>

        {/* Decorative background orb */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 2. Sleek Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Total Filed
          </p>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">{total}</span>
            <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Lifetime</span>
          </div>
          <div className="mt-3 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            In Progress
          </p>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400">{inProgress}</span>
            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Assigned</span>
          </div>
          <div className="mt-3 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${total ? (inProgress / total) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Resolved
          </p>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">{resolved}</span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Closed</span>
          </div>
          <div className="mt-3 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${total ? (resolved / total) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Pending Action
          </p>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">{pending}</span>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">Queue</span>
          </div>
          <div className="mt-3 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full"
              style={{ width: `${total ? (pending / total) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Main Split View: Left Content & Right Copilot Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2 Cols): Quick Action Cards & Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Action Bento */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card
              hoverable
              onClick={() => setActiveTab('report')}
              className="p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Camera className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">Report Maintenance</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Photo & voice AI defect scanning</p>
                </div>
              </div>
            </Card>

            <Card
              hoverable
              onClick={() => setActiveTab('assistant')}
              className="p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <FileSearch className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">Ask Document AI</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Exam rules & campus FAQs</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Complaints Table/Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Recent Activity & Tickets</h3>
              <button
                onClick={() => setActiveTab('my-complaints')}
                className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:underline flex items-center gap-1"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {complaints.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveTab('my-complaints')}
                  className="p-5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                      <Building className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                        <span>{item.id}</span>
                        <span>•</span>
                        <span>{item.assignedDepartment}</span>
                        <span>•</span>
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <StatusBadge status={item.status} />
                  </div>
                </div>
              ))}

              {complaints.length === 0 && !loading && (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No tickets logged yet. Click Report Maintenance to submit your first issue.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Copilot Insights & Voice Orb Rail */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-indigo-100 dark:border-indigo-950/60 shadow-sm p-6 relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Copilot Insights
                </span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>

              {/* Alert Note 1 */}
              <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 mb-4 border-l-4 border-indigo-500">
                <p className="text-xs font-bold text-slate-900 dark:text-white">Exam Registration Open</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Deadline for Spring 2026 course registrations is Friday, 5:00 PM. Verify electives in Document AI.
                </p>
              </div>

              {/* Alert Note 2 */}
              <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 mb-6 border-l-4 border-emerald-500">
                <p className="text-xs font-bold text-slate-900 dark:text-white">Campus Wifi Maintenance</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  East Wing access points upgraded to Wifi 7. Speeds increased by 40%.
                </p>
              </div>
            </div>

            {/* Sleek Voice Copilot Action Button */}
            <div className="space-y-2">
              <button
                onClick={onOpenVoice}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all active:scale-98"
              >
                <Mic className="w-4 h-4 text-white animate-pulse" />
                <span>Talk to Campus Copilot</span>
                <div className="flex items-center gap-0.5 ml-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </button>
              <p className="text-center text-[10px] text-slate-400">
                Powered by Google Gemini 3.7 Flash Live API
              </p>
            </div>
          </div>

          {/* Upcoming Events Mini-Widget */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Upcoming Events</h3>
              <button
                onClick={() => setActiveTab('events')}
                className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
              >
                View all
              </button>
            </div>

            <div className="space-y-3">
              {events.map((evt) => (
                <div
                  key={evt.id}
                  onClick={() => setActiveTab('events')}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 hover:border-indigo-500/40 transition cursor-pointer"
                >
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 uppercase">
                    {evt.category}
                  </span>
                  <h4 className="font-semibold text-xs text-slate-900 dark:text-white mt-1 line-clamp-1">
                    {evt.title}
                  </h4>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(evt.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                    <span className="truncate max-w-[120px]">{evt.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
