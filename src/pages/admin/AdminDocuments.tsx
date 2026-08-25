import React, { useState, useEffect } from 'react';
import { ApiClient } from '../../lib/api.js';
import { CollegeDocument } from '../../types/index.js';
import { Card } from '../../components/common/Card.js';
import { Button } from '../../components/common/Button.js';
import { Modal } from '../../components/common/Modal.js';
import {
  FileText,
  Upload,
  Sparkles,
  Trash2,
  CheckCircle2,
  Layers,
  Search,
  Plus,
  ShieldCheck
} from 'lucide-react';

export const AdminDocuments: React.FC = () => {
  const [documents, setDocuments] = useState<CollegeDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // New Document form state
  const [title, setTitle] = useState('');
  const [type, setType] = useState('rulebook');
  const [description, setDescription] = useState('');
  const [rawText, setRawText] = useState('');
  const [pageCount, setPageCount] = useState(4);
  const [isUploading, setIsUploading] = useState(false);

  const loadDocs = async () => {
    setLoading(true);
    try {
      const data = await ApiClient.getDocuments();
      setDocuments(data);
    } catch (err) {
      console.error('Error fetching admin docs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocs();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      // Chunk the raw text by paragraphs or double newlines
      const chunks = rawText
        .split('\n\n')
        .map((t) => t.trim())
        .filter((t) => t.length > 20);

      await ApiClient.uploadDocument({
        title,
        type,
        description,
        chunks: chunks.length > 0 ? chunks : [rawText],
        pageCount: Number(pageCount)
      });

      setShowUploadModal(false);
      setTitle('');
      setDescription('');
      setRawText('');
      loadDocs();
    } catch (err) {
      console.error('Upload document error:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this document from the AI index?')) return;
    try {
      await ApiClient.deleteDocument(id);
      loadDocs();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Document Ingestion & RAG Indexing
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage university circulars, exam bylaws, and hostel rulebooks indexed for semantic Q&A.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowUploadModal(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Ingest New Document
        </Button>
      </div>

      {/* Documents Table */}
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Document Title</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">RAG Chunks</th>
                <th className="px-4 py-3">Pages</th>
                <th className="px-4 py-3">Indexed On</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {documents.map((doc) => (
                <tr
                  key={doc.id}
                  className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition"
                >
                  <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white max-w-xs truncate">
                    {doc.title}
                  </td>
                  <td className="px-4 py-3.5 capitalize text-slate-600 dark:text-slate-300">
                    {doc.type.replace('_', ' ')}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-indigo-600 dark:text-indigo-400 font-bold">
                    {doc.chunkCount} chunks
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">{doc.pageCount}</td>
                  <td className="px-4 py-3.5 text-slate-500">
                    {new Date(doc.uploadedAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      Ready
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition"
                      title="Delete document and chunks"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Upload/Ingest Document Modal */}
      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Ingest New Official University Document"
        maxWidth="xl"
      >
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Document Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="E.g., Academic Regulations 2026-2027 Handbook"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Document Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              >
                <option value="rulebook">Rulebook / Handbook</option>
                <option value="notice">Notice</option>
                <option value="circular">Circular</option>
                <option value="event_brochure">Event Brochure</option>
                <option value="syllabus">Syllabus</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Page Count
              </label>
              <input
                type="number"
                min={1}
                value={pageCount}
                onChange={(e) => setPageCount(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Brief Overview
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., Guidelines on attendance, medical leaves, and grade penalties."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Document Text Content (Auto Chunked by Paragraphs)
            </label>
            <textarea
              rows={6}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste the official rules text here (e.g. Chapter 4: Minimum 75% attendance required for semester exams...)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono"
              required
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowUploadModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isUploading}
              leftIcon={<Sparkles className="w-4 h-4" />}
            >
              Chunk & Index in Vector DB
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
