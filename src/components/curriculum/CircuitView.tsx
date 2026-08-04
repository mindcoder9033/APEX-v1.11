import React from 'react';
import { Module } from '../../types';
import { CheckCircle, Lock, Play } from 'lucide-react';

interface CircuitViewProps {
  modules: Module[];
  activeModuleId: number;
  completedSessionIds: string[];
  onSelectModule: (moduleId: number) => void;
}

export const CircuitView: React.FC<CircuitViewProps> = ({
  modules,
  activeModuleId,
  completedSessionIds,
  onSelectModule,
}) => {
  const isModuleCompleted = (mod: Module) => {
    return mod.sessions.every((s) => completedSessionIds.includes(s.id));
  };

  const getCompletedCount = (mod: Module) => {
    return mod.sessions.filter((s) => completedSessionIds.includes(s.id)).length;
  };

  return (
    <div className="space-y-6">
      {/* Circuit Map SVG Canvas Header */}
      <div className="relative bg-surface-elevated/70 border border-border/80 rounded-2xl p-6 overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 z-10 relative">
          <div>
            <h2 className="text-xl font-black font-mono text-white tracking-wide uppercase flex items-center gap-2">
              <span className="text-primary">🏁</span> APEX GRAND PRIX CURRICULUM CIRCUIT
            </h2>
            <p className="text-xs text-text-secondary mt-1">
              16 Championship Modules • Skip Barber "Going Faster!" Racing Method
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-traffic-green font-semibold">
              <CheckCircle className="w-4 h-4" /> Completed
            </span>
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <Play className="w-4 h-4" /> In Progress
            </span>
            <span className="flex items-center gap-1.5 text-text-muted">
              <Lock className="w-4 h-4" /> Locked
            </span>
          </div>
        </div>

        {/* 16 Module Circuit Grid / Nodes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 z-10 relative">
          {modules.map((mod) => {
            const completed = isModuleCompleted(mod);
            const count = getCompletedCount(mod);
            const isActive = mod.id === activeModuleId;
            const isUnlocked = mod.id === 0 || getCompletedCount(modules[mod.id - 1] || mod) > 0 || count > 0;

            let borderStyle = 'border-border/60 bg-surface/80 hover:border-primary/40';
            if (isActive) borderStyle = 'border-primary bg-primary/10 shadow-glow-red scale-105';
            else if (completed) borderStyle = 'border-traffic-green/60 bg-traffic-green/10';
            else if (!isUnlocked) borderStyle = 'border-border/30 opacity-60 bg-background/50';

            return (
              <button
                key={mod.id}
                onClick={() => isUnlocked && onSelectModule(mod.id)}
                disabled={!isUnlocked}
                className={`p-3 rounded-xl border text-left transition-all duration-200 group relative flex flex-col justify-between h-28 ${borderStyle}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-primary text-white' : completed ? 'bg-traffic-green text-black' : 'bg-surface-highlight text-text-secondary'
                  }`}>
                    M{mod.id}
                  </span>
                  {completed ? (
                    <CheckCircle className="w-3.5 h-3.5 text-traffic-green" />
                  ) : !isUnlocked ? (
                    <Lock className="w-3.5 h-3.5 text-text-muted" />
                  ) : (
                    <span className="text-[10px] font-mono text-text-secondary">{count}/{mod.sessions.length}</span>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-bold text-text-primary line-clamp-2 group-hover:text-primary transition-colors">
                    {mod.title}
                  </h4>
                  <p className="text-[9px] text-text-muted line-clamp-1 mt-0.5 font-mono">{mod.bookChapter}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
