import {
  BarChart3,
  BrainCircuit,
  BugOff,
  Code2,
  Cpu,
  Server,
  ShieldAlert,
  Sword,
} from 'lucide-react';
import type { TrackColor } from '../types/dotrack';

export function TrackIcon({ icon, className = 'w-5 h-5' }: { icon?: string; className?: string }) {
  switch (icon) {
    case 'bar-chart-3':
      return <BarChart3 className={className} />;
    case 'brain-circuit':
      return <BrainCircuit className={className} />;
    case 'sword':
      return <Sword className={className} />;
    case 'shield-alert':
      return <ShieldAlert className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'bug-off':
      return <BugOff className={className} />;
    default:
      return <Code2 className={className} />;
  }
}

export function getTrackAccentStyles(color: TrackColor) {
  const map: Record<TrackColor, { iconBox: string; accentText: string }> = {
    cyan: {
      iconBox: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/25',
      accentText: 'text-cyan-400',
    },
    indigo: {
      iconBox: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/25',
      accentText: 'text-indigo-400',
    },
    emerald: {
      iconBox: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
      accentText: 'text-emerald-400',
    },
    rose: {
      iconBox: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
      accentText: 'text-rose-400',
    },
    amber: {
      iconBox: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
      accentText: 'text-amber-400',
    },
  };
  return map[color] || map.cyan;
}
