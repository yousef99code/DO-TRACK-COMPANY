import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderOpen,
  Lock,
  Pencil,
  ShieldAlert,
  Unlock,
  X,
} from 'lucide-react';
import { computeTrackProgress } from '../data/catalog';
import type { Submission, TaskItem, Track, UserProfile } from '../types/dotrack';
import { checkRealName, checkRealPhone, normalizePhoneInput } from '../utils/validation';
import { getTrackAccentStyles, TrackIcon } from './TrackIcon';

interface DashboardViewProps {
  userProfile: UserProfile;
  tracks: Track[];
  tasks: TaskItem[];
  submissions: Submission[];
  isAdmin: boolean;
  onOpenWorkspace: (trackId: string) => void;
  onUpdateProfile: (data: {
    fullName: string;
    phone: string;
    requestedTrackId: string;
  }) => Promise<void>;
  onOpenAdmin: () => void;
}

export function DashboardView({
  userProfile,
  tracks,
  tasks,
  submissions,
  isAdmin,
  onOpenWorkspace,
  onUpdateProfile,
  onOpenAdmin,
}: DashboardViewProps) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(userProfile.fullName);
  const [phone, setPhone] = useState(userProfile.phone);
  const [requestedTrackId, setRequestedTrackId] = useState(userProfile.requestedTrackId);
  const [profileErr, setProfileErr] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const activeTracks = tracks.filter((t) => t.active !== false);
  const approvedSet = new Set(
    userProfile.status === 'approved'
      ? isAdmin
        ? activeTracks.map((t) => t.id)
        : userProfile.approvedTracks || []
      : [],
  );

  const approvedSubmissionsCount = submissions.filter((s) => s.status === 'approved').length;
  const completedCount = (userProfile.completedTaskIds || []).length;
  const requestedTrack = tracks.find((t) => t.id === userProfile.requestedTrackId);

  const openEdit = () => {
    setFullName(userProfile.fullName);
    setPhone(userProfile.phone);
    setRequestedTrackId(userProfile.requestedTrackId);
    setProfileErr('');
    setEditingProfile(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = checkRealName(fullName);
    const p = checkRealPhone(phone);
    if (!n.ok) {
      setProfileErr(n.msg);
      return;
    }
    if (!p.ok) {
      setProfileErr(p.msg);
      return;
    }
    setSavingProfile(true);
    setProfileErr('');
    try {
      await onUpdateProfile({
        fullName: fullName.trim().replace(/\s+/g, ' '),
        phone: normalizePhoneInput(phone),
        requestedTrackId,
      });
      setEditingProfile(false);
    } catch (err) {
      setProfileErr(err instanceof Error ? err.message : 'Could not update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <section
      aria-label="Personal dashboard"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
    >
      {/* Profile Header */}
      <div className="surface-card rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-emerald-400 flex items-center justify-center text-[#05070D] font-display font-extrabold text-xl shrink-0">
            {(userProfile.fullName || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white truncate">
                {userProfile.fullName}
              </h1>
              <span
                className={`text-xs font-mono font-semibold ${
                  userProfile.status === 'approved'
                    ? 'text-emerald-400'
                    : userProfile.status === 'suspended'
                      ? 'text-rose-400'
                      : 'text-amber-400'
                }`}
              >
                {userProfile.status === 'approved'
                  ? 'Approved'
                  : userProfile.status === 'suspended'
                    ? 'Suspended'
                    : 'Pending Approval'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1 truncate">
              {userProfile.email} · {userProfile.phone} · Primary Track:{' '}
              <span className="text-cyan-300">{requestedTrack?.title || userProfile.requestedTrackId}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openEdit}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-semibold text-slate-200 inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <Pencil className="w-4 h-4 text-cyan-400" />
            <span>Edit Profile</span>
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap"
            >
              Open Admin Panel
            </button>
          )}
        </div>
      </div>

      {/* Personal 4-Column KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Unlocked Tracks</p>
          <p className="text-3xl font-extrabold tracking-tight text-white mt-1 tabular-nums">
            {approvedSet.size}
            <span className="text-sm font-mono text-slate-500 font-normal">
              /{activeTracks.length}
            </span>
          </p>
        </div>
        <div className="surface-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Tasks Completed</p>
          <p className="text-3xl font-extrabold tracking-tight text-cyan-400 mt-1 tabular-nums">
            {completedCount}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Projects Submitted</p>
          <p className="text-3xl font-extrabold tracking-tight text-white mt-1 tabular-nums">
            {submissions.length}
          </p>
        </div>
        <div className="surface-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Mentor Approved</p>
          <p className="text-3xl font-extrabold tracking-tight text-emerald-400 mt-1 tabular-nums">
            {approvedSubmissionsCount}
          </p>
        </div>
      </div>

      {/* Pending / Suspended Notice */}
      {userProfile.status !== 'approved' && (
        <div className="surface-card rounded-2xl p-6 border-amber-500/35 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            {userProfile.status === 'suspended' ? (
              <ShieldAlert className="w-5 h-5 text-rose-400" />
            ) : (
              <Clock className="w-5 h-5" />
            )}
          </div>
          <div>
            <h2 className="text-base font-bold text-white">
              {userProfile.status === 'suspended'
                ? 'Account Currently Suspended'
                : 'Account Pending Admin Approval'}
            </h2>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">
              {userProfile.status === 'suspended'
                ? 'Please contact the DoTrack administration team to reactivate your workspace access.'
                : 'Your registration is saved in Firestore. Your selected engineering track will unlock here automatically in real time as soon as an admin approves your enrollment.'}
            </p>
          </div>
        </div>
      )}

      {/* Your Engineering Tracks */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-white">Your Tracks</h2>
          <span className="text-xs font-mono text-slate-400">Synced live with Firestore</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTracks.map((track) => {
            const unlocked = approvedSet.has(track.id);
            const accent = getTrackAccentStyles(track.color);
            const summary = computeTrackProgress(
              track.id,
              tasks,
              userProfile.completedTaskIds || [],
              submissions,
            );

            return (
              <article
                key={track.id}
                className={`surface-card rounded-2xl p-6 flex flex-col justify-between ${
                  unlocked ? 'border-emerald-500/30' : 'opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${accent.iconBox}`}
                    >
                      <TrackIcon icon={track.icon} className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold inline-flex items-center gap-1.5 ${
                        unlocked ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {unlocked ? (
                        <>
                          <Unlock className="w-3.5 h-3.5" />
                          <span>Unlocked</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>Locked</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-white mb-1">
                    {track.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mb-3 tabular-nums">
                    {track.subtitle} · {summary.totalTasks} Tasks
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">{track.description}</p>

                  {unlocked && (
                    <div className="mb-5">
                      <div className="flex items-center justify-between text-xs mb-1.5 tabular-nums">
                        <span className="text-slate-400">Progress</span>
                        <span className="font-mono text-emerald-400 font-semibold">
                          {summary.percentComplete}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#05070D] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 rounded-full transition-all duration-300"
                          style={{ width: `${summary.percentComplete}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace(track.id)}
                      className="btn-primary w-full py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2"
                    >
                      <FolderOpen className="w-4 h-4" />
                      <span>Open Workspace ({summary.totalTasks} Tasks)</span>
                    </button>
                  ) : (
                    <p className="text-xs text-center text-slate-500 py-2 font-medium">
                      {userProfile.requestedTrackId === track.id
                        ? 'Awaiting Admin Approval'
                        : 'Request via Profile or Admin'}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Personal Submissions History */}
      <div className="surface-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-extrabold tracking-tight text-white">
            My Project Submissions
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {submissions.length} total
          </span>
        </div>

        {submissions.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-slate-300 font-medium mb-1">No project submissions yet</p>
            <p className="text-xs text-slate-500">
              Open an unlocked track workspace to download PDF briefs and submit your GitHub
              repositories.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono text-slate-400">
                  <th className="pb-3 pr-4">Project</th>
                  <th className="pb-3 pr-4">Track</th>
                  <th className="pb-3 pr-4">Links</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Mentor Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {submissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 pr-4 font-semibold text-white">
                      <span className="font-mono text-xs text-cyan-400 mr-2 tabular-nums">
                        #{sub.taskOrder}
                      </span>
                      {sub.taskTitle}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-slate-300">{sub.trackTitle}</td>
                    <td className="py-3.5 pr-4 text-xs font-mono">
                      <div className="flex items-center gap-3">
                        <a
                          href={sub.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-400 hover:underline inline-flex items-center gap-1"
                        >
                          <span>GitHub</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        {sub.demoUrl && (
                          <a
                            href={sub.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                          >
                            <span>Demo</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-mono font-semibold">
                      <span
                        className={
                          sub.status === 'approved'
                            ? 'text-emerald-400 inline-flex items-center gap-1'
                            : sub.status === 'revision'
                              ? 'text-amber-400'
                              : 'text-cyan-300'
                        }
                      >
                        {sub.status === 'approved' && <CheckCircle2 className="w-3.5 h-3.5" />}
                        {sub.status === 'approved'
                          ? 'Approved'
                          : sub.status === 'revision'
                            ? 'Revision Needed'
                            : 'In Review'}
                      </span>
                    </td>
                    <td className="py-3.5 text-xs text-slate-300 max-w-xs">
                      {sub.adminFeedback || <span className="text-slate-500">Pending review</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {editingProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-heading"
          className="fixed inset-0 z-50 bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="surface-card rounded-2xl max-w-md w-full p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setEditingProfile(false)}
              aria-label="Close edit profile modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h2
              id="edit-profile-heading"
              className="text-xl font-extrabold tracking-tight text-white mb-6"
            >
              Update Personal Profile
            </h2>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label htmlFor="edit-own-name" className="block text-xs font-bold text-slate-300 mb-1">
                  Real Full Name
                </label>
                <input
                  id="edit-own-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
              </div>
              <div>
                <label htmlFor="edit-own-phone" className="block text-xs font-bold text-slate-300 mb-1">
                  Phone Number
                </label>
                <input
                  id="edit-own-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                />
              </div>
              <div>
                <label htmlFor="edit-own-track" className="block text-xs font-bold text-slate-300 mb-1">
                  Preferred Track
                </label>
                <select
                  id="edit-own-track"
                  value={requestedTrackId}
                  onChange={(e) => setRequestedTrackId(e.target.value)}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                >
                  {activeTracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>
              {profileErr && (
                <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl">
                  {profileErr}
                </p>
              )}
              <button
                type="submit"
                disabled={savingProfile}
                className="btn-primary w-full py-3 rounded-xl text-sm"
              >
                {savingProfile ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
