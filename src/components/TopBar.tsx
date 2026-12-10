import { LogOut, Terminal } from 'lucide-react';
import type { UserProfile, ViewMode } from '../types/dotrack';

interface TopBarProps {
  activeView: ViewMode;
  userProfile: UserProfile | null;
  isSignedIn: boolean;
  isAdmin: boolean;
  onNavigate: (view: ViewMode) => void;
  onScrollToTracks: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

export function TopBar({
  activeView,
  userProfile,
  isSignedIn,
  isAdmin,
  onNavigate,
  onScrollToTracks,
  onOpenAuth,
  onSignOut,
}: TopBarProps) {
  const firstName = userProfile?.fullName?.split(' ')[0] || 'Account';

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#05070D]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-[#0C111E] border border-cyan-400/35 flex items-center justify-center text-cyan-400">
            <Terminal className="w-4 h-4" />
          </span>
          <span className="font-display font-extrabold text-lg tracking-tight text-white">
            DoTrack
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className={`whitespace-nowrap shrink-0 transition-colors ${
              activeView === 'landing' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={onScrollToTracks}
            className="whitespace-nowrap shrink-0 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            Tracks
          </button>
          {isSignedIn && (
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                activeView === 'dashboard' || activeView === 'workspace'
                  ? 'text-cyan-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Dashboard
            </button>
          )}
          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                activeView === 'admin' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              Admin
            </button>
          )}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-2 shrink-0">
          {isSignedIn ? (
            <>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className={`md:hidden px-3 py-2 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    activeView === 'admin'
                      ? 'bg-cyan-400 text-[#05070D] border-cyan-400'
                      : 'bg-cyan-400/10 border-cyan-400/35 text-cyan-300'
                  }`}
                >
                  Admin
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="px-4 py-2 rounded-xl bg-[#0C111E] border border-white/15 hover:border-cyan-400/50 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
              >
                {firstName}
              </button>
              <button
                type="button"
                onClick={onSignOut}
                aria-label="Sign out"
                title="Sign out"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-white/10 transition-colors shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              Sign In / Join
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
