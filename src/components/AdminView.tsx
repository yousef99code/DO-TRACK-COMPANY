import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  FolderGit2,
  Layers,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { getTaskBrief } from '../data/catalog';
import type {
  AccountStatus,
  CatalogSeedMeta,
  DifficultyLevel,
  PlatformSettings,
  Submission,
  SubmissionStatus,
  TaskItem,
  Track,
  TrackColor,
  UserProfile,
} from '../types/dotrack';

interface AdminViewProps {
  users: UserProfile[];
  tracks: Track[];
  tasks: TaskItem[];
  submissions: Submission[];
  settings: PlatformSettings;
  seedMeta: CatalogSeedMeta | null;
  hasFirestoreCatalog: boolean;
  onExitAdmin: () => void;
  onSeedCatalog: () => Promise<void>;
  onSaveUser: (
    uid: string,
    patch: {
      fullName: string;
      phone: string;
      status: AccountStatus;
      approvedTracks: string[];
      requestedTrackId: string;
    },
  ) => Promise<void>;
  onDeleteUser: (uid: string) => Promise<void>;
  onSaveTrack: (track: Track, isUpdate: boolean) => Promise<void>;
  onDeleteTrack: (trackId: string) => Promise<void>;
  onSaveTask: (task: TaskItem, isUpdate: boolean) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onReviewSubmission: (
    submissionId: string,
    status: SubmissionStatus,
    feedback: string,
  ) => Promise<void>;
  onSaveSettings: (input: {
    autoApproveNewUsers: boolean;
    platformAnnouncement: string;
  }) => Promise<void>;
  onPreviewTaskPdf: (task: TaskItem) => void;
}

type AdminTab = 'users' | 'tracks' | 'submissions' | 'settings';

export function AdminView({
  users,
  tracks,
  tasks,
  submissions,
  settings,
  seedMeta,
  hasFirestoreCatalog,
  onExitAdmin,
  onSeedCatalog,
  onSaveUser,
  onDeleteUser,
  onSaveTrack,
  onDeleteTrack,
  onSaveTask,
  onDeleteTask,
  onReviewSubmission,
  onSaveSettings,
  onPreviewTaskPdf,
}: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('tracks');
  const [seeding, setSeeding] = useState(false);

  // Users filters & modal
  const [userSearch, setUserSearch] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState<'all' | AccountStatus>('all');
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [userForm, setUserForm] = useState({
    fullName: '',
    phone: '',
    status: 'approved' as AccountStatus,
    requestedTrackId: '',
    approvedTracks: [] as string[],
  });

  // Tracks & Tasks CMS state
  const [expandedTrackId, setExpandedTrackId] = useState<string | null>(tracks[0]?.id || null);
  const [editingTrack, setEditingTrack] = useState<{ track: Track | null; isNew: boolean } | null>(
    null,
  );
  const [trackForm, setTrackForm] = useState({
    id: '',
    order: 1,
    title: '',
    subtitle: '',
    description: '',
    color: 'cyan' as TrackColor,
    icon: 'code-2',
    active: true,
    techStackText: '',
  });

  const [editingTask, setEditingTask] = useState<{
    trackId: string;
    task: TaskItem | null;
    isNew: boolean;
  } | null>(null);
  const [taskForm, setTaskForm] = useState({
    id: '',
    order: 1,
    week: 1,
    title: '',
    companyScenario: '',
    dataSourceName: '',
    dataSourceUrl: '',
    difficulty: 'Intermediate' as DifficultyLevel,
    estimatedHours: 12,
    techStackText: '',
    deliverablesText: '',
    objectivesText: '',
    stepsText: '',
    customPdfUrl: '',
  });

  // Submissions feedback state
  const [feedbackDrafts, setFeedbackDrafts] = useState<Record<string, string>>({});

  // Settings form state (kept synced when Firestore settings load)
  const [autoApprove, setAutoApprove] = useState(settings.autoApproveNewUsers);
  const [announcement, setAnnouncement] = useState(settings.platformAnnouncement);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setAutoApprove(settings.autoApproveNewUsers);
    setAnnouncement(settings.platformAnnouncement);
  }, [settings.autoApproveNewUsers, settings.platformAnnouncement]);

  // Confirm delete dialog
  const [confirmDelete, setConfirmDelete] = useState<{
    label: string;
    action: () => Promise<void>;
  } | null>(null);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      const statusOk = userStatusFilter === 'all' || u.status === userStatusFilter;
      const queryOk =
        !q ||
        (u.fullName || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q);
      return statusOk && queryOk;
    });
  }, [users, userSearch, userStatusFilter]);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await onSeedCatalog();
    } finally {
      setSeeding(false);
    }
  };

  // --- USER HANDLERS ---
  const openUserModal = (user: UserProfile) => {
    setEditingUser(user);
    setUserForm({
      fullName: user.fullName,
      phone: user.phone,
      status: user.status,
      requestedTrackId: user.requestedTrackId,
      approvedTracks: [...(user.approvedTracks || [])],
    });
  };

  const toggleUserTrack = (trackId: string) => {
    setUserForm((prev) => {
      const exists = prev.approvedTracks.includes(trackId);
      return {
        ...prev,
        approvedTracks: exists
          ? prev.approvedTracks.filter((id) => id !== trackId)
          : [...prev.approvedTracks, trackId],
      };
    });
  };

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    await onSaveUser(editingUser.uid, userForm);
    setEditingUser(null);
  };

  const handleQuickApprove = async (user: UserProfile) => {
    const nextTracks = Array.from(
      new Set([...(user.approvedTracks || []), user.requestedTrackId].filter(Boolean)),
    );
    await onSaveUser(user.uid, {
      fullName: user.fullName,
      phone: user.phone,
      status: 'approved',
      requestedTrackId: user.requestedTrackId,
      approvedTracks: nextTracks,
    });
  };

  // --- TRACK HANDLERS ---
  const openTrackModal = (track: Track | null) => {
    setEditingTrack({ track, isNew: !track });
    setTrackForm({
      id: track?.id || '',
      order: track?.order || tracks.length + 1,
      title: track?.title || '',
      subtitle: track?.subtitle || '',
      description: track?.description || '',
      color: track?.color || 'cyan',
      icon: track?.icon || 'code-2',
      active: track ? track.active !== false : true,
      techStackText: (track?.techStack || []).join(', '),
    });
  };

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTrack) return;
    await onSaveTrack(
      {
        id: trackForm.id,
        order: Number(trackForm.order) || tracks.length + 1,
        title: trackForm.title,
        subtitle: trackForm.subtitle,
        description: trackForm.description,
        color: trackForm.color,
        icon: trackForm.icon,
        active: trackForm.active,
        techStack: trackForm.techStackText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      },
      !editingTrack.isNew,
    );
    setEditingTrack(null);
  };

  // --- TASK HANDLERS ---
  const openTaskModal = (trackId: string, task: TaskItem | null) => {
    const track = tracks.find((t) => t.id === trackId);
    const brief = task ? getTaskBrief(task, track) : null;
    const trackTasks = tasks.filter((t) => t.trackId === trackId);
    setEditingTask({ trackId, task, isNew: !task });
    setTaskForm({
      id: task?.id || '',
      order: task?.order || trackTasks.length + 1,
      week: task?.week || 1,
      title: task?.title || '',
      companyScenario: task?.companyScenario || '',
      dataSourceName: task?.dataSourceName || '',
      dataSourceUrl: task?.dataSourceUrl || 'https://',
      difficulty: task?.difficulty || 'Intermediate',
      estimatedHours: task?.estimatedHours || 12,
      techStackText: (task?.techStack || []).join(', '),
      deliverablesText: (task?.deliverables || []).join('\n'),
      objectivesText: (brief?.objectives || []).join('\n'),
      stepsText: (brief?.steps || []).join('\n'),
      customPdfUrl: task?.customPdfUrl || '',
    });
  };

  const buildDraftTask = (): TaskItem => ({
    id: taskForm.id || 'preview-draft',
    trackId: editingTask?.trackId || 'data-analysis',
    order: Number(taskForm.order) || 1,
    week: Number(taskForm.week) || 1,
    title: taskForm.title.trim() || 'Untitled Project',
    companyScenario: taskForm.companyScenario.trim(),
    dataSourceName: taskForm.dataSourceName.trim(),
    dataSourceUrl: taskForm.dataSourceUrl.trim(),
    difficulty: taskForm.difficulty,
    estimatedHours: Number(taskForm.estimatedHours) || 12,
    techStack: taskForm.techStackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    deliverables: taskForm.deliverablesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    objectives: taskForm.objectivesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    steps: taskForm.stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    customPdfUrl: taskForm.customPdfUrl.trim(),
  });

  const handleTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;
    await onSaveTask(buildDraftTask(), !editingTask.isNew);
    setEditingTask(null);
  };

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await onSaveSettings({
        autoApproveNewUsers: autoApprove,
        platformAnnouncement: announcement,
      });
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <section
      aria-label="Admin command center"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"
    >
      {/* Admin Header */}
      <div className="surface-card rounded-2xl p-6 border-cyan-400/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              DoTrack Admin Command Center
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Live Cloud Firestore control for Users, 7 Tracks, 56+ Tasks Database, and Submissions
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={seeding}
            onClick={handleSeed}
            className="btn-primary px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Database className="w-4 h-4" />
            <span>
              {seeding
                ? 'Publishing to Firestore...'
                : hasFirestoreCatalog
                  ? 'Re-Sync 7 Tracks & 56 Tasks'
                  : 'Publish 7 Tracks & 56 Tasks to DB'}
            </span>
          </button>
          <button
            type="button"
            onClick={onExitAdmin}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 whitespace-nowrap"
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      {/* Database Status Banner when not yet published */}
      {!hasFirestoreCatalog && (
        <div className="surface-card rounded-2xl p-5 border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-amber-300">
              Tasks Database Ready to Publish to Firestore
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Click &ldquo;Publish 7 Tracks &amp; 56 Tasks to DB&rdquo; once to write the entire
              56-project curriculum with objectives, steps, and rubrics into your live Firestore
              database so you can edit, add, or delete any task directly.
            </p>
          </div>
          <button
            type="button"
            disabled={seeding}
            onClick={handleSeed}
            className="btn-primary px-5 py-2.5 rounded-xl text-xs shrink-0"
          >
            {seeding ? 'Publishing...' : 'Publish Now'}
          </button>
        </div>
      )}

      {/* KPIs Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="surface-card rounded-2xl p-4">
          <p className="text-xs text-slate-400">Total Users</p>
          <p className="text-2xl font-extrabold tracking-tight text-white mt-1 tabular-nums">
            {users.length}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="text-xs text-amber-300">Pending</p>
          <p className="text-2xl font-extrabold tracking-tight text-amber-400 mt-1 tabular-nums">
            {users.filter((u) => u.status === 'pending').length}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="text-xs text-emerald-300">Approved</p>
          <p className="text-2xl font-extrabold tracking-tight text-emerald-400 mt-1 tabular-nums">
            {users.filter((u) => u.status === 'approved').length}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="text-xs text-cyan-300">Tracks</p>
          <p className="text-2xl font-extrabold tracking-tight text-cyan-400 mt-1 tabular-nums">
            {tracks.length}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="text-xs text-indigo-300">Tasks in DB</p>
          <p className="text-2xl font-extrabold tracking-tight text-indigo-400 mt-1 tabular-nums">
            {tasks.length}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <p className="text-xs text-slate-400">Submissions</p>
          <p className="text-2xl font-extrabold tracking-tight text-white mt-1 tabular-nums">
            {submissions.length}
          </p>
        </div>
      </div>

      {/* Admin Tab Switcher */}
      <div
        role="tablist"
        aria-label="Admin sections"
        className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4"
      >
        {(
          [
            { id: 'tracks', label: 'Tracks & Tasks Database', icon: Layers },
            { id: 'users', label: `Users (${users.length})`, icon: Users },
            { id: 'submissions', label: `Submissions (${submissions.length})`, icon: FolderGit2 },
            { id: 'settings', label: 'Platform Settings', icon: Settings },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === id
                ? 'bg-cyan-400 text-[#05070D]'
                : 'bg-[#0C111E] text-slate-300 border border-white/10 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: TRACKS & TASKS DATABASE CMS */}
      {activeTab === 'tracks' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">Tracks &amp; Monthly Tasks CMS</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {seedMeta?.seeded
                  ? `Database live in Firestore (${tracks.length} tracks · ${tasks.length} tasks).`
                  : 'Showing bundled catalog preview until published to Firestore.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openTrackModal(null)}
              className="btn-primary px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Track</span>
            </button>
          </div>

          <div className="space-y-3">
            {tracks.map((track) => {
              const trackTasks = tasks
                .filter((t) => t.trackId === track.id)
                .sort((a, b) => (a.order || 99) - (b.order || 99));
              const isExpanded = expandedTrackId === track.id;

              return (
                <div key={track.id} className="surface-card rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-white">{track.title}</h3>
                        <span className="text-xs font-mono text-slate-400 tabular-nums">
                          {trackTasks.length} tasks ·{' '}
                          <span className={track.active !== false ? 'text-emerald-400' : 'text-rose-400'}>
                            {track.active !== false ? 'Active' : 'Hidden'}
                          </span>
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{track.subtitle}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openTrackModal(track)}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-cyan-400/20 text-xs font-semibold text-cyan-300"
                      >
                        Edit Track
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            label: `Delete track "${track.title}"?`,
                            action: async () => {
                              await onDeleteTrack(track.id);
                            },
                          })
                        }
                        aria-label={`Delete track ${track.title}`}
                        className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedTrackId(isExpanded ? null : track.id)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-xs font-semibold text-indigo-200 inline-flex items-center gap-1"
                      >
                        <span>{isExpanded ? 'Hide Tasks' : 'Manage Tasks'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-300">
                          Projects in {track.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => openTaskModal(track.id, null)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Task</span>
                        </button>
                      </div>

                      {trackTasks.length === 0 ? (
                        <p className="text-xs text-slate-500 py-4 text-center">
                          No tasks in this track yet. Click &ldquo;Add Task&rdquo; to create one.
                        </p>
                      ) : (
                        <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                          {trackTasks.map((tk) => (
                            <div
                              key={tk.id}
                              className="py-3 flex flex-wrap items-center justify-between gap-3"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-white tabular-nums">
                                  #{tk.order} · Week {tk.week} — {tk.title}
                                </p>
                                <p className="text-xs font-mono text-slate-400 truncate mt-0.5">
                                  {tk.dataSourceName} · {tk.difficulty} · {tk.estimatedHours}h
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => onPreviewTaskPdf(tk)}
                                  className="px-2.5 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 text-xs font-semibold text-indigo-200"
                                >
                                  PDF
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openTaskModal(track.id, tk)}
                                  className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-cyan-400/20 text-xs font-semibold text-slate-200 hover:text-cyan-300"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDelete({
                                      label: `Delete task "${tk.title}"?`,
                                      action: async () => {
                                        await onDeleteTask(tk.id);
                                      },
                                    })
                                  }
                                  className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-xs font-semibold text-slate-400 hover:text-rose-300"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: USERS MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="surface-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="admin-user-search" className="sr-only">
                Search users
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-user-search"
                type="search"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search by name, email, or phone..."
                className="cyber-input w-full pl-10 pr-4 py-2 rounded-xl text-sm"
              />
            </div>
            <select
              aria-label="Filter users by status"
              value={userStatusFilter}
              onChange={(e) => setUserStatusFilter(e.target.value as 'all' | AccountStatus)}
              className="cyber-input px-4 py-2 rounded-xl text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending Approval</option>
              <option value="approved">Approved</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono text-slate-400">
                  <th className="pb-3 pr-4">User</th>
                  <th className="pb-3 pr-4">Contact</th>
                  <th className="pb-3 pr-4">Primary Track</th>
                  <th className="pb-3 pr-4">Unlocked Tracks</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400">
                      No users match the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const reqTitle =
                      tracks.find((t) => t.id === u.requestedTrackId)?.title || u.requestedTrackId;
                    const unlockedTitles = (u.approvedTracks || []).map(
                      (id) => tracks.find((t) => t.id === id)?.title || id,
                    );
                    return (
                      <tr key={u.uid} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 pr-4">
                          <p className="font-semibold text-white">{u.fullName}</p>
                          <p className="text-xs font-mono text-slate-500">{u.role}</p>
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs text-slate-300">
                          <p>{u.email}</p>
                          <p className="text-slate-500">{u.phone}</p>
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-cyan-300 font-semibold">
                          {reqTitle}
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-slate-300 max-w-xs">
                          {unlockedTitles.length > 0 ? (
                            unlockedTitles.join(', ')
                          ) : (
                            <span className="text-slate-500">None</span>
                          )}
                        </td>
                        <td className="py-3.5 pr-4 text-xs font-mono font-semibold">
                          <span
                            className={
                              u.status === 'approved'
                                ? 'text-emerald-400'
                                : u.status === 'suspended'
                                  ? 'text-rose-400'
                                  : 'text-amber-400'
                            }
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {u.status !== 'approved' && (
                              <button
                                type="button"
                                onClick={() => handleQuickApprove(u)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-[#05070D] text-xs font-bold transition-colors"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => openUserModal(u)}
                              aria-label={`Edit user ${u.fullName}`}
                              className="p-2 rounded-lg bg-white/5 hover:bg-cyan-400/20 text-slate-300 hover:text-cyan-300"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            {u.role !== 'admin' && (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDelete({
                                    label: `Permanently delete user "${u.fullName}"?`,
                                    action: async () => {
                                      await onDeleteUser(u.uid);
                                    },
                                  })
                                }
                                aria-label={`Delete user ${u.fullName}`}
                                className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SUBMISSIONS REVIEW */}
      {activeTab === 'submissions' && (
        <div className="surface-card rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white">Student Project Submissions</h2>
          {submissions.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-400">
              No student submissions have been received yet.
            </p>
          ) : (
            <div className="divide-y divide-white/[0.07]">
              {submissions.map((sub) => {
                const fbValue =
                  feedbackDrafts[sub.id] !== undefined
                    ? feedbackDrafts[sub.id]
                    : sub.adminFeedback || '';
                return (
                  <div key={sub.id} className="py-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-white">
                          {sub.userName}{' '}
                          <span className="text-xs font-mono text-slate-400 font-normal">
                            ({sub.userEmail})
                          </span>
                        </p>
                        <p className="text-xs text-cyan-400 font-semibold mt-0.5 tabular-nums">
                          {sub.trackTitle} · Task #{sub.taskOrder}: {sub.taskTitle}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-mono font-bold ${
                          sub.status === 'approved'
                            ? 'text-emerald-400'
                            : sub.status === 'revision'
                              ? 'text-amber-400'
                              : 'text-cyan-300'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs font-mono">
                      <a
                        href={sub.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>GitHub Repository</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      {sub.demoUrl && (
                        <a
                          href={sub.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    {sub.notes && (
                      <p className="text-xs text-slate-300 bg-[#05070D]/80 border border-white/[0.06] p-3 rounded-xl">
                        {sub.notes}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <input
                        type="text"
                        aria-label={`Feedback for ${sub.userName} on ${sub.taskTitle}`}
                        value={fbValue}
                        onChange={(e) =>
                          setFeedbackDrafts((prev) => ({ ...prev, [sub.id]: e.target.value }))
                        }
                        placeholder="Write mentor feedback..."
                        className="cyber-input flex-1 px-3.5 py-2 rounded-xl text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => onReviewSubmission(sub.id, 'approved', fbValue)}
                        className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-[#05070D] text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => onReviewSubmission(sub.id, 'revision', fbValue)}
                        className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-[#05070D] text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        Request Revision
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PLATFORM SETTINGS */}
      {activeTab === 'settings' && (
        <div className="surface-card rounded-2xl p-6 max-w-xl">
          <h2 className="text-lg font-bold text-white mb-1">Enrollment &amp; Platform Settings</h2>
          <p className="text-xs text-slate-400 mb-6">
            Control whether new users receive immediate access to their selected track or require
            manual Admin approval first.
          </p>

          <form onSubmit={handleSettingsSubmit} className="space-y-5">
            <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl bg-[#05070D]/80 border border-white/10">
              <input
                type="checkbox"
                checked={autoApprove}
                onChange={(e) => setAutoApprove(e.target.checked)}
                className="mt-1 w-4 h-4 accent-cyan-400"
              />
              <span>
                <span className="block text-sm font-bold text-white">
                  Auto-Approve New Users (Unlock Selected Track Immediately)
                </span>
                <span className="block text-xs text-slate-400 mt-1">
                  When enabled, anyone who signs up immediately unlocks their chosen engineering
                  track. Uncheck to require manual Admin approval before unlocking any track.
                </span>
              </span>
            </label>

            <div>
              <label
                htmlFor="cfg-announcement"
                className="block text-xs font-bold text-slate-300 mb-1.5"
              >
                Public Platform Announcement (Optional)
              </label>
              <input
                id="cfg-announcement"
                type="text"
                maxLength={300}
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                placeholder="e.g. Cohort 4 submissions close every Sunday at 11:59 PM"
                className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="btn-primary px-6 py-3 rounded-xl text-sm"
            >
              {savingSettings ? 'Saving Settings...' : 'Save Settings to Firestore'}
            </button>
          </form>
        </div>
      )}

      {/* MODAL: EDIT USER */}
      {editingUser && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-edit-user-title"
          className="fixed inset-0 z-50 bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="surface-card rounded-2xl max-w-xl w-full p-6 sm:p-8 my-auto relative">
            <button
              type="button"
              onClick={() => setEditingUser(null)}
              aria-label="Close edit user dialog"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2
              id="admin-edit-user-title"
              className="text-xl font-extrabold tracking-tight text-white mb-6"
            >
              Edit User &amp; Track Access
            </h2>
            <form onSubmit={handleUserSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="au-name" className="block text-xs font-bold text-slate-300 mb-1">
                    Full Name
                  </label>
                  <input
                    id="au-name"
                    type="text"
                    required
                    value={userForm.fullName}
                    onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })}
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="au-phone" className="block text-xs font-bold text-slate-300 mb-1">
                    Phone
                  </label>
                  <input
                    id="au-phone"
                    type="text"
                    required
                    value={userForm.phone}
                    onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="au-status" className="block text-xs font-bold text-slate-300 mb-1">
                    Account Status
                  </label>
                  <select
                    id="au-status"
                    value={userForm.status}
                    onChange={(e) =>
                      setUserForm({ ...userForm, status: e.target.value as AccountStatus })
                    }
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                  >
                    <option value="pending">Pending Approval</option>
                    <option value="approved">Approved</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="au-req" className="block text-xs font-bold text-slate-300 mb-1">
                    Primary Track
                  </label>
                  <select
                    id="au-req"
                    value={userForm.requestedTrackId}
                    onChange={(e) =>
                      setUserForm({ ...userForm, requestedTrackId: e.target.value })
                    }
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                  >
                    {tracks.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-cyan-400 mb-2">Unlocked Tracks</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto p-3 rounded-xl bg-[#05070D]/80 border border-white/10">
                  {tracks.map((t) => (
                    <label
                      key={t.id}
                      className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer p-1.5 rounded-lg hover:bg-white/5"
                    >
                      <input
                        type="checkbox"
                        checked={userForm.approvedTracks.includes(t.id)}
                        onChange={() => toggleUserTrack(t.id)}
                        className="w-4 h-4 accent-cyan-400"
                      />
                      <span>{t.title}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-3 rounded-xl text-sm">
                Save User Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT / CREATE TRACK */}
      {editingTrack && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-edit-track-title"
          className="fixed inset-0 z-50 bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="surface-card rounded-2xl max-w-lg w-full p-6 sm:p-8 my-auto relative">
            <button
              type="button"
              onClick={() => setEditingTrack(null)}
              aria-label="Close track editor"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2
              id="admin-edit-track-title"
              className="text-xl font-extrabold tracking-tight text-white mb-6"
            >
              {editingTrack.isNew ? 'Add New Track' : 'Edit Track'}
            </h2>
            <form onSubmit={handleTrackSubmit} className="space-y-4">
              <div>
                <label htmlFor="at-title" className="block text-xs font-bold text-slate-300 mb-1">
                  Track Title
                </label>
                <input
                  id="at-title"
                  type="text"
                  required
                  value={trackForm.title}
                  onChange={(e) => setTrackForm({ ...trackForm, title: e.target.value })}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>
              <div>
                <label htmlFor="at-sub" className="block text-xs font-bold text-slate-300 mb-1">
                  Category Subtitle
                </label>
                <input
                  id="at-sub"
                  type="text"
                  required
                  value={trackForm.subtitle}
                  onChange={(e) => setTrackForm({ ...trackForm, subtitle: e.target.value })}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                />
              </div>
              <div>
                <label htmlFor="at-desc" className="block text-xs font-bold text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  id="at-desc"
                  rows={3}
                  required
                  value={trackForm.description}
                  onChange={(e) => setTrackForm({ ...trackForm, description: e.target.value })}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="at-color" className="block text-xs font-bold text-slate-300 mb-1">
                    Accent Color
                  </label>
                  <select
                    id="at-color"
                    value={trackForm.color}
                    onChange={(e) =>
                      setTrackForm({ ...trackForm, color: e.target.value as TrackColor })
                    }
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                  >
                    <option value="cyan">Electric Cyan</option>
                    <option value="indigo">Indigo</option>
                    <option value="emerald">Emerald</option>
                    <option value="rose">Crimson Red</option>
                    <option value="amber">Amber Gold</option>
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-200">
                    <input
                      type="checkbox"
                      checked={trackForm.active}
                      onChange={(e) => setTrackForm({ ...trackForm, active: e.target.checked })}
                      className="w-4 h-4 accent-cyan-400"
                    />
                    <span>Active Track</span>
                  </label>
                </div>
              </div>
              <div>
                <label htmlFor="at-stack" className="block text-xs font-bold text-slate-300 mb-1">
                  Tech Stack (comma separated)
                </label>
                <input
                  id="at-stack"
                  type="text"
                  value={trackForm.techStackText}
                  onChange={(e) => setTrackForm({ ...trackForm, techStackText: e.target.value })}
                  placeholder="Python, SQL, Power BI"
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                />
              </div>
              <button type="submit" className="btn-primary w-full py-3 rounded-xl text-sm">
                Save Track to Firestore
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT / CREATE TASK */}
      {editingTask && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-edit-task-title"
          className="fixed inset-0 z-50 bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="surface-card rounded-2xl max-w-2xl w-full p-6 sm:p-8 my-auto relative max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setEditingTask(null)}
              aria-label="Close task editor"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2
              id="admin-edit-task-title"
              className="text-xl font-extrabold tracking-tight text-white mb-5"
            >
              {editingTask.isNew ? 'Add New Task' : 'Edit Task & PDF Specification'}
            </h2>
            <form onSubmit={handleTaskSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="tk-title" className="block text-xs font-bold text-slate-300 mb-1">
                    Project Title
                  </label>
                  <input
                    id="tk-title"
                    type="text"
                    required
                    value={taskForm.title}
                    onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="tk-week" className="block text-xs font-bold text-slate-300 mb-1">
                    Week (1-12)
                  </label>
                  <input
                    id="tk-week"
                    type="number"
                    min={1}
                    max={12}
                    required
                    value={taskForm.week}
                    onChange={(e) => setTaskForm({ ...taskForm, week: Number(e.target.value) })}
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tk-scen" className="block text-xs font-bold text-slate-300 mb-1">
                  Company Scenario Brief
                </label>
                <textarea
                  id="tk-scen"
                  rows={3}
                  required
                  value={taskForm.companyScenario}
                  onChange={(e) => setTaskForm({ ...taskForm, companyScenario: e.target.value })}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tk-src" className="block text-xs font-bold text-slate-300 mb-1">
                    Real Dataset / Platform Name
                  </label>
                  <input
                    id="tk-src"
                    type="text"
                    required
                    value={taskForm.dataSourceName}
                    onChange={(e) => setTaskForm({ ...taskForm, dataSourceName: e.target.value })}
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="tk-url" className="block text-xs font-bold text-slate-300 mb-1">
                    Dataset URL
                  </label>
                  <input
                    id="tk-url"
                    type="url"
                    required
                    value={taskForm.dataSourceUrl}
                    onChange={(e) => setTaskForm({ ...taskForm, dataSourceUrl: e.target.value })}
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="tk-diff" className="block text-xs font-bold text-slate-300 mb-1">
                    Difficulty
                  </label>
                  <select
                    id="tk-diff"
                    value={taskForm.difficulty}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, difficulty: e.target.value as DifficultyLevel })
                    }
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                  >
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Senior">Senior</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="tk-hrs" className="block text-xs font-bold text-slate-300 mb-1">
                    Est. Hours
                  </label>
                  <input
                    id="tk-hrs"
                    type="number"
                    min={1}
                    max={200}
                    required
                    value={taskForm.estimatedHours}
                    onChange={(e) =>
                      setTaskForm({ ...taskForm, estimatedHours: Number(e.target.value) })
                    }
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="tk-tech" className="block text-xs font-bold text-slate-300 mb-1">
                    Tech Stack (comma sep)
                  </label>
                  <input
                    id="tk-tech"
                    type="text"
                    required
                    value={taskForm.techStackText}
                    onChange={(e) => setTaskForm({ ...taskForm, techStackText: e.target.value })}
                    className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tk-deliv" className="block text-xs font-bold text-slate-300 mb-1">
                  Deliverables (one per line)
                </label>
                <textarea
                  id="tk-deliv"
                  rows={3}
                  required
                  value={taskForm.deliverablesText}
                  onChange={(e) => setTaskForm({ ...taskForm, deliverablesText: e.target.value })}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>

              <div>
                <label htmlFor="tk-obj" className="block text-xs font-bold text-slate-300 mb-1">
                  Key Technical Objectives (one per line)
                </label>
                <textarea
                  id="tk-obj"
                  rows={3}
                  value={taskForm.objectivesText}
                  onChange={(e) => setTaskForm({ ...taskForm, objectivesText: e.target.value })}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>

              <div>
                <label htmlFor="tk-steps" className="block text-xs font-bold text-slate-300 mb-1">
                  Step-by-Step Execution Roadmap (one per line)
                </label>
                <textarea
                  id="tk-steps"
                  rows={4}
                  value={taskForm.stepsText}
                  onChange={(e) => setTaskForm({ ...taskForm, stepsText: e.target.value })}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>

              <div>
                <label htmlFor="tk-pdf" className="block text-xs font-bold text-slate-300 mb-1">
                  Custom External PDF URL (Optional)
                </label>
                <input
                  id="tk-pdf"
                  type="url"
                  value={taskForm.customPdfUrl}
                  onChange={(e) => setTaskForm({ ...taskForm, customPdfUrl: e.target.value })}
                  placeholder="https://example.com/brief.pdf"
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1 py-3 rounded-xl text-sm">
                  Save Task to Firestore
                </button>
                <button
                  type="button"
                  onClick={() => onPreviewTaskPdf(buildDraftTask())}
                  className="px-5 py-3 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/35 text-indigo-200 text-sm font-bold inline-flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Preview PDF</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE DIALOG */}
      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-del-title"
          className="fixed inset-0 z-[60] bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="surface-card rounded-2xl max-w-sm w-full p-6 border-rose-500/35 text-center">
            <h2 id="confirm-del-title" className="text-lg font-extrabold text-white mb-2">
              Confirm Deletion
            </h2>
            <p className="text-sm text-slate-400 mb-6">{confirmDelete.label}</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-bold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  await confirmDelete.action();
                  setConfirmDelete(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-sm font-bold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
