import React, { useState } from 'react';
import { useAuth } from '../../lib/authContext.js';
import {
  GraduationCap,
  Shield,
  Sparkles,
  Mic,
  Bell,
  Search,
  ChevronDown,
  Building2
} from 'lucide-react';

interface NavbarProps {
  onOpenVoice: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVoice, activeTab, setActiveTab }) => {
  const { user, role, switchDemoUser } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                Campus Copilot
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
                AI Powered
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 -mt-0.5 font-medium hidden sm:block">
              Your College. One AI.
            </p>
          </div>
        </div>

        {/* Center: Search & Navigation */}
        <div className="flex-1 max-w-md hidden md:flex items-center gap-3">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search documents, issues, events, policies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  setActiveTab('assistant');
                }
              }}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
        </div>

        {/* Right: Status, Bell, Voice & Demo Switcher */}
        <div className="flex items-center gap-3">
          {/* Campus Status Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-xs font-semibold border border-emerald-200/80 dark:border-emerald-800/60">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Campus: Normal</span>
          </div>

          {/* Quick Voice Shortcut */}
          <button
            onClick={onOpenVoice}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition active:scale-95"
            title="Launch Voice Copilot"
          >
            <Mic className="w-3.5 h-3.5 animate-pulse" />
            <span className="hidden sm:inline">Voice AI</span>
          </button>

          {/* Notification Bell */}
          <button
            onClick={() => setActiveTab('my-complaints')}
            className="relative p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
          </button>

          {/* Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-medium border border-slate-200 dark:border-slate-700 transition"
            >
              <img
                src={user.photoUrl}
                alt={user.name}
                className="w-6 h-6 rounded-full object-cover ring-2 ring-indigo-500/30"
              />
              <div className="text-left hidden sm:block">
                <span className="block font-semibold leading-tight">{user.name.split(' ')[0]}</span>
                <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  [{role}]
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Role Switcher Menu */}
            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{user.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                  <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">
                    {user.department}
                  </p>
                </div>

                <div className="px-2 py-1.5">
                  <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Switch Demo Role
                  </p>

                  <button
                    onClick={() => {
                      switchDemoUser('STUDENT');
                      setShowRoleMenu(false);
                      setActiveTab('student-dashboard');
                    }}
                    className={`w-full px-3 py-2 text-left rounded-xl text-xs flex items-center justify-between transition ${
                      role === 'STUDENT'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-indigo-500" />
                      <span>Student (Alex Rivera)</span>
                    </div>
                    {role === 'STUDENT' && <span className="text-[10px] text-indigo-600 font-bold">● Active</span>}
                  </button>

                  <button
                    onClick={() => {
                      switchDemoUser('ADMIN');
                      setShowRoleMenu(false);
                      setActiveTab('admin-dashboard');
                    }}
                    className={`w-full px-3 py-2 text-left rounded-xl text-xs flex items-center justify-between transition ${
                      role === 'ADMIN'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-purple-500" />
                      <span>Admin (Dr. Evelyn Vance)</span>
                    </div>
                    {role === 'ADMIN' && <span className="text-[10px] text-purple-600 font-bold">● Active</span>}
                  </button>

                  <button
                    onClick={() => {
                      switchDemoUser('STAFF');
                      setShowRoleMenu(false);
                      setActiveTab('admin-complaints');
                    }}
                    className={`w-full px-3 py-2 text-left rounded-xl text-xs flex items-center justify-between transition ${
                      role === 'STAFF'
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-emerald-500" />
                      <span>Staff (Marcus Thorne)</span>
                    </div>
                    {role === 'STAFF' && <span className="text-[10px] text-emerald-600 font-bold">● Active</span>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
