import React, { useEffect, useRef, useState } from 'react';
import type { User as FirebaseAuthUser } from 'firebase/auth';
import { AlertCircle, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import type { Track } from '../types/dotrack';
import { checkRealName, checkRealPhone, normalizePhoneInput } from '../utils/validation';

interface AuthOnboardingModalProps {
  open: boolean;
  firebaseUser: FirebaseAuthUser | null;
  needsProfileCompletion: boolean;
  tracks: Track[];
  initialTrackId: string;
  autoApproveNewUsers: boolean;
  authLoading: boolean;
  authError: string;
  onClose: () => void;
  onGoogleSignIn: () => Promise<void>;
  onCompleteProfile: (data: {
    fullName: string;
    phone: string;
    requestedTrackId: string;
  }) => Promise<void>;
  onSignOut: () => Promise<void>;
}

export function AuthOnboardingModal({
  open,
  firebaseUser,
  needsProfileCompletion,
  tracks,
  initialTrackId,
  autoApproveNewUsers,
  authLoading,
  authError,
  onClose,
  onGoogleSignIn,
  onCompleteProfile,
  onSignOut,
}: AuthOnboardingModalProps) {
  const activeTracks = tracks.filter((t) => t.active !== false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [requestedTrackId, setRequestedTrackId] = useState(
    initialTrackId || activeTracks[0]?.id || 'data-analysis',
  );
  const [touchedName, setTouchedName] = useState(false);
  const [touchedPhone, setTouchedPhone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const prefilledUidRef = useRef<string | null>(null);

  useEffect(() => {
    const uid = firebaseUser?.uid ?? null;
    if (uid && prefilledUidRef.current !== uid) {
      prefilledUidRef.current = uid;
      setFullName(firebaseUser?.displayName || '');
      setTouchedName(false);
    } else if (!uid) {
      prefilledUidRef.current = null;
    }
  }, [firebaseUser?.uid, firebaseUser?.displayName]);

  useEffect(() => {
    if (initialTrackId) {
      setRequestedTrackId(initialTrackId);
    } else if (activeTracks.length > 0 && !activeTracks.some((t) => t.id === requestedTrackId)) {
      setRequestedTrackId(activeTracks[0].id);
    }
  }, [initialTrackId, activeTracks, requestedTrackId]);

  if (!open) return null;

  const nameValidation = checkRealName(fullName);
  const phoneValidation = checkRealPhone(phone);

  const handleSubmitProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedName(true);
    setTouchedPhone(true);
    setErrorMsg('');

    if (!nameValidation.ok || !phoneValidation.ok) {
      setErrorMsg(
        !nameValidation.ok ? nameValidation.msg : phoneValidation.msg,
      );
      return;
    }

    setSubmitting(true);
    try {
      await onCompleteProfile({
        fullName: fullName.trim().replace(/\s+/g, ' '),
        phone: normalizePhoneInput(phone),
        requestedTrackId,
      });
    } catch (err) {
      const raw = err instanceof Error ? err.message : '';
      if (raw.includes('permission-denied') || raw.includes('Missing or insufficient permissions')) {
        setErrorMsg(
          'Could not save your profile right now due to account permissions. Please sign out and sign in again with a verified Google account.',
        );
      } else {
        setErrorMsg('Registration could not be completed. Please check your connection and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 bg-[#03050B]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="surface-card rounded-2xl max-w-md w-full p-6 sm:p-8 border-white/15 my-auto relative">
        {!needsProfileCompletion && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {!firebaseUser || !needsProfileCompletion ? (
          <div>
            <div className="w-11 h-11 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400 mb-5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 id="auth-modal-title" className="text-2xl font-extrabold tracking-tight text-white mb-2">
              Access Your DoTrack Workspace
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Sign in with your Google account to create your personal dashboard, track progress
              across real engineering projects, download official PDF briefs, and submit repos.
            </p>

            <button
              type="button"
              disabled={authLoading}
              onClick={onGoogleSignIn}
              className="btn-primary w-full py-3.5 px-5 rounded-xl text-sm flex items-center justify-center gap-3"
            >
              <span>{authLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
            </button>

            {authError && (
              <div
                role="alert"
                className="mt-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5 leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Personal dashboard synced live with Cloud Firestore</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {autoApproveNewUsers
                    ? 'Instant unlock for your chosen engineering track upon registration'
                    : 'Admin-verified enrollment with real-time workspace unlock'}
                </span>
              </p>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs font-mono text-cyan-400 mb-1">Step 2 of 2 · New Member Profile</p>
            <h2 id="auth-modal-title" className="text-2xl font-extrabold tracking-tight text-white mb-2">
              Complete Your Registration
            </h2>
            <p className="text-xs text-slate-400 mb-6 font-mono truncate">
              Signed in as {firebaseUser.email}
            </p>

            <form onSubmit={handleSubmitProfile} className="space-y-4" noValidate>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="reg-fullname" className="text-xs font-bold text-slate-300">
                    Real Full Name
                  </label>
                  {touchedName && (
                    <span
                      className={`text-xs font-mono ${
                        nameValidation.ok ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {nameValidation.ok ? nameValidation.badge : 'Invalid'}
                    </span>
                  )}
                </div>
                <input
                  id="reg-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setTouchedName(true);
                  }}
                  placeholder="e.g. Ahmed Mohamed"
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                />
                <p
                  className={`text-xs mt-1 ${
                    !touchedName
                      ? 'text-slate-400'
                      : nameValidation.ok
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                  }`}
                >
                  {touchedName
                    ? nameValidation.msg
                    : 'Enter your name in English or Arabic'}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="reg-phone" className="text-xs font-bold text-slate-300">
                    Phone Number
                  </label>
                  {touchedPhone && (
                    <span
                      className={`text-xs font-mono ${
                        phoneValidation.ok ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {phoneValidation.ok ? phoneValidation.badge : 'Invalid'}
                    </span>
                  )}
                </div>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setTouchedPhone(true);
                  }}
                  placeholder="010xxxxxxxx or +2010xxxxxxxx"
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm font-mono"
                />
                <p
                  className={`text-xs mt-1 ${
                    !touchedPhone
                      ? 'text-slate-400'
                      : phoneValidation.ok
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                  }`}
                >
                  {touchedPhone
                    ? phoneValidation.msg
                    : 'Any valid local or international phone number (7–20 digits)'}
                </p>
              </div>

              <div>
                <label htmlFor="reg-track" className="block text-xs font-bold text-slate-300 mb-1">
                  Preferred Engineering Track
                </label>
                <select
                  id="reg-track"
                  value={requestedTrackId}
                  onChange={(e) => setRequestedTrackId(e.target.value)}
                  className="cyber-input w-full px-4 py-2.5 rounded-xl text-sm"
                >
                  {activeTracks.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.title}
                    </option>
                  ))}
                </select>
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-xl p-3">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full py-3 rounded-xl text-sm"
                >
                  {submitting ? 'Creating Account...' : 'Create Personal Dashboard'}
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Switch Google Account
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
