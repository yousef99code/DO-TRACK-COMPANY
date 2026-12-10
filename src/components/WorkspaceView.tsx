import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  Database,
  Download,
  ExternalLink,
  Eye,
  Search,
  UploadCloud,
} from 'lucide-react';
import { computeTrackProgress } from '../data/catalog';
import type { Submission, TaskItem, Track, UserProfile } from '../types/dotrack';

interface WorkspaceViewProps {
  track: Track;
  tasks: TaskItem[];
  userProfile: UserProfile;
  submissions: Submission[];
  onBack: () => void;
  onToggleTaskComplete: (taskId: string) => Promise<void>;
  onViewPdfBrief: (task: TaskItem) => void;
  onDownloadPdfBrief: (task: TaskItem) => void;
  onOpenSubmitModal: (task: TaskItem, existing?: Submission) => void;
}

export function WorkspaceView({
  track,
  tasks,
  userProfile,
  submissions,
  onBack,
  onToggleTaskComplete,
  onViewPdfBrief,
  onDownloadPdfBrief,
  onOpenSubmitModal,
}: WorkspaceViewProps) {
  const [selectedWeek, setSelectedWeek] = useState<'all' | number>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyTaskId, setBusyTaskId] = useState<string | null>(null);

  const trackTasks = useMemo(
    () =>
      tasks
        .filter((t) => t.trackId === track.id)
        .sort((a, b) => (a.order || 99) - (b.order || 99)),
    [tasks, track.id],
  );

  const availableWeeks = useMemo(() => {
    const weeks = Array.from(new Set(trackTasks.map((t) => Number(t.week) || 1))).sort(
      (a, b) => a - b,
    );
    return weeks.length > 0 ? weeks : [1, 2, 3, 4];
  }, [trackTasks]);

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return trackTasks.filter((t) => {
      const weekOk = selectedWeek === 'all' || Number(t.week) === selectedWeek;
      const queryOk =
        !q ||
        (t.title || '').toLowerCase().includes(q) ||
        (t.companyScenario || '').toLowerCase().includes(q) ||
        (t.techStack || []).some((tech) => (tech || '').toLowerCase().includes(q));
      return weekOk && queryOk;
    });
  }, [trackTasks, selectedWeek, searchQuery]);

  const progress = computeTrackProgress(
    track.id,
    tasks,
    userProfile.completedTaskIds || [],
    submissions,
  );
  const completedSet = new Set(userProfile.completedTaskIds || []);

  const handleToggle = async (taskId: string) => {
    setBusyTaskId(taskId);
    try {
      await onToggleTaskComplete(taskId);
    } finally {
      setBusyTaskId(null);
    }
  };

  return (
    <section
      aria-label={`${track.title} workspace`}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
    >
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-[#0C111E] border border-white/10 hover:border-cyan-400/40 text-sm font-semibold text-slate-300 hover:text-white inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
        <p className="text-xs font-mono text-slate-400">
          Dashboard / <span className="text-cyan-400">{track.title}</span>
        </p>
      </div>

      {/* Track Workspace Header */}
      <div className="surface-card rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-cyan-400 mb-1">{track.subtitle}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {track.title}
          </h1>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">{track.description}</p>
        </div>

        <div className="min-w-[240px] border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-6">
          <div className="flex items-center justify-between text-xs mb-2 tabular-nums">
            <span className="text-slate-400">Track Completion</span>
            <span className="font-mono text-emerald-400 font-bold">
              {progress.percentComplete}%
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#05070D] rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${progress.percentComplete}%` }}
            />
          </div>
          <p className="text-xs font-mono text-slate-400 tabular-nums">
            {progress.completedChecklist} checked · {progress.submittedCount} submitted ·{' '}
            {progress.approvedCount} approved
          </p>
        </div>
      </div>

      {/* Week Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by week"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0C111E] border border-white/10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedWeek === 'all'}
            onClick={() => setSelectedWeek('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              selectedWeek === 'all'
                ? 'bg-cyan-400 text-[#05070D]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            All ({trackTasks.length})
          </button>
          {availableWeeks.map((week) => (
            <button
              key={week}
              type="button"
              role="tab"
              aria-selected={selectedWeek === week}
              onClick={() => setSelectedWeek(week)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                selectedWeek === week
                  ? 'bg-cyan-400 text-[#05070D]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Week {week}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="workspace-task-search" className="sr-only">
            Search tasks
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="workspace-task-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks or tech..."
            className="cyber-input w-full pl-10 pr-4 py-2 rounded-xl text-sm"
          />
        </div>
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className="surface-card rounded-2xl p-12 text-center">
          <p className="text-base font-semibold text-white mb-2">No tasks match your filter</p>
          <button
            type="button"
            onClick={() => {
              setSelectedWeek('all');
              setSearchQuery('');
            }}
            className="mt-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white border border-white/10"
          >
            Show All Tasks
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTasks.map((task) => {
            const sub = submissions.find((s) => s.taskId === task.id);
            const isChecked = completedSet.has(task.id);
            const isApproved = sub?.status === 'approved';

            return (
              <article
                key={task.id}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Quiet Metadata Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <p className="text-xs font-mono text-slate-400 tabular-nums">
                      <span className="text-cyan-400 font-bold">Task #{task.order}</span> · Week{' '}
                      {task.week} · {task.difficulty} · {task.estimatedHours}h
                    </p>
                    <button
                      type="button"
                      disabled={busyTaskId === task.id}
                      onClick={() => handleToggle(task.id)}
                      aria-pressed={isChecked}
                      className={`text-xs font-semibold inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors ${
                        isChecked
                          ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Circle className="w-3.5 h-3.5" />
                      )}
                      <span>{isChecked ? 'Completed' : 'Mark Done'}</span>
                    </button>
                  </div>

                  <h2 className="text-xl font-extrabold tracking-tight text-white mb-3">
                    {task.title}
                  </h2>

                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {task.companyScenario}
                  </p>

                  {/* Deliverables */}
                  <div className="border-t border-white/[0.07] pt-4 mb-4">
                    <p className="text-xs font-semibold text-slate-300 mb-2">Deliverables</p>
                    <ul className="space-y-1.5">
                      {(task.deliverables || []).map((item, idx) => (
                        <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Official Real Dataset Link */}
                  <a
                    href={task.dataSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 py-3 px-4 rounded-xl bg-[#05070D]/80 border border-white/10 hover:border-cyan-400/40 transition-colors mb-4"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Database className="w-4 h-4 text-cyan-400 shrink-0" />
                      <div className="truncate">
                        <p className="text-[11px] font-mono text-slate-400">
                          Real Dataset / Platform
                        </p>
                        <p className="text-xs font-mono text-white truncate">
                          {task.dataSourceName}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-cyan-400 shrink-0" />
                  </a>

                  <p className="text-xs font-mono text-slate-400 mb-4">
                    {(task.techStack || []).join(' · ')}
                  </p>

                  {/* Submission Status & Feedback */}
                  {sub && (
                    <div className="mb-4 p-3.5 rounded-xl bg-[#05070D]/80 border border-white/10 text-xs space-y-1">
                      <p className="font-mono">
                        Submission Status:{' '}
                        <span
                          className={
                            sub.status === 'approved'
                              ? 'text-emerald-400 font-bold'
                              : sub.status === 'revision'
                                ? 'text-amber-400 font-bold'
                                : 'text-cyan-300 font-bold'
                          }
                        >
                          {sub.status === 'approved'
                            ? 'Approved'
                            : sub.status === 'revision'
                              ? 'Revision Requested'
                              : 'Pending Review'}
                        </span>
                      </p>
                      {sub.adminFeedback && (
                        <p className="text-slate-300">Mentor Feedback: {sub.adminFeedback}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onViewPdfBrief(task)}
                      className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-400/40 text-slate-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      <span>View Brief</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadPdfBrief(task)}
                      className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-cyan-400/15 border border-white/10 hover:border-cyan-400/40 text-slate-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Download PDF</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isApproved}
                    onClick={() => onOpenSubmitModal(task, sub)}
                    className="btn-primary w-full py-2.5 px-4 rounded-xl text-xs inline-flex items-center justify-center gap-2"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>
                      {isApproved
                        ? 'Approved by Mentor'
                        : sub
                          ? 'Update Submission'
                          : 'Submit Project'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
