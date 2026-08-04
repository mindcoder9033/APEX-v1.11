import React from 'react';

interface ProgressIndicatorProps {
  progressPercent: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ progressPercent }) => {
  const percentage = Math.min(Math.max(progressPercent, 0), 100);

  return (
    <div className="flex items-center gap-3" title={`${percentage}% complete`}>
      <span className="text-xs font-mono font-semibold text-text-secondary hidden sm:inline">
        {percentage}%
      </span>
      <div className="w-20 sm:w-28 h-2 bg-surface-highlight rounded-full overflow-hidden border border-border/50">
        <div
          className="h-full bg-gradient-to-r from-primary via-red-500 to-amber-500 rounded-full transition-all duration-500 ease-out shadow-glow-red"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
