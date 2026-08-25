import React from 'react';
import { useAuth } from '../../lib/authContext.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import {
  User,
  GraduationCap,
  Mail,
  Shield,
  Calendar,
  Building,
  CheckCircle2,
  Sparkles,
  QrCode
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, role, switchDemoUser } = useAuth();

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Campus Digital Identity
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Your official University Student ID Card and credentials verified across campus systems.
        </p>
      </div>

      {/* Digital Smart Campus Card */}
      <div className="bg-gradient-to-tr from-indigo-900 via-indigo-800 to-purple-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-indigo-400/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <img
              src={user.photoUrl}
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider mb-1.5 backdrop-blur-sm">
                <Sparkles className="w-3 h-3 text-indigo-300" />
                <span>Verified Student ID</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">{user.name}</h2>
              <p className="text-xs text-indigo-200">{user.department}</p>
              <p className="text-[11px] font-mono text-indigo-300 mt-1">ID: {user.studentId}</p>
            </div>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 shrink-0 text-center">
            <div className="w-16 h-16 bg-white rounded-xl p-1 mx-auto flex items-center justify-center">
              <QrCode className="w-14 h-14 text-slate-900" />
            </div>
            <span className="block text-[9px] font-mono tracking-widest text-indigo-200 mt-1 uppercase">
              Gate Access
            </span>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-indigo-200 relative z-10">
          <div>
            <span className="text-[10px] uppercase text-indigo-300 block font-bold">Email</span>
            <span className="text-white font-medium truncate block">{user.email}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase text-indigo-300 block font-bold">Role</span>
            <span className="text-white font-medium block">{user.role}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase text-indigo-300 block font-bold">Registered Since</span>
            <span className="text-white font-medium block">
              {new Date(user.createdAt || '2025-08-10').toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Role Switcher Sandbox for Hackathon Judges */}
      <Card className="p-6 space-y-4">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white">
          Hackathon Sandbox Role Switcher
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Switch user profiles instantly to evaluate Student, Administrator, and Maintenance Staff workflows.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <Button
            variant={role === 'STUDENT' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => switchDemoUser('STUDENT')}
          >
            Alex Rivera (Student)
          </Button>

          <Button
            variant={role === 'ADMIN' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => switchDemoUser('ADMIN')}
          >
            Dr. Evelyn Vance (Admin)
          </Button>

          <Button
            variant={role === 'STAFF' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => switchDemoUser('STAFF')}
          >
            Marcus Thorne (Staff)
          </Button>
        </div>
      </Card>
    </div>
  );
};
