export type TrackColor = 'cyan' | 'indigo' | 'emerald' | 'rose' | 'amber';
export type DifficultyLevel = 'Intermediate' | 'Advanced' | 'Senior';
export type UserRole = 'student' | 'admin';
export type AccountStatus = 'pending' | 'approved' | 'suspended';
export type SubmissionStatus = 'pending' | 'approved' | 'revision';
export type ViewMode = 'landing' | 'dashboard' | 'workspace' | 'admin';

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  status: AccountStatus;
  requestedTrackId: string;
  approvedTracks: string[];
  completedTaskIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Track {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  color: TrackColor;
  icon: string;
  active: boolean;
  techStack: string[];
  updatedAt?: unknown;
}

export interface RubricRow {
  criterion: string;
  expectations: string;
  weight: number;
}

export interface TaskItem {
  id: string;
  trackId: string;
  order: number;
  week: number;
  title: string;
  companyScenario: string;
  deliverables: string[];
  objectives?: string[];
  steps?: string[];
  techStack: string[];
  difficulty: DifficultyLevel;
  estimatedHours: number;
  dataSourceName: string;
  dataSourceUrl: string;
  customPdfUrl?: string;
  updatedAt?: unknown;
}

export interface TaskBrief {
  docId: string;
  scenario: string;
  objectives: string[];
  steps: string[];
  deliverables: string[];
  rubric: RubricRow[];
  tools: string[];
  estimatedHours: number;
  difficulty: DifficultyLevel;
  dataSourceName: string;
  dataSourceUrl: string;
  customPdfUrl: string;
}

export interface Submission {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  trackId: string;
  trackTitle: string;
  taskId: string;
  taskOrder: number;
  taskTitle: string;
  githubUrl: string;
  demoUrl: string;
  notes: string;
  status: SubmissionStatus;
  adminFeedback: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PlatformSettings {
  autoApproveNewUsers: boolean;
  platformAnnouncement: string;
  updatedAt?: unknown;
}

export interface CatalogSeedMeta {
  seeded: boolean;
  trackCount: number;
  taskCount: number;
  seededAt?: unknown;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}
