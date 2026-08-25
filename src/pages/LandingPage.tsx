import React from 'react';
import { useAuth } from '../lib/authContext.js';
import { Button } from '../components/common/Button.js';
import { Card } from '../components/common/Card.js';
import {
  Sparkles,
  Camera,
  Mic,
  ShieldCheck,
  FileSearch,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Building2,
  GraduationCap,
  Layers,
  Zap,
  Clock,
  ChevronRight
} from 'lucide-react';

interface LandingPageProps {
  setActiveTab: (tab: string) => void;
  onOpenVoice: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActiveTab, onOpenVoice }) => {
  const { role, switchDemoUser } = useAuth();

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-20">
        <div className="max-w-5xl mx-auto text-center px-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
            <span>Next-Generation AI Campus Operating System</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Your College.{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              One AI.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            The intelligent unified portal where students get instant answers from verified official documents, report infrastructure issues with photos or voice, and administrators resolve problems with automated AI routing.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button
              size="lg"
              variant="gradient"
              onClick={() => setActiveTab('report')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Report a Problem (Photo/Voice)
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => setActiveTab('assistant')}
              leftIcon={<FileSearch className="w-4 h-4 text-indigo-500" />}
            >
              Official Document Q&A
            </Button>

            <Button
              size="lg"
              variant="secondary"
              onClick={onOpenVoice}
              leftIcon={<Mic className="w-4 h-4 text-pink-400" />}
            >
              Try Voice Copilot
            </Button>
          </div>

          {/* Core Product Story Flow Banner */}
          <div className="mt-12 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm max-w-4xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs font-medium">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Step 1</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">User Problem</span>
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300">
                <span className="block text-[10px] font-bold text-indigo-400 uppercase">Step 2</span>
                <span className="font-semibold">Gemini Understands</span>
              </div>
              <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300">
                <span className="block text-[10px] font-bold text-purple-400 uppercase">Step 3</span>
                <span className="font-semibold">Structured Decision</span>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                <span className="block text-[10px] font-bold text-emerald-400 uppercase">Step 4</span>
                <span className="font-semibold">System Action</span>
              </div>
              <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
                <span className="block text-[10px] font-bold text-amber-400 uppercase">Step 5</span>
                <span className="font-semibold">User Sees Result</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Six Core Pillars Feature Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Built for Modern Campus Life
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Eliminating administrative friction and fragmented campus portals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <Card
            hoverable
            onClick={() => setActiveTab('assistant')}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                <FileSearch className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                RAG Document Q&A
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Ask questions about exam regulations, attendance minimums, hostel curfews, and scholarships. Gemini answers exclusively from verified official documents with page citations.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 gap-1">
              <span>Ask Document Assistant</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Card>

          {/* Feature 2 */}
          <Card
            hoverable
            onClick={() => setActiveTab('report')}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-pink-50 dark:bg-pink-950/80 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-4">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Image Problem Detection
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Snap a photo of broken AC ducts, water leaks, or lab projectors. Gemini Vision inspects hazard levels, classifies priority, and extracts location details automatically.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-pink-600 dark:text-pink-400 gap-1">
              <span>Upload Photo to Detect</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Card>

          {/* Feature 3 */}
          <Card
            hoverable
            onClick={onOpenVoice}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Conversational Voice Copilot
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Hands-free voice assistant powered by Gemini 3.7 function calling. Check complaint status, draft tickets by talking, or ask for upcoming hackathons.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-purple-600 dark:text-purple-400 gap-1">
              <span>Launch Voice Orb</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Card>

          {/* Feature 4 */}
          <Card
            hoverable
            onClick={() => setActiveTab('my-complaints')}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Smart Department Routing
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Auto-assigned tickets to Electrical, Civil, IT Support, Sanitation, or Campus Security. Real-time timeline history with verified resolution sign-offs.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 gap-1">
              <span>Track Complaint Status</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Card>

          {/* Feature 5 */}
          <Card
            hoverable
            onClick={() => setActiveTab('events')}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Campus Events & Hackathons
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Discover technical symposiums, workshops, and sports tournaments. One-click registration and natural language matchmaking for freshman students.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-amber-600 dark:text-amber-400 gap-1">
              <span>Browse All Events</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Card>

          {/* Feature 6 */}
          <Card
            hoverable
            onClick={() => {
              switchDemoUser('ADMIN');
              setActiveTab('admin-insights');
            }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Grounded AI Admin Insights
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Strictly calculated from real database numbers. Converts operational statistics into concise executive briefs, bottleneck warnings, and department action items.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 gap-1">
              <span>View Executive Insights</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Card>
        </div>
      </section>

      {/* 3. Dual Role Comparison Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
                <GraduationCap className="w-4 h-4" />
                <span>For Students</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Everything you need to thrive on campus in one tap.
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>No more guessing rules — instant citation-backed answers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Report broken items in 10 seconds via speech or photo</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Real-time status notifications when your room/lab issue is fixed</span>
                </li>
              </ul>
              <Button
                variant="gradient"
                className="mt-6"
                onClick={() => {
                  switchDemoUser('STUDENT');
                  setActiveTab('student-dashboard');
                }}
              >
                Enter Student Dashboard
              </Button>
            </div>

            <div className="lg:border-l lg:border-slate-800 lg:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold mb-4">
                <Building2 className="w-4 h-4" />
                <span>For Administrators & Faculty</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Automated operations & zero unrouted complaints.
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>AI classifies category, priority, and assigns duty department</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Upload PDFs once — instant RAG chunking and vector indexing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Grounding-safe executive reports without artificial stats</span>
                </li>
              </ul>
              <Button
                variant="outline"
                className="mt-6 text-white border-slate-700 hover:bg-slate-800"
                onClick={() => {
                  switchDemoUser('ADMIN');
                  setActiveTab('admin-dashboard');
                }}
              >
                Enter Admin Portal
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
