import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Submission, TaskItem } from '../types/dotrack';
import { isValidGithubUrl, isValidHttpUrl } from '../utils/validation';

interface SubmitTaskModalProps {
  task: TaskItem | null;
  existingSubmission?: Submission;
  onClose: () => void;
  onSubmit: (data: { githubUrl: string; demoUrl: string; notes: string }) => Promise<void>;
}

export function SubmitTaskModal({
  task,
  existingSubmission,
  onClose,
  onSubmit,
}: SubmitTaskModalProps) {
  const [githubUrl, setGithubUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (task) {
      setGithubUrl(existingSubmission?.githubUrl || '');
      setDemoUrl(existingSubmission?.demoUrl || '');
      setNotes(existingSubmission?.notes || '');
      setErrorMsg('');
    }
  }, [task, existingSubmission]);

  if (!task) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isValidGithubUrl(githubUrl)) {
      setErrorMsg(
        'Enter a valid repository URL (e.g. https://github.com/username/project-name).',
      );
      return;
    }
    if (demoUrl.trim() && !isValidHttpUrl(demoUrl)) {
      setErrorMsg('Live demo URL must start with https:// or http://.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        githubUrl: githubUrl.trim(),
        demoUrl: demoUrl.trim(),
        notes: notes.trim(),
      });
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-task-heading"
      className="fixed inset-0 z-50 bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="surface-card rounded-2xl max-w-lg w-full p-6 sm:p-8 border-white/15 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close submission modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="submit-task-heading" className="text-xl font-extrabold tracking-tight text-white mb-1">
          Submit Project
        </h2>
        <p className="text-xs font-mono text-cyan-400 mb-6">
          Task #{task.order} · {task.title}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="sub-github" className="block text-xs font-bold text-slate-300 mb-1.5">
              GitHub Repository URL (Required)
            </label>
            <input
              id="sub-github"
              type="url"
              required
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username/project-repo"
              className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
            />
          </div>

          <div>
            <label htmlFor="sub-demo" className="block text-xs font-bold text-slate-300 mb-1.5">
              Live Demo URL (Optional)
            </label>
            <input
              id="sub-demo"
              type="url"
              value={demoUrl}
              onChange={(e) => setDemoUrl(e.target.value)}
              placeholder="https://your-demo.vercel.app"
              className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
            />
          </div>

          <div>
            <label htmlFor="sub-notes" className="block text-xs font-bold text-slate-300 mb-1.5">
              Implementation Notes
            </label>
            <textarea
              id="sub-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Summarize your architecture, key results, or challenges..."
              className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-3 rounded-xl text-sm"
          >
            {submitting
              ? 'Saving Submission...'
              : existingSubmission
                ? 'Update Submission'
                : 'Submit for Review'}
          </button>
        </form>
      </div>
    </div>
  );
}
