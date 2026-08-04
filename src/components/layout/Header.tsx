import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Gauge, BookOpen, LineChart, Settings, Award } from 'lucide-react';
import { useUserStore } from '../../stores/useUserStore';
import { useCurriculumStore } from '../../stores/useCurriculumStore';
import { useProgressStore } from '../../stores/useProgressStore';
import { ProgressIndicator } from './ProgressIndicator';

export const Header: React.FC = () => {
  const location = useLocation();
  const { user } = useUserStore();
  const { modules } = useCurriculumStore();
  const { getOverallProgressPercent } = useProgressStore();

  const totalSessions = modules.reduce((acc, m) => acc + m.sessions.length, 0);
  const completedCount = user.completedSessions.length;
  const progressPercent = getOverallProgressPercent(completedCount, totalSessions);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md border-b border-border/80 h-16 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Brand / Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-mono font-black tracking-tighter shadow-glow-red group-hover:scale-105 transition-transform">
            APX
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-wider text-text-primary uppercase group-hover:text-primary transition-colors font-mono">
              APEX
            </span>
            <span className="text-[10px] font-medium tracking-widest text-text-muted uppercase">
              Simracing Coach
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-surface-elevated/60 p-1.5 rounded-xl border border-border/60">
          <Link
            to="/"
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              isActive('/') ? 'bg-primary text-white shadow-glow-red font-semibold' : 'text-text-secondary hover:text-text-primary hover:bg-surface-highlight'
            }`}
          >
            <Gauge className="w-4 h-4" />
            Dashboard
          </Link>
          <Link
            to="/curriculum"
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              isActive('/curriculum') ? 'bg-primary text-white shadow-glow-red font-semibold' : 'text-text-secondary hover:text-text-primary hover:bg-surface-highlight'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Curriculum
          </Link>
          <Link
            to="/progress"
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              isActive('/progress') ? 'bg-primary text-white shadow-glow-red font-semibold' : 'text-text-secondary hover:text-text-primary hover:bg-surface-highlight'
            }`}
          >
            <LineChart className="w-4 h-4" />
            Analytics
          </Link>
          <Link
            to="/hardware"
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              isActive('/hardware') ? 'bg-primary text-white shadow-glow-red font-semibold' : 'text-text-secondary hover:text-text-primary hover:bg-surface-highlight'
            }`}
          >
            <Settings className="w-4 h-4" />
            Wheel Setup
          </Link>
        </nav>

        {/* Header Right: Global Progress + Profile */}
        <div className="flex items-center gap-4">
          <ProgressIndicator progressPercent={progressPercent} />

          <Link
            to="/profile"
            className="flex items-center gap-2.5 p-1.5 pl-2 rounded-xl bg-surface-elevated/70 border border-border/70 hover:border-primary/50 transition-all group"
          >
            <div className="w-7 h-7 rounded-lg bg-surface-highlight flex items-center justify-center text-sm">
              {user.avatar}
            </div>
            <span className="hidden lg:inline text-xs font-semibold text-text-primary group-hover:text-primary transition-colors">
              {user.name}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};
