import React, { useState, useRef } from 'react';
import { useAuth } from '../../lib/authContext.js';
import { ApiClient } from '../../lib/api.js';
import { ComplaintCategory, ComplaintPriority, AIAnalysisResult } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge.js';
import {
  Camera,
  Upload,
  Mic,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Building,
  FileEdit,
  ArrowRight,
  RefreshCw,
  X
} from 'lucide-react';

export const ReportProblem: React.FC<{
  onSuccess: (complaintId: string) => void;
  onOpenVoice: () => void;
}> = ({ onSuccess, onOpenVoice }) => {
  const { user } = useAuth();

  // Mode: 'photo' | 'natural_text'
  const [activeMode, setActiveMode] = useState<'photo' | 'natural_text'>('photo');

  // Input states
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [naturalText, setNaturalText] = useState('');
  const [locationHint, setLocationHint] = useState('Academic Block B - 2nd Floor');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // AI Analyzed Ticket fields (editable by user)
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ComplaintCategory>('Civil');
  const [priority, setPriority] = useState<ComplaintPriority>('Medium');
  const [department, setDepartment] = useState('Civil Maintenance');
  const [location, setLocation] = useState('Academic Block B - 2nd Floor');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pre-load sample images for easy hackathon demo testing
  const samplePhotos = [
    {
      label: 'Lab Projector Broken',
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80',
      hint: 'Computer Lab 302',
      category: 'IT'
    },
    {
      label: 'Water Leak / Pipe Burst',
      url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
      hint: 'Hostel Block 3 Restroom',
      category: 'Civil'
    },
    {
      label: 'Exposed Sparking Wire',
      url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
      hint: 'Main Library Corridors',
      category: 'Electrical'
    }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const b64 = reader.result as string;
      setImageBase64(b64);
      analyzePhoto(b64);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: typeof samplePhotos[0]) => {
    setImageBase64(sample.url);
    setLocationHint(sample.hint);
    analyzePhoto(sample.url, sample.hint);
  };

  const analyzePhoto = async (photoUrlOrB64: string, customLocation?: string) => {
    setIsAnalyzing(true);
    try {
      const res = await ApiClient.analyzeImage(
        photoUrlOrB64,
        'image/jpeg',
        'Inspection by student',
        customLocation || locationHint
      );
      setAiResult(res);
      setTitle(res.suggestedTitle || res.problemType);
      setDescription(res.description);
      setCategory(res.category as ComplaintCategory);
      setPriority(res.priority as ComplaintPriority);
      setDepartment(res.department);
      setLocation(customLocation || locationHint);
    } catch (err) {
      console.error('Image analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateFromText = async () => {
    if (!naturalText.trim()) return;
    setIsAnalyzing(true);
    try {
      const res = await ApiClient.generateComplaint(naturalText, locationHint);
      setAiResult(res);
      setTitle(res.suggestedTitle || res.problemType);
      setDescription(res.description);
      setCategory(res.category as ComplaintCategory);
      setPriority(res.priority as ComplaintPriority);
      setDepartment(res.department);
      setLocation(locationHint);
    } catch (err) {
      console.error('AI ticket generation error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const created = await ApiClient.createComplaint({
        title,
        description,
        category,
        priority,
        location,
        imageUrl: imageBase64 || undefined,
        assignedDepartment: department,
        aiAnalysis: aiResult || undefined
      });

      setSubmittedId(created.id);
      setIsSubmitting(false);
    } catch (err) {
      console.error('Submit complaint error:', err);
      setIsSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-6 animate-in fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50 dark:ring-emerald-950/40">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <span className="text-xs font-mono font-bold text-slate-400 uppercase">
            Ticket ID: {submittedId}
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            Complaint Registered & Routed!
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mt-2">
            Your complaint has been automatically assigned to <strong>{department}</strong> with <strong>{priority} Priority</strong>. You will receive live status updates.
          </p>
        </div>

        <div className="flex justify-center gap-3 pt-4">
          <Button
            variant="primary"
            onClick={() => onSuccess(submittedId)}
          >
            Track in My Complaints
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSubmittedId(null);
              setAiResult(null);
              setImageBase64(null);
              setNaturalText('');
            }}
          >
            File Another Issue
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Report a Campus Problem
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Upload a defect photo, describe with voice, or type informal text. Gemini AI extracts priority, detects hazards, and auto-routes to the right maintenance department.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 max-w-md">
        <button
          type="button"
          onClick={() => setActiveMode('photo')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
            activeMode === 'photo'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>Photo Inspection AI</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveMode('natural_text')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
            activeMode === 'natural_text'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <FileEdit className="w-4 h-4" />
          <span>Speech / Text Draft</span>
        </button>
      </div>

      {/* Input Section */}
      {activeMode === 'photo' ? (
        <Card className="p-6 space-y-5 border-dashed border-2 border-indigo-200 dark:border-indigo-900/60">
          <div className="text-center">
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />

            {imageBase64 ? (
              <div className="relative inline-block">
                <img
                  src={imageBase64}
                  alt="Uploaded problem"
                  className="max-h-64 rounded-2xl object-cover ring-2 ring-indigo-500 shadow-md mx-auto"
                />
                <button
                  type="button"
                  onClick={() => setImageBase64(null)}
                  className="absolute -top-2 -right-2 p-1.5 bg-rose-600 text-white rounded-full shadow hover:bg-rose-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer py-8 px-4 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 rounded-2xl transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                  <Camera className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
                  Take or Upload Defect Photo
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Supports JPG, PNG, WEBP up to 10MB.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                >
                  Browse Files
                </Button>
              </div>
            )}
          </div>

          {/* Quick Demo Sample Photos */}
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2 text-center">
              Or Try One-Click Hackathon Sample Photos:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {samplePhotos.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSample(item)}
                  className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-left transition group"
                >
                  <img
                    src={item.url}
                    alt={item.label}
                    className="w-12 h-12 rounded-lg object-cover group-hover:scale-105 transition"
                  />
                  <div>
                    <p className="font-semibold text-xs text-slate-800 dark:text-slate-200 group-hover:text-indigo-600">
                      {item.label}
                    </p>
                    <p className="text-[10px] text-slate-400">{item.hint}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>
      ) : (
        <Card className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Describe in Plain English or Speak Aloud:
            </label>
            <textarea
              rows={4}
              value={naturalText}
              onChange={(e) => setNaturalText(e.target.value)}
              placeholder="E.g., The main air conditioner in seminar hall 3 is making loud screeching noises and leaking water near the podium..."
              className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onOpenVoice}
              leftIcon={<Mic className="w-4 h-4 text-pink-400" />}
            >
              Dictate with Voice Copilot
            </Button>

            <Button
              type="button"
              variant="primary"
              size="sm"
              isLoading={isAnalyzing}
              disabled={!naturalText.trim()}
              onClick={handleGenerateFromText}
              rightIcon={<Sparkles className="w-4 h-4" />}
            >
              Generate AI Structured Ticket
            </Button>
          </div>
        </Card>
      )}

      {/* AI Processing Status */}
      {isAnalyzing && (
        <Card className="p-6 text-center space-y-2 border-indigo-500/40 animate-pulse">
          <RefreshCw className="w-6 h-6 text-indigo-600 mx-auto animate-spin" />
          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
            Gemini Multimodal Vision is inspecting defect...
          </h4>
          <p className="text-xs text-slate-500">
            Categorizing hazard severity, checking department SLA, and auto-filling routing tags.
          </p>
        </Card>
      )}

      {/* Editable Ticket Review Form (Visible once AI analyzed or populated) */}
      {(aiResult || title) && !isAnalyzing && (
        <form onSubmit={handleSubmitTicket} className="space-y-6">
          <Card className="p-6 border-indigo-500/30 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  AI Generated Ticket Review & Confirmation
                </h3>
              </div>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                Confidence: {Math.round((aiResult?.confidence || 0.9) * 100)}%
              </span>
            </div>

            {/* Detected Hazards Warning */}
            {aiResult?.detectedHazards && aiResult.detectedHazards.length > 0 && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-300 mb-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Safety Warning Detected by AI Vision</span>
                </div>
                <ul className="list-disc list-inside text-rose-600 dark:text-rose-400 space-y-0.5">
                  {aiResult.detectedHazards.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1">
                  Complaint Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1">
                  Assigned Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                >
                  <option value="Electrical">Electrical</option>
                  <option value="Civil">Civil</option>
                  <option value="Cleaning">Cleaning / Sanitation</option>
                  <option value="IT">IT Support</option>
                  <option value="Security">Security</option>
                  <option value="Academic">Academic</option>
                  <option value="Administration">Administration</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1">
                  Priority Level
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as ComplaintPriority)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1">
                  Target Department
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1">
                  Campus Location / Room
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1">
                  Detailed Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                  required
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
              <Button
                type="submit"
                variant="gradient"
                size="lg"
                isLoading={isSubmitting}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Submit Official Complaint
              </Button>
            </div>
          </Card>
        </form>
      )}
    </div>
  );
};
