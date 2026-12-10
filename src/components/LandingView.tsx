import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, Eye, Lock, Search } from 'lucide-react';
import type { TaskItem, Track, UserProfile } from '../types/dotrack';
import { getTrackAccentStyles, TrackIcon } from './TrackIcon';

interface LandingViewProps {
  tracks: Track[];
  tasks: TaskItem[];
  loadingCatalog: boolean;
  announcement: string;
  userProfile: UserProfile | null;
  onOpenAuth: (preferredTrackId?: string) => void;
  onOpenWorkspace: (trackId: string) => void;
  onPreviewSampleBrief: (task: TaskItem) => void;
}

export function LandingView({
  tracks,
  tasks,
  loadingCatalog,
  announcement,
  userProfile,
  onOpenAuth,
  onOpenWorkspace,
  onPreviewSampleBrief,
}: LandingViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const activeTracks = useMemo(
    () => tracks.filter((t) => t.active !== false),
    [tracks],
  );

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeTracks;
    return activeTracks.filter((track) => {
      const trackTasks = tasks.filter((tk) => tk.trackId === track.id);
      const matchesTrack =
        (track.title || '').toLowerCase().includes(q) ||
        (track.subtitle || '').toLowerCase().includes(q) ||
        (track.description || '').toLowerCase().includes(q) ||
        (track.techStack || []).some((tech) => (tech || '').toLowerCase().includes(q));
      const matchesTask = trackTasks.some((tk) => (tk.title || '').toLowerCase().includes(q));
      return matchesTrack || matchesTask;
    });
  }, [activeTracks, tasks, searchQuery]);

  const scrollToTracks = () => {
    document.getElementById('tracks-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section aria-label="DoTrack landing">
      {announcement && (
        <div className="border-b border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2.5 text-center text-xs sm:text-sm text-cyan-200">
          {announcement}
        </div>
      )}

      {/* Sculptural Hero Section */}
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 sm:px-6 relative">
        <div className="text-center max-w-6xl mx-auto w-full">
          <p className="text-xs sm:text-sm font-mono text-slate-400 tracking-wide mb-5">
            {activeTracks.length} Engineering Tracks · {tasks.length} Real-World Projects · Personal Workspaces
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2.85rem,7.8vw,6.25rem)] leading-[1.04] tracking-tight brand-hero-text select-none mb-7 px-2">
            DoTrack
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 text-balance">
            Production-grade engineering projects built on real datasets, company scenarios,
            downloadable PDF specifications, and personal progress tracking.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {userProfile ? (
              <button
                type="button"
                onClick={scrollToTracks}
                className="btn-primary px-8 py-4 rounded-2xl text-sm sm:text-base inline-flex items-center gap-2.5"
              >
                <span>Browse Tracks</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenAuth()}
                  className="btn-primary px-8 py-4 rounded-2xl text-sm sm:text-base inline-flex items-center gap-2.5"
                >
                  <span>Join Track</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={scrollToTracks}
                  className="px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-slate-200 bg-[#0C111E] border border-white/15 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                >
                  Explore Curriculum
                </button>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTracks}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg p-2"
        >
          <span className="text-xs font-mono">Explore Tracks</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Tracks Catalog Section */}
      <div
        id="tracks-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono text-cyan-400 mb-2 tabular-nums">
              {activeTracks.length} Tracks · {tasks.length} Monthly Projects
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
              Available Engineering Tracks
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="landing-track-search" className="sr-only">
              Search tracks or projects
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="landing-track-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter tracks, skills, or tasks..."
              className="cyber-input w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
            />
          </div>
        </div>

        {loadingCatalog ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="surface-card rounded-2xl p-6 h-80 animate-pulse bg-[#0C111E]/70"
              />
            ))}
          </div>
        ) : filteredTracks.length === 0 ? (
          <div className="surface-card rounded-2xl p-12 text-center">
            <p className="text-base font-semibold text-white mb-2">
              No tracks match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-slate-400 mb-5">
              Try searching for Python, Security, Node.js, ASP.NET, or QA.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-semibold text-white border border-white/10"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            data-testid="public-tracks-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredTracks.map((track) => {
              const accent = getTrackAccentStyles(track.color);
              const trackTasks = tasks.filter((t) => t.trackId === track.id);
              const sampleTask = trackTasks[0];
              const isUnlocked =
                userProfile?.status === 'approved' &&
                (userProfile.role === 'admin' || userProfile.approvedTracks.includes(track.id));

              return (
                <article
                  key={track.id}
                  className="surface-card rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${accent.iconBox}`}
                      >
                        <TrackIcon icon={track.icon} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 tabular-nums pt-1">
                        {trackTasks.length} Projects
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold tracking-tight text-white mb-1">
                      {track.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mb-3">{track.subtitle}</p>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      {track.description}
                    </p>

                    {/* Clean task preview list separated by hairline dividers */}
                    <div className="border-t border-white/[0.07] pt-4 pb-4 space-y-2">
                      {trackTasks.slice(0, 3).map((tk) => (
                        <div
                          key={tk.id}
                          className="flex items-center gap-2 text-xs text-slate-300 truncate"
                        >
                          <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          <span className="truncate">{tk.title}</span>
                        </div>
                      ))}
                      {trackTasks.length > 3 && (
                        <p className="text-xs font-mono text-slate-500 pl-5 tabular-nums">
                          +{trackTasks.length - 3} more projects in workspace
                        </p>
                      )}
                    </div>

                    <p className="text-xs font-mono text-slate-400 mb-6">
                      {track.techStack.slice(0, 5).join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                    {sampleTask ? (
                      <button
                        type="button"
                        onClick={() => onPreviewSampleBrief(sampleTask)}
                        className="text-xs font-semibold text-slate-300 hover:text-cyan-300 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Sample Brief</span>
                      </button>
                    ) : (
                      <span className="text-xs text-slate-500">Curriculum ready</span>
                    )}

                    {isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onOpenWorkspace(track.id)}
                        className="btn-primary px-4 py-2 rounded-xl text-xs whitespace-nowrap"
                      >
                        Open Workspace
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenAuth(track.id)}
                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-cyan-400 hover:text-[#05070D] text-xs font-bold text-slate-200 border border-white/10 hover:border-cyan-400 transition-colors whitespace-nowrap"
                      >
                        Start Track
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
