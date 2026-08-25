import React from 'react';
import { ComplaintStatus, ComplaintPriority } from '../../types/index.js';
import { Clock, RefreshCw, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

export const StatusBadge: React.FC<{ status: ComplaintStatus; className?: string }> = ({ status, className = '' }) => {
  const styles: Record<ComplaintStatus, { bg: string; text: string; border: string; icon: any }> = {
    Pending: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-500/20',
      icon: Clock
    },
    'In Progress': {
      bg: 'bg-blue-500/10',
      text: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-500/20',
      icon: RefreshCw
    },
    Resolved: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-500/20',
      icon: CheckCircle2
    },
    Rejected: {
      bg: 'bg-rose-500/10',
      text: 'text-rose-600 dark:text-rose-400',
      border: 'border-rose-500/20',
      icon: XCircle
    }
  };

  const config = styles[status] || styles.Pending;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border} ${className}`}
    >
      <Icon className={`w-3.5 h-3.5 ${status === 'In Progress' ? 'animate-spin' : ''}`} />
      <span className="whitespace-nowrap">{status}</span>
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: ComplaintPriority; className?: string }> = ({ priority, className = '' }) => {
  const styles: Record<ComplaintPriority, { bg: string; text: string; border: string }> = {
    Low: {
      bg: 'bg-slate-500/10',
      text: 'text-slate-600 dark:text-slate-400',
      border: 'border-slate-500/20'
    },
    Medium: {
      bg: 'bg-indigo-500/10',
      text: 'text-indigo-600 dark:text-indigo-400',
      border: 'border-indigo-500/20'
    },
    High: {
      bg: 'bg-rose-500/10',
      text: 'text-rose-600 dark:text-rose-400',
      border: 'border-rose-500/30'
    }
  };

  const config = styles[priority] || styles.Medium;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.bg} ${config.text} ${config.border} ${className}`}
    >
      {priority === 'High' && <AlertTriangle className="w-3 h-3 text-rose-500" />}
      <span className="whitespace-nowrap">{priority} Priority</span>
    </span>
  );
};
