import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './lib/authContext.js';
import { Navbar } from './components/layout/Navbar.js';
import { Sidebar } from './components/layout/Sidebar.js';
import { VoiceCopilotModal } from './components/voice/VoiceCopilotModal.js';

// Pages
import { LandingPage } from './pages/LandingPage.js';
import { StudentDashboard } from './pages/student/StudentDashboard.js';
import { CampusAssistant } from './pages/student/CampusAssistant.js';
import { ReportProblem } from './pages/student/ReportProblem.js';
import { MyComplaints } from './pages/student/MyComplaints.js';
import { DocumentsPage } from './pages/student/DocumentsPage.js';
import { EventsPage } from './pages/student/EventsPage.js';
import { ProfilePage } from './pages/student/ProfilePage.js';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard.js';
import { AdminComplaints } from './pages/admin/AdminComplaints.js';
import { AdminDocuments } from './pages/admin/AdminDocuments.js';
import { AdminEvents } from './pages/admin/AdminEvents.js';
import { AdminInsights } from './pages/admin/AdminInsights.js';
import { AdminUsers } from './pages/admin/AdminUsers.js';
import { AdminDepartments } from './pages/admin/AdminDepartments.js';

function MainApp() {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);
  const [initialDocQuestion, setInitialDocQuestion] = useState<string>('');

  // Handle document question routing
  const handleAskAboutDoc = (question: string) => {
    setInitialDocQuestion(question);
    setActiveTab('assistant');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage setActiveTab={setActiveTab} onOpenVoice={() => setIsVoiceOpen(true)} />;

      // Student Pages
      case 'student-dashboard':
        return <StudentDashboard setActiveTab={setActiveTab} onOpenVoice={() => setIsVoiceOpen(true)} />;
      case 'assistant':
        return <CampusAssistant />;
      case 'report':
        return (
          <ReportProblem
            onSuccess={(id) => setActiveTab('my-complaints')}
            onOpenVoice={() => setIsVoiceOpen(true)}
          />
        );
      case 'my-complaints':
        return <MyComplaints />;
      case 'documents':
        return <DocumentsPage onAskAboutDoc={handleAskAboutDoc} />;
      case 'events':
        return <EventsPage />;
      case 'profile':
        return <ProfilePage />;

      // Admin Pages
      case 'admin-dashboard':
        return <AdminDashboard setActiveTab={setActiveTab} />;
      case 'admin-complaints':
        return <AdminComplaints />;
      case 'admin-documents':
        return <AdminDocuments />;
      case 'admin-events':
        return <AdminEvents />;
      case 'admin-insights':
        return <AdminInsights />;
      case 'admin-users':
        return <AdminUsers />;
      case 'admin-departments':
        return <AdminDepartments />;

      default:
        return <LandingPage setActiveTab={setActiveTab} onOpenVoice={() => setIsVoiceOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenVoice={() => setIsVoiceOpen(true)}
      />

      {/* Main Body */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Persistent Desktop Sidebar */}
        {activeTab !== 'landing' && (
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        )}

        {/* Dynamic Route Content */}
        <main className={`flex-1 p-4 sm:p-6 lg:p-8 min-w-0 ${activeTab === 'landing' ? 'max-w-7xl mx-auto' : ''}`}>
          {renderContent()}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/60 py-6 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-700 dark:text-slate-300">
          Campus Copilot — Your College, One AI.
        </p>
        <p className="mt-1">
          Built with React 19, Tailwind CSS, Google Gemini 3.7 Flash SDK & Firebase Architecture.
        </p>
      </footer>

      {/* Floating Interactive AI Voice Copilot Modal */}
      <VoiceCopilotModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
