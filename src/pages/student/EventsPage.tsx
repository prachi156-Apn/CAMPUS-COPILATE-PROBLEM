import React, { useState, useEffect } from 'react';
import { ApiClient } from '../../lib/api.js';
import { CollegeEvent } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Sparkles,
  CheckCircle2,
  Filter,
  ArrowRight
} from 'lucide-react';

export const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<CollegeEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>('All');
  const [registeredIds, setRegisteredIds] = useState<Set<string>>(new Set());

  const loadEvents = async () => {
    setLoading(true);
    try {
      const data = await ApiClient.getEvents(category);
      setEvents(data);
    } catch (err) {
      console.error('Failed to load events:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, [category]);

  const handleRegister = async (eventId: string) => {
    try {
      await ApiClient.registerForEvent(eventId);
      setRegisteredIds((prev) => new Set([...prev, eventId]));
      // Update count locally
      setEvents((prev) =>
        prev.map((e) => (e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e))
      );
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Campus Events & Hackathons
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Explore technical symposiums, guest keynotes, cultural festivals, and inter-college tournaments.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-semibold">
        {['All', 'Technical', 'Workshop', 'Cultural', 'Sports', 'Seminar'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition ${
              category === cat
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-60 bg-slate-100 dark:bg-slate-800/60 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.map((evt) => {
            const isRegistered = registeredIds.has(evt.id);

            return (
              <Card key={evt.id} className="flex flex-col justify-between p-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                      {evt.category}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {evt.registeredCount}/{evt.maxCapacity} seats
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                    {evt.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                    {evt.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{new Date(evt.startDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    variant={isRegistered ? 'outline' : 'primary'}
                    className="w-full"
                    disabled={isRegistered}
                    onClick={() => handleRegister(evt.id)}
                    leftIcon={isRegistered ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : undefined}
                  >
                    {isRegistered ? 'Registered' : 'Register Now'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
