import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { Terminal } from 'lucide-react';
import { AdminView } from './components/AdminView';
import { AuthOnboardingModal } from './components/AuthOnboardingModal';
import { DashboardView } from './components/DashboardView';
import { LandingView } from './components/LandingView';
import { NeuralBackground } from './components/NeuralBackground';
import { PdfViewerModal } from './components/PdfViewerModal';
import { SubmitTaskModal } from './components/SubmitTaskModal';
import { ToastStack } from './components/ToastStack';
import { TopBar } from './components/TopBar';
import { WorkspaceView } from './components/WorkspaceView';
import { SEED_TASKS, SEED_TRACKS } from './data/catalog';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  googleProvider,
  testFirestoreConnection,
} from './firebase/config';
import {
  adminDeleteTask,
  adminDeleteTrack,
  adminDeleteUser,
  adminReviewSubmission,
  adminSaveSettings,
  adminSaveTask,
  adminSaveTrack,
  adminUpdateUser,
  checkIsAdminInDb,
  createUserProfile,
  fetchCatalogSeedMeta,
  seedDefaultCatalogToFirestore,
  subscribeAllSubmissions,
  subscribeAllUsers,
  subscribePlatformSettings,
  subscribeTasks,
  subscribeTracks,
  subscribeUserProfile,
  subscribeUserSubmissions,
  updateOwnCompletedTasks,
  updateOwnProfile,
  upsertTaskSubmission,
} from './firebase/repository';
import type {
  AccountStatus,
  CatalogSeedMeta,
  PlatformSettings,
  Submission,
  SubmissionStatus,
  TaskItem,
  ToastItem,
  Track,
  UserProfile,
  ViewMode,
} from './types/dotrack';
import { downloadTaskPdf } from './utils/pdfGenerator';

export default function App() {
  // Auth & Profile state
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Firestore Catalog & Live Data
  const [dbTracks, setDbTracks] = useState<Track[]>([]);
  const [dbTasks, setDbTasks] = useState<TaskItem[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [settings, setSettings] = useState<PlatformSettings>({
    autoApproveNewUsers: true,
    platformAnnouncement: '',
  });
  const [seedMeta, setSeedMeta] = useState<CatalogSeedMeta | null>(null);

  // User & Admin Collections
  const [mySubmissions, setMySubmissions] = useState<Submission[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [allSubmissions, setAllSubmissions] = useState<Submission[]>([]);

  // Navigation & Modals
  const [activeView, setActiveView] = useState<ViewMode>('landing');
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [preferredTrackId, setPreferredTrackId] = useState('');
  const [pdfPreviewTask, setPdfPreviewTask] = useState<TaskItem | null>(null);
  const [submitModalTarget, setSubmitModalTarget] = useState<{
    task: TaskItem;
    existing?: Submission;
  } | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Secret 5-tap mobile admin shortcut counter & pending admin redirect flag
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);
  const wantsAdminRef = useRef(
    typeof window !== 'undefined' &&
      (window.location.hash.toLowerCase() === '#admin' ||
        new URLSearchParams(window.location.search).get('admin') === '1'),
  );

  const pushToast = useCallback((message: string, type: ToastItem['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Effective tracks & tasks (use live Firestore data once seeded; seamlessly display bundled catalog before initial Admin publish)
  const hasFirestoreCatalog = dbTracks.length > 0 && dbTasks.length > 0;
  const tracks = useMemo(
    () => (dbTracks.length > 0 ? dbTracks : SEED_TRACKS),
    [dbTracks],
  );
  const tasks = useMemo(
    () => (dbTasks.length > 0 ? dbTasks : SEED_TASKS),
    [dbTasks],
  );

  // 1. Startup connection validation + Public Catalog listeners + Settings
  useEffect(() => {
    void testFirestoreConnection();

    let tracksLoaded = false;
    let tasksLoaded = false;
    const markReady = () => {
      if (tracksLoaded && tasksLoaded) setLoadingCatalog(false);
    };

    const unsubTracks = subscribeTracks((list) => {
      setDbTracks(list);
      tracksLoaded = true;
      markReady();
    });
    const unsubTasks = subscribeTasks((list) => {
      setDbTasks(list);
      tasksLoaded = true;
      markReady();
    });

    const unsubSettings = subscribePlatformSettings((cfg) => {
      setSettings(cfg);
    });

    void fetchCatalogSeedMeta()
      .then((meta) => setSeedMeta(meta))
      .catch(() => {});

    return () => {
      unsubTracks();
      unsubTasks();
      unsubSettings();
    };
  }, []);

  // 2. Firebase Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);

      if (!user) {
        setUserProfile(null);
        setProfileLoaded(false);
        setIsAdmin(false);
        setMySubmissions([]);
        setAllUsers([]);
        setAllSubmissions([]);
        setActiveView((prev) => (prev === 'landing' ? 'landing' : 'landing'));
        return;
      }

      const adminFlag = await checkIsAdminInDb(user.uid, user.email);
      setIsAdmin(adminFlag);
    });

    return unsub;
  }, []);

  // 3. Authenticated User Profile & Personal Submissions listeners
  const uid = firebaseUser?.uid ?? null;
  useEffect(() => {
    if (!authReady || !uid) return;

    setProfileLoaded(false);
    const unsubProfile = subscribeUserProfile(uid, (profile) => {
      setUserProfile(profile);
      setProfileLoaded(true);
      if (profile) {
        setAuthModalOpen(false);
        setActiveView((prev) => (prev === 'landing' ? 'dashboard' : prev));
      } else {
        setAuthModalOpen(true);
      }
    });

    const unsubSubs = subscribeUserSubmissions(uid, (subs) => {
      setMySubmissions(subs);
    });

    return () => {
      unsubProfile();
      unsubSubs();
    };
  }, [authReady, uid]);

  // 4. Admin-Only Live Listeners (Users & All Submissions)
  useEffect(() => {
    if (!authReady || !uid || !isAdmin) return;

    const unsubUsers = subscribeAllUsers((list) => setAllUsers(list));
    const unsubAllSubs = subscribeAllSubmissions((list) => setAllSubmissions(list));

    return () => {
      unsubUsers();
      unsubAllSubs();
    };
  }, [authReady, uid, isAdmin]);

  // 5. Direct #admin / ?admin=1 URL shortcut & Keyboard Shortcut (Ctrl+Alt+A / Alt+Shift+A)
  useEffect(() => {
    if (!authReady) return;
    if (wantsAdminRef.current) {
      if (isAdmin) {
        wantsAdminRef.current = false;
        setActiveView('admin');
      } else if (!firebaseUser) {
        setAuthModalOpen(true);
      }
    }
  }, [authReady, isAdmin, firebaseUser]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.toLowerCase() === '#admin') {
        if (isAdmin) {
          setActiveView('admin');
        } else {
          wantsAdminRef.current = true;
          setAuthModalOpen(true);
          pushToast('Sign in with the Admin Google account to open the Admin Panel.', 'info');
        }
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (typeof e.key !== 'string') return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey && e.altKey && k === 'a') || (e.altKey && e.shiftKey && k === 'a')) {
        e.preventDefault();
        if (isAdmin) {
          setActiveView('admin');
          pushToast('Opened Admin Command Center.', 'info');
        } else {
          wantsAdminRef.current = true;
          setAuthModalOpen(true);
          pushToast('Sign in with the verified Admin Google account to access Admin.', 'info');
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isAdmin, pushToast]);

  // Handlers
  const handleOpenAuth = (trackId?: string) => {
    if (trackId) setPreferredTrackId(trackId);
    setAuthError('');
    setAuthModalOpen(true);
  };

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
      pushToast('Signed in with Google.', 'success');
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code || '')
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError('');
      } else if (code === 'auth/popup-blocked') {
        const msg =
          'Your browser blocked the Google Sign-In popup. Please allow popups for this site or open the link directly in Chrome / Safari.';
        setAuthError(msg);
        pushToast(msg, 'error');
      } else if (code === 'auth/unauthorized-domain') {
        const host = window.location.hostname;
        const msg = `This domain (${host}) is not authorized for Google Sign-In yet. Open the app from the authorized link or add this domain in Firebase Auth settings.`;
        setAuthError(msg);
        pushToast(msg, 'error');
      } else if (code === 'auth/network-request-failed') {
        const msg = 'Network error while connecting to Google. Check your internet connection and retry.';
        setAuthError(msg);
        pushToast(msg, 'error');
      } else {
        const msg =
          'Could not complete Google Sign-In. If you opened this link inside WhatsApp or Messenger, tap "Open in Chrome / Safari" and try again.';
        setAuthError(msg);
        pushToast(msg, 'error');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleCompleteProfile = async (data: {
    fullName: string;
    phone: string;
    requestedTrackId: string;
  }) => {
    if (!firebaseUser || !firebaseUser.email) return;
    const isBootstrap =
      firebaseUser.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase() &&
      firebaseUser.emailVerified;

    const result = await createUserProfile({
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      fullName: data.fullName,
      phone: data.phone,
      requestedTrackId: data.requestedTrackId,
      autoApproveNewUsers: settings.autoApproveNewUsers,
      isBootstrapAdmin: isBootstrap,
      allTrackIds: tracks.map((t) => t.id),
    });

    setAuthModalOpen(false);
    setActiveView('dashboard');
    pushToast(
      result.autoApproved
        ? 'Welcome to DoTrack! Your personal workspace is unlocked.'
        : 'Registration submitted! Your workspace will unlock once approved.',
      'success',
    );
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setActiveTrackId(null);
    setActiveView('landing');
    pushToast('Signed out cleanly.', 'info');
  };

  const handleNavigate = (view: ViewMode) => {
    if (view === 'admin' && !isAdmin) {
      pushToast('Admin privileges required.', 'warning');
      return;
    }
    if ((view === 'dashboard' || view === 'workspace') && !userProfile) {
      setAuthModalOpen(true);
      return;
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToTracks = () => {
    if (activeView !== 'landing') {
      setActiveView('landing');
      window.setTimeout(() => {
        document.getElementById('tracks-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById('tracks-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenWorkspace = (trackId: string) => {
    if (!userProfile) {
      handleOpenAuth(trackId);
      return;
    }
    const unlocked =
      userProfile.status === 'approved' &&
      (isAdmin || (userProfile.approvedTracks || []).includes(trackId));
    if (!unlocked) {
      pushToast('This track is locked until Admin approval.', 'warning');
      return;
    }
    setActiveTrackId(trackId);
    setActiveView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTaskComplete = async (taskId: string) => {
    if (!userProfile) return;
    const current = userProfile.completedTaskIds || [];
    const next = current.includes(taskId)
      ? current.filter((id) => id !== taskId)
      : [...current, taskId];
    try {
      await updateOwnCompletedTasks(userProfile.uid, next);
      pushToast(
        next.includes(taskId) ? 'Task marked as completed.' : 'Task unmarked.',
        'success',
      );
    } catch {
      pushToast('Could not save task status. Please try again.', 'error');
    }
  };

  const handleUpdateOwnProfile = async (data: {
    fullName: string;
    phone: string;
    requestedTrackId: string;
  }) => {
    if (!userProfile) return;
    await updateOwnProfile(userProfile.uid, data);
    pushToast('Personal profile updated.', 'success');
  };

  const handleDownloadPdf = (task: TaskItem) => {
    const track = tracks.find((t) => t.id === task.trackId);
    const fileName = downloadTaskPdf(task, track);
    pushToast(`Downloaded ${fileName}`, 'success');
  };

  const handleSubmitTask = async (data: {
    githubUrl: string;
    demoUrl: string;
    notes: string;
  }) => {
    if (!userProfile || !submitModalTarget) return;
    const track = tracks.find((t) => t.id === submitModalTarget.task.trackId);
    if (!track) return;
    await upsertTaskSubmission({
      user: userProfile,
      track,
      task: submitModalTarget.task,
      githubUrl: data.githubUrl,
      demoUrl: data.demoUrl,
      notes: data.notes,
      existing: submitModalTarget.existing,
    });
    pushToast('Project submitted for mentor review!', 'success');
  };

  // Admin handlers
  const handleSeedCatalog = async () => {
    try {
      const res = await seedDefaultCatalogToFirestore();
      const meta = await fetchCatalogSeedMeta();
      setSeedMeta(meta);
      pushToast(
        `Published ${res.trackCount} tracks and ${res.taskCount} tasks into Firestore!`,
        'success',
      );
    } catch {
      pushToast('Failed to publish catalog to Firestore. Verify Admin permissions.', 'error');
    }
  };

  const handleAdminSaveUser = async (
    targetUid: string,
    patch: {
      fullName: string;
      phone: string;
      status: AccountStatus;
      approvedTracks: string[];
      requestedTrackId: string;
    },
  ) => {
    try {
      await adminUpdateUser(targetUid, patch);
      pushToast('User permissions saved to Firestore.', 'success');
    } catch {
      pushToast('Could not update user. Check field lengths and permissions.', 'error');
    }
  };

  const handleAdminDeleteUser = async (targetUid: string) => {
    try {
      await adminDeleteUser(targetUid);
      pushToast('User removed from Firestore.', 'info');
    } catch {
      pushToast('Could not delete user from Firestore.', 'error');
    }
  };

  const handleAdminSaveTrack = async (track: Track, isUpdate: boolean) => {
    try {
      await adminSaveTrack(track, isUpdate);
      pushToast(isUpdate ? 'Track updated in Firestore.' : 'New track created.', 'success');
    } catch {
      pushToast('Could not save track. Check all required fields.', 'error');
    }
  };

  const handleAdminDeleteTrack = async (trackId: string) => {
    try {
      await adminDeleteTrack(trackId);
      pushToast('Track deleted from Firestore.', 'info');
    } catch {
      pushToast('Could not delete track from Firestore.', 'error');
    }
  };

  const handleAdminSaveTask = async (task: TaskItem, isUpdate: boolean) => {
    try {
      await adminSaveTask(task, isUpdate);
      pushToast(isUpdate ? 'Task & PDF brief updated.' : 'New task added to database.', 'success');
    } catch {
      pushToast('Could not save task. Verify title, scenario, and URL fields.', 'error');
    }
  };

  const handleAdminDeleteTask = async (taskId: string) => {
    try {
      await adminDeleteTask(taskId);
      pushToast('Task deleted from database.', 'info');
    } catch {
      pushToast('Could not delete task from database.', 'error');
    }
  };

  const handleAdminReviewSubmission = async (
    submissionId: string,
    status: SubmissionStatus,
    feedback: string,
  ) => {
    try {
      await adminReviewSubmission(submissionId, status, feedback);
      pushToast(`Submission marked as ${status}.`, 'success');
    } catch {
      pushToast('Could not save submission review.', 'error');
    }
  };

  const handleAdminSaveSettings = async (input: {
    autoApproveNewUsers: boolean;
    platformAnnouncement: string;
  }) => {
    try {
      await adminSaveSettings(input);
      setSettings(input);
      pushToast('Platform settings saved to Firestore.', 'success');
    } catch {
      pushToast('Could not save platform settings.', 'error');
    }
  };

  const handleFooterSecretTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 2500);
    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      if (isAdmin) {
        setActiveView('admin');
      } else {
        setAuthModalOpen(true);
      }
    }
  };

  const activeWorkspaceTrack = tracks.find((t) => t.id === activeTrackId) || null;
  const needsProfileCompletion = Boolean(firebaseUser && profileLoaded && !userProfile);

  return (
    <div className="min-h-screen tech-grid relative flex flex-col">
      <NeuralBackground />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />

      <TopBar
        activeView={activeView}
        userProfile={userProfile}
        isSignedIn={Boolean(firebaseUser)}
        isAdmin={isAdmin}
        onNavigate={handleNavigate}
        onScrollToTracks={handleScrollToTracks}
        onOpenAuth={() => handleOpenAuth()}
        onSignOut={handleSignOut}
      />

      <main className="relative z-10 flex-1">
        {activeView === 'landing' && (
          <LandingView
            tracks={tracks}
            tasks={tasks}
            loadingCatalog={loadingCatalog}
            announcement={settings.platformAnnouncement}
            userProfile={userProfile}
            onOpenAuth={handleOpenAuth}
            onOpenWorkspace={handleOpenWorkspace}
            onPreviewSampleBrief={(task) => setPdfPreviewTask(task)}
          />
        )}

        {activeView === 'dashboard' && userProfile && (
          <DashboardView
            userProfile={userProfile}
            tracks={tracks}
            tasks={tasks}
            submissions={mySubmissions}
            isAdmin={isAdmin}
            onOpenWorkspace={handleOpenWorkspace}
            onUpdateProfile={handleUpdateOwnProfile}
            onOpenAdmin={() => setActiveView('admin')}
          />
        )}

        {activeView === 'workspace' && userProfile && activeWorkspaceTrack && (
          <WorkspaceView
            track={activeWorkspaceTrack}
            tasks={tasks}
            userProfile={userProfile}
            submissions={mySubmissions.filter((s) => s.trackId === activeWorkspaceTrack.id)}
            onBack={() => setActiveView('dashboard')}
            onToggleTaskComplete={handleToggleTaskComplete}
            onViewPdfBrief={(task) => setPdfPreviewTask(task)}
            onDownloadPdfBrief={handleDownloadPdf}
            onOpenSubmitModal={(task, existing) => setSubmitModalTarget({ task, existing })}
          />
        )}

        {activeView === 'admin' && isAdmin && (
          <AdminView
            users={allUsers}
            tracks={tracks}
            tasks={tasks}
            submissions={allSubmissions}
            settings={settings}
            seedMeta={seedMeta}
            hasFirestoreCatalog={hasFirestoreCatalog}
            onExitAdmin={() => setActiveView(userProfile ? 'dashboard' : 'landing')}
            onSeedCatalog={handleSeedCatalog}
            onSaveUser={handleAdminSaveUser}
            onDeleteUser={handleAdminDeleteUser}
            onSaveTrack={handleAdminSaveTrack}
            onDeleteTrack={handleAdminDeleteTrack}
            onSaveTask={handleAdminSaveTask}
            onDeleteTask={handleAdminDeleteTask}
            onReviewSubmission={handleAdminReviewSubmission}
            onSaveSettings={handleAdminSaveSettings}
            onPreviewTaskPdf={(task) => setPdfPreviewTask(task)}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-white/[0.07] bg-[#05070D]/90 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleFooterSecretTap}
            className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          >
            <span className="w-7 h-7 rounded-lg bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400">
              <Terminal className="w-3.5 h-3.5" />
            </span>
            <span className="font-display font-bold text-sm text-white">DoTrack</span>
            <span className="text-xs text-slate-500">© 2026</span>
          </button>
          <p className="text-xs text-slate-500 font-mono">
            Real-World Engineering Projects Platform
          </p>
        </div>
      </footer>

      {/* Auth & Registration Onboarding Modal */}
      <AuthOnboardingModal
        open={authModalOpen || needsProfileCompletion}
        firebaseUser={firebaseUser}
        needsProfileCompletion={needsProfileCompletion}
        tracks={tracks}
        initialTrackId={preferredTrackId}
        autoApproveNewUsers={settings.autoApproveNewUsers}
        authLoading={authLoading}
        authError={authError}
        onClose={() => {
          setAuthError('');
          setAuthModalOpen(false);
        }}
        onGoogleSignIn={handleGoogleSignIn}
        onCompleteProfile={handleCompleteProfile}
        onSignOut={handleSignOut}
      />

      {/* Interactive A4 PDF Brief Viewer */}
      <PdfViewerModal
        task={pdfPreviewTask}
        track={tracks.find((t) => t.id === pdfPreviewTask?.trackId)}
        onClose={() => setPdfPreviewTask(null)}
        onDownload={handleDownloadPdf}
      />

      {/* Project Submission Modal */}
      <SubmitTaskModal
        task={submitModalTarget?.task || null}
        existingSubmission={submitModalTarget?.existing}
        onClose={() => setSubmitModalTarget(null)}
        onSubmit={handleSubmitTask}
      />
    </div>
  );
}
