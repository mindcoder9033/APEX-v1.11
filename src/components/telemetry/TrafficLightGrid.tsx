import React from 'react';
import { TrafficLightMetrics, TrafficLightStatus } from '../../types';

interface TrafficLightGridProps {
  metrics: TrafficLightMetrics;
  compact?: boolean;
}

export const TrafficLightGrid: React.FC<TrafficLightGridProps> = ({ metrics, compact = false }) => {
  const getStatusDetails = (status: TrafficLightStatus) => {
    switch (status) {
      case 'green':
        return { color: 'bg-traffic-green text-black', glow: 'traffic-light-green', label: 'OPTIMAL' };
      case 'yellow':
        return { color: 'bg-traffic-yellow text-black', glow: 'traffic-light-yellow', label: 'CAUTION' };
      case 'red':
        return { color: 'bg-traffic-red text-white', glow: 'traffic-light-red', label: 'NEEDS WORK' };
      default:
        return { color: 'bg-gray-600 text-white', glow: '', label: 'N/A' };
    }
  };

  const items = [
    { key: 'apexSpeed', label: 'Apex Speed', status: metrics.apexSpeed, target: '42+ MPH' },
    { key: 'exitSpeed', label: 'Exit Speed', status: metrics.exitSpeed, target: '62+ MPH' },
    { key: 'brakingPoint', label: 'Brake Point', status: metrics.brakingPoint, target: 'Consistent' },
    { key: 'smoothness', label: 'Smoothness', status: metrics.smoothness, target: 'Target > 80%' },
  ];

  if (compact) {
    return (
      <div className="grid grid-cols-2 gap-2">
        {items.map(({ label, status }) => {
          const detail = getStatusDetails(status);
          return (
            <div key={label} className="bg-surface/80 p-2 rounded-lg border border-border/50 flex items-center justify-between">
              <span className="text-[11px] font-medium text-text-secondary">{label}</span>
              <div className={`w-3 h-3 rounded-full ${detail.color} ${detail.glow}`} />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {items.map(({ label, status, target }) => {
        const detail = getStatusDetails(status);
        return (
          <div
            key={label}
            className="bg-surface-elevated/70 p-3.5 rounded-xl border border-border/70 flex flex-col justify-between space-y-2 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">{label}</span>
              <div className={`w-3.5 h-3.5 rounded-full ${detail.color} ${detail.glow} animate-pulse`} />
            </div>

            <div className="flex items-baseline justify-between pt-1">
              <span className="text-sm font-black tracking-wide font-mono uppercase text-text-primary">{detail.label}</span>
              <span className="text-[10px] text-text-muted">{target}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
