import React from 'react';
import { TelemetryData } from '../../types';

interface TelemetryDisplayProps {
  data: TelemetryData | null;
  compact?: boolean;
}

export const TelemetryDisplay: React.FC<TelemetryDisplayProps> = ({ data, compact = false }) => {
  if (!data) {
    return (
      <div className="bg-surface-elevated/50 p-4 rounded-xl border border-border text-center text-text-muted text-xs font-mono">
        Telemetry Stream Standby...
      </div>
    );
  }

  const formatLapTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainder = (sec % 60).toFixed(2);
    return `${mins}:${remainder.padStart(5, '0')}`;
  };

  if (compact) {
    return (
      <div className="bg-surface/90 p-3 rounded-xl border border-border/80 space-y-2">
        <div className="flex items-center justify-between font-mono">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{data.speed}</span>
            <span className="text-[10px] text-text-muted">MPH</span>
          </div>

          <div className="px-2.5 py-0.5 rounded bg-primary/20 text-primary font-bold text-lg border border-primary/40">
            G {data.gear === 0 ? 'N' : data.gear === -1 ? 'R' : data.gear}
          </div>

          <div className="text-right">
            <div className="text-xs text-text-secondary">{data.rpm} RPM</div>
            <div className="text-[10px] text-text-muted">Lap {data.currentLap}</div>
          </div>
        </div>

        {/* Pedal bars */}
        <div className="space-y-1 pt-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-traffic-green w-4">TH</span>
            <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-traffic-green transition-all duration-75" style={{ width: `${data.throttle}%` }} />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-traffic-red w-4">BR</span>
            <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-traffic-red transition-all duration-75" style={{ width: `${data.brake}%` }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-elevated/80 p-5 rounded-2xl border border-border/80 space-y-4 shadow-xl">
      {/* Top telemetry header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-traffic-green animate-ping" />
          <span className="text-xs font-mono font-bold tracking-widest text-text-secondary uppercase">
            LIVE TELEMETRY (FORZA UDP / SIM)
          </span>
        </div>
        <div className="text-xs font-mono font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/30">
          Lap {data.currentLap} • {formatLapTime(data.lapTime)}
        </div>
      </div>

      {/* Main Gauges Grid */}
      <div className="grid grid-cols-3 gap-4 text-center font-mono">
        {/* Speed */}
        <div className="bg-background/80 p-3.5 rounded-xl border border-border/60 flex flex-col items-center">
          <span className="text-[11px] text-text-muted uppercase tracking-wider mb-1">SPEED</span>
          <span className="text-4xl font-black text-white tracking-tight text-glow">{data.speed}</span>
          <span className="text-[10px] text-text-secondary mt-0.5">MPH</span>
        </div>

        {/* Gear */}
        <div className="bg-background/80 p-3.5 rounded-xl border border-primary/40 flex flex-col items-center justify-center">
          <span className="text-[11px] text-primary uppercase tracking-wider mb-1">GEAR</span>
          <span className="text-4xl font-black text-primary">
            {data.gear === 0 ? 'N' : data.gear === -1 ? 'R' : data.gear}
          </span>
          <span className="text-[10px] text-text-muted mt-0.5">MANUAL</span>
        </div>

        {/* RPM */}
        <div className="bg-background/80 p-3.5 rounded-xl border border-border/60 flex flex-col items-center">
          <span className="text-[11px] text-text-muted uppercase tracking-wider mb-1">RPM</span>
          <span className="text-3xl font-black text-text-primary">{data.rpm}</span>
          <span className="text-[10px] text-text-secondary mt-0.5">ENGINE</span>
        </div>
      </div>

      {/* Inputs Visualization: Throttle, Brake, Steering */}
      <div className="space-y-3 pt-2">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-traffic-green font-bold">THROTTLE</span>
            <span className="text-text-secondary">{data.throttle}%</span>
          </div>
          <div className="h-2.5 bg-background rounded-full overflow-hidden border border-border/40">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-traffic-green transition-all duration-75 shadow-glow-green"
              style={{ width: `${data.throttle}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-traffic-red font-bold">BRAKE</span>
            <span className="text-text-secondary">{data.brake}%</span>
          </div>
          <div className="h-2.5 bg-background rounded-full overflow-hidden border border-border/40">
            <div
              className="h-full bg-gradient-to-r from-red-700 to-traffic-red transition-all duration-75"
              style={{ width: `${data.brake}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-mono text-text-secondary pt-1">
          <span>STEERING ANGLE</span>
          <span className="font-bold text-white">{data.steerAngle}°</span>
        </div>
      </div>
    </div>
  );
};
