import React from 'react';
import { useAuth } from '../../lib/authContext.js';
import {
  LayoutDashboard,
  AlertCircle,
  FileText,
  Calendar,
  User,
  ShieldAlert,
  BarChart3,
  Users,
  Building,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { user, role } = useAuth();

  const studentNavItems = [
    { id: 'student-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assistant', label: 'AI Campus Assistant', icon: Sparkles, highlight: true },
    { id: 'report', label: 'Report a Problem', icon: AlertCircle },
    { id: 'my-complaints', label: 'My Complaints', icon: ShieldAlert },
    { id: 'documents', label: 'Official Documents', icon: FileText },
    { id: 'events', label: 'Campus Events', icon: Calendar },
    { id: 'profile', label: 'Student Profile', icon: User }
  ];

  const adminNavItems = [
    { id: 'admin-dashboard', label: 'Admin Overview', icon: LayoutDashboard },
    { id: 'admin-complaints', label: 'Manage Complaints', icon: ShieldAlert },
    { id: 'admin-documents', label: 'Document Ingestion (RAG)', icon: FileText },
    { id: 'admin-events', label: 'Event Manager', icon: Calendar },
    { id: 'admin-insights', label: 'AI Grounded Insights', icon: BarChart3, highlight: true },
    { id: 'admin-users', label: 'User Directory', icon: Users },
    { id: 'admin-departments', label: 'Department Routing', icon: Building }
  ];

  const navItems = role === 'ADMIN' ? adminNavItems : studentNavItems;

  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col bg-slate-900 text-slate-100 min-h-[calc(100vh-4rem)] border-r border-slate-800">
      <div className="p-4 space-y-1">
        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {role === 'ADMIN' ? 'Administration' : 'Main Menu'}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/30 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive
                    ? 'text-white'
                    : item.highlight
                    ? 'text-indigo-400'
                    : 'text-slate-400'
                }`}
              />
              <span className="truncate">{item.label}</span>
              {item.highlight && !isActive && (
                <span className="ml-auto px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-indigo-950 text-indigo-400 border border-indigo-800/60">
                  AI
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* College Status Box */}
      <div className="mx-4 my-2 p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/50 text-xs">
        <div className="flex items-center gap-2 text-indigo-400 font-semibold mb-1">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Gemini 3.7 Online</span>
        </div>
        <p className="text-slate-400 text-[11px] leading-relaxed">
          Multimodal vision, RAG document indexing & voice synthesis active.
        </p>
      </div>

      {/* Sleek User Profile Footer Pill */}
      <div className="p-4 border-t border-slate-800 mt-auto">
        <div className="bg-slate-800/90 rounded-2xl p-3 flex items-center gap-3 border border-slate-700/50">
          <img
            src={user.photoUrl}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover shrink-0 border-2 border-slate-700 ring-2 ring-indigo-500/20"
          />
          <div className="overflow-hidden min-w-0">
            <p className="text-xs font-semibold text-white truncate">{user.name}</p>
            <p className="text-[10px] text-slate-400 truncate">
              {user.department} {user.studentId ? `• ${user.studentId}` : `• [${role}]`}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
