import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { getTaskBrief, SEED_TASKS, SEED_TRACKS } from '../data/catalog';
import type {
  AccountStatus,
  CatalogSeedMeta,
  PlatformSettings,
  Submission,
  SubmissionStatus,
  TaskItem,
  Track,
  UserProfile,
} from '../types/dotrack';
import { clampString, clampStringList, normalizePhoneInput, sanitizeId } from '../utils/validation';
import { BOOTSTRAP_ADMIN_EMAIL, db, handleFirestoreError, OperationType } from './config';

// ============================================================================
// PUBLIC CATALOG READERS (BOUNDED QUERIES)
// ============================================================================
export function subscribeTracks(onData: (tracks: Track[]) => void): Unsubscribe {
  const q = query(collection(db, 'tracks'), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ ...(d.data() as Track), id: d.id }))
        .sort((a, b) => (a.order || 99) - (b.order || 99));
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'tracks');
    },
  );
}

export function subscribeTasks(onData: (tasks: TaskItem[]) => void): Unsubscribe {
  const q = query(collection(db, 'tasks'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ ...(d.data() as TaskItem), id: d.id }))
        .sort((a, b) => (a.order || 99) - (b.order || 99));
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'tasks');
    },
  );
}

export async function fetchPlatformSettings(): Promise<PlatformSettings> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'config'));
    if (snap.exists()) {
      const data = snap.data() as Partial<PlatformSettings>;
      return {
        autoApproveNewUsers: data.autoApproveNewUsers ?? true,
        platformAnnouncement: data.platformAnnouncement ?? '',
        updatedAt: data.updatedAt,
      };
    }
    return { autoApproveNewUsers: true, platformAnnouncement: '' };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'settings/config');
  }
}

export function subscribePlatformSettings(
  onData: (settings: PlatformSettings) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, 'settings', 'config'),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data() as Partial<PlatformSettings>;
        onData({
          autoApproveNewUsers: data.autoApproveNewUsers ?? true,
          platformAnnouncement: data.platformAnnouncement ?? '',
          updatedAt: data.updatedAt,
        });
      } else {
        onData({ autoApproveNewUsers: true, platformAnnouncement: '' });
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/config');
    },
  );
}

export async function fetchCatalogSeedMeta(): Promise<CatalogSeedMeta | null> {
  try {
    const snap = await getDoc(doc(db, 'meta', 'catalog_seed'));
    if (snap.exists()) {
      return snap.data() as CatalogSeedMeta;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'meta/catalog_seed');
  }
}

export async function checkIsAdminInDb(uid: string, email: string | null): Promise<boolean> {
  if (email && email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// ============================================================================
// USER PROFILE & PERSONAL PROGRESS
// ============================================================================
export function subscribeUserProfile(
  uid: string,
  onData: (profile: UserProfile | null) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
      } else {
        onData({ ...(snap.data() as UserProfile), uid: snap.id });
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    },
  );
}

export async function createUserProfile(input: {
  uid: string;
  email: string;
  fullName: string;
  phone: string;
  requestedTrackId: string;
  autoApproveNewUsers: boolean;
  isBootstrapAdmin: boolean;
  allTrackIds: string[];
}): Promise<{ autoApproved: boolean }> {
  const path = `users/${input.uid}`;
  const requestedTrackId = sanitizeId(input.requestedTrackId || 'data-analysis');
  const isAdminUser = input.isBootstrapAdmin;

  // Read the authoritative settings/config right before creating the user profile
  // so client status & approvedTracks always agree with Firestore rules.
  let liveAutoApprove = input.autoApproveNewUsers;
  if (!isAdminUser) {
    try {
      const cfg = await fetchPlatformSettings();
      liveAutoApprove = cfg.autoApproveNewUsers;
    } catch {
      liveAutoApprove = input.autoApproveNewUsers;
    }
  }

  const approvedTracks = isAdminUser
    ? clampStringList(
        input.allTrackIds.length > 0 ? input.allTrackIds : [requestedTrackId],
        20,
        128,
      )
    : liveAutoApprove
      ? [requestedTrackId]
      : [];
  const status: AccountStatus = isAdminUser
    ? 'approved'
    : liveAutoApprove
      ? 'approved'
      : 'pending';

  try {
    await setDoc(doc(db, 'users', input.uid), {
      uid: input.uid,
      fullName: clampString(input.fullName, 100),
      email: clampString(input.email, 120),
      phone: clampString(normalizePhoneInput(input.phone), 25),
      role: isAdminUser ? 'admin' : 'student',
      status,
      requestedTrackId,
      approvedTracks,
      completedTaskIds: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { autoApproved: isAdminUser || liveAutoApprove };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOwnProfile(
  uid: string,
  input: { fullName: string; phone: string; requestedTrackId: string },
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      fullName: clampString(input.fullName, 100),
      phone: clampString(input.phone, 25),
      requestedTrackId: sanitizeId(input.requestedTrackId),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateOwnCompletedTasks(
  uid: string,
  completedTaskIds: string[],
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      completedTaskIds: clampStringList(completedTaskIds, 100, 128),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ============================================================================
// STUDENT SUBMISSIONS
// ============================================================================
export function subscribeUserSubmissions(
  uid: string,
  onData: (submissions: Submission[]) => void,
): Unsubscribe {
  const q = query(collection(db, 'submissions'), where('userId', '==', uid), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ ...(d.data() as Submission), id: d.id }));
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'submissions');
    },
  );
}

export async function upsertTaskSubmission(input: {
  user: UserProfile;
  track: Track;
  task: TaskItem;
  githubUrl: string;
  demoUrl: string;
  notes: string;
  existing?: Submission;
}): Promise<void> {
  const subId = `${input.user.uid}_${input.task.id}`;
  const path = `submissions/${subId}`;

  try {
    if (input.existing) {
      await updateDoc(doc(db, 'submissions', subId), {
        githubUrl: clampString(input.githubUrl, 300),
        demoUrl: clampString(input.demoUrl, 300),
        notes: clampString(input.notes, 1500),
        status: 'pending',
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'submissions', subId), {
        userId: input.user.uid,
        userName: clampString(input.user.fullName, 100),
        userEmail: clampString(input.user.email, 120),
        trackId: input.track.id,
        trackTitle: clampString(input.track.title, 100),
        taskId: input.task.id,
        taskOrder: input.task.order,
        taskTitle: clampString(input.task.title, 140),
        githubUrl: clampString(input.githubUrl, 300),
        demoUrl: clampString(input.demoUrl, 300),
        notes: clampString(input.notes, 1500),
        status: 'pending',
        adminFeedback: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, input.existing ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

// ============================================================================
// ADMIN OPERATIONS (USERS, TRACKS, 56 TASKS DB, SUBMISSIONS, SETTINGS)
// ============================================================================
export function subscribeAllUsers(onData: (users: UserProfile[]) => void): Unsubscribe {
  const q = query(collection(db, 'users'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ ...(d.data() as UserProfile), uid: d.id }));
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'users');
    },
  );
}

export function subscribeAllSubmissions(onData: (submissions: Submission[]) => void): Unsubscribe {
  const q = query(collection(db, 'submissions'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ ...(d.data() as Submission), id: d.id }));
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'submissions');
    },
  );
}

export async function adminUpdateUser(
  uid: string,
  patch: {
    fullName: string;
    phone: string;
    status: AccountStatus;
    approvedTracks: string[];
    requestedTrackId: string;
  },
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      fullName: clampString(patch.fullName, 100),
      phone: clampString(patch.phone, 25),
      status: patch.status,
      approvedTracks: clampStringList(patch.approvedTracks, 20, 128),
      requestedTrackId: sanitizeId(patch.requestedTrackId),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteUser(uid: string): Promise<void> {
  const path = `users/${uid}`;
  try {
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSaveTrack(track: Track, isUpdate: boolean): Promise<void> {
  const rawSlug = sanitizeId(track.id || track.title);
  const trackId = isUpdate
    ? track.id
    : rawSlug === 'item'
      ? `track-${Date.now().toString(36)}`
      : rawSlug;
  const path = `tracks/${trackId}`;
  const payload = {
    id: trackId,
    order: Math.max(1, Math.min(200, Number(track.order) || 1)),
    title: clampString(track.title, 100),
    subtitle: clampString(track.subtitle, 140),
    description: clampString(track.description, 600),
    color: track.color,
    icon: clampString(track.icon || 'code-2', 40),
    active: Boolean(track.active),
    techStack: clampStringList(track.techStack, 12, 40),
    updatedAt: serverTimestamp(),
  };
  try {
    const docRef = doc(db, 'tracks', trackId);
    const existingSnap = isUpdate ? await getDoc(docRef) : null;
    if (isUpdate && existingSnap?.exists()) {
      const { id: _id, ...updateFields } = payload;
      await updateDoc(docRef, updateFields);
    } else {
      await setDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function adminDeleteTrack(trackId: string): Promise<void> {
  const path = `tracks/${trackId}`;
  try {
    await deleteDoc(doc(db, 'tracks', trackId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSaveTask(task: TaskItem, isUpdate: boolean): Promise<void> {
  const taskId = isUpdate
    ? task.id
    : sanitizeId(task.id || `${task.trackId}-${Date.now().toString(36)}`);
  const path = `tasks/${taskId}`;
  const brief = getTaskBrief(task);
  const payload = {
    id: taskId,
    trackId: sanitizeId(task.trackId),
    order: Math.max(1, Math.min(100, Number(task.order) || 1)),
    week: Math.max(1, Math.min(12, Number(task.week) || 1)),
    title: clampString(task.title, 140),
    companyScenario: clampString(task.companyScenario, 1200),
    deliverables: clampStringList(task.deliverables, 15, 200),
    objectives: clampStringList(task.objectives?.length ? task.objectives : brief.objectives, 15, 250),
    steps: clampStringList(task.steps?.length ? task.steps : brief.steps, 15, 300),
    techStack: clampStringList(task.techStack, 12, 40),
    difficulty: task.difficulty,
    estimatedHours: Math.max(1, Math.min(200, Number(task.estimatedHours) || 12)),
    dataSourceName: clampString(task.dataSourceName, 140),
    dataSourceUrl: clampString(task.dataSourceUrl, 400),
    customPdfUrl: clampString(task.customPdfUrl || '', 400),
    updatedAt: serverTimestamp(),
  };

  try {
    const docRef = doc(db, 'tasks', taskId);
    const existingSnap = isUpdate ? await getDoc(docRef) : null;
    if (isUpdate && existingSnap?.exists()) {
      const { id: _id, trackId: _trackId, ...updateFields } = payload;
      await updateDoc(docRef, updateFields);
    } else {
      await setDoc(docRef, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function adminDeleteTask(taskId: string): Promise<void> {
  const path = `tasks/${taskId}`;
  try {
    await deleteDoc(doc(db, 'tasks', taskId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminReviewSubmission(
  submissionId: string,
  status: SubmissionStatus,
  adminFeedback: string,
): Promise<void> {
  const path = `submissions/${submissionId}`;
  try {
    await updateDoc(doc(db, 'submissions', submissionId), {
      status,
      adminFeedback: clampString(adminFeedback, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminSaveSettings(input: {
  autoApproveNewUsers: boolean;
  platformAnnouncement: string;
}): Promise<void> {
  const path = 'settings/config';
  try {
    await setDoc(doc(db, 'settings', 'config'), {
      autoApproveNewUsers: Boolean(input.autoApproveNewUsers),
      platformAnnouncement: clampString(input.platformAnnouncement, 300),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Explicit Admin Action: Publishes all 7 Engineering Tracks & 56 Real-World Projects
 * with full objectives & execution roadmaps into Firestore using atomic batches,
 * guarded by meta/catalog_seed.
 */
export async function seedDefaultCatalogToFirestore(): Promise<{
  trackCount: number;
  taskCount: number;
}> {
  try {
    const existingTracks = await getDocs(query(collection(db, 'tracks'), limit(10)));
    const existingTasks = await getDocs(query(collection(db, 'tasks'), limit(10)));
    const alreadyPopulated = !existingTracks.empty && !existingTasks.empty;

    // Batch 1: 7 Tracks + Settings + Seed Meta
    const batch1 = writeBatch(db);
    for (const track of SEED_TRACKS) {
      batch1.set(doc(db, 'tracks', track.id), {
        id: track.id,
        order: track.order,
        title: clampString(track.title, 100),
        subtitle: clampString(track.subtitle, 140),
        description: clampString(track.description, 600),
        color: track.color,
        icon: track.icon,
        active: track.active,
        techStack: clampStringList(track.techStack, 12, 40),
        updatedAt: serverTimestamp(),
      });
    }
    if (!alreadyPopulated) {
      batch1.set(doc(db, 'settings', 'config'), {
        autoApproveNewUsers: true,
        platformAnnouncement: '',
        updatedAt: serverTimestamp(),
      });
    }
    await batch1.commit();

    // Batch 2: All 56 Tasks with rich objectives & steps
    const batch2 = writeBatch(db);
    for (const task of SEED_TASKS) {
      const brief = getTaskBrief(task);
      batch2.set(doc(db, 'tasks', task.id), {
        id: task.id,
        trackId: task.trackId,
        order: task.order,
        week: task.week,
        title: clampString(task.title, 140),
        companyScenario: clampString(task.companyScenario, 1200),
        deliverables: clampStringList(task.deliverables, 15, 200),
        objectives: clampStringList(brief.objectives, 15, 250),
        steps: clampStringList(brief.steps, 15, 300),
        techStack: clampStringList(task.techStack, 12, 40),
        difficulty: task.difficulty,
        estimatedHours: task.estimatedHours,
        dataSourceName: clampString(task.dataSourceName, 140),
        dataSourceUrl: clampString(task.dataSourceUrl, 400),
        customPdfUrl: '',
        updatedAt: serverTimestamp(),
      });
    }
    batch2.set(doc(db, 'meta', 'catalog_seed'), {
      seeded: true,
      trackCount: SEED_TRACKS.length,
      taskCount: SEED_TASKS.length,
      seededAt: serverTimestamp(),
    });
    await batch2.commit();

    return { trackCount: SEED_TRACKS.length, taskCount: SEED_TASKS.length };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'tracks,tasks,meta/catalog_seed');
  }
}
