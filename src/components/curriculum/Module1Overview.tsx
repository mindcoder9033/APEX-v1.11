import React, { useState } from 'react';
import { Layers, CheckCircle2, Award, Calculator } from 'lucide-react';
import { Module } from '../../types';

interface Module1OverviewProps {
  module: Module;
  completedSessions: string[];
}

export const Module1Overview: React.FC<Module1OverviewProps> = ({ module, completedSessions }) => {
  // Speed vs Radius interactive calculator state
  const [radiusFt, setRadiusFt] = useState<number>(195);
  const [corneringG, setCorneringG] = useState<number>(1.0);

  // Speed = sqrt(15 * G * Radius)
  const maxSpeedMph = Math.sqrt(15 * corneringG * radiusFt);

  const calculateSessionProgress = (sessions: string[]) => {
    const completed = sessions.filter((id) => completedSessions.includes(id)).length;
    return Math.round((completed / sessions.length) * 100);
  };

  return (
    <div className="space-y-6">
      {/* 3-Phase Roadmap Banner */}
      <div className="bg-surface/90 border border-border/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-black font-mono text-white uppercase tracking-wider">
              3-PHASE METHODOLOGY (30 DAYS / 12 SESSIONS)
            </h3>
          </div>
          <span className="text-xs font-mono text-text-muted bg-background/80 px-3 py-1 rounded-full border border-border/50">
            Book Chapter: "Going Faster!" Ch. 1
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {module.phases?.map((phase, idx) => {
            const pct = calculateSessionProgress(phase.sessions);
            return (
              <div
                key={idx}
                className="bg-background/80 border border-border/60 rounded-2xl p-5 space-y-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-primary/20 text-primary font-bold border border-primary/30">
                    {phase.phase}
                  </span>
                  <span className="text-text-muted">{phase.days}</span>
                </div>

                <div>
                  <h4 className="text-base font-bold font-mono text-white">{phase.title}</h4>
                  <p className="text-xs text-text-secondary mt-1">
                    Sessions: {phase.sessions.join(', ')}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="space-y-1 pt-2 border-t border-border/40">
                  <div className="flex justify-between text-[10px] font-mono text-text-muted">
                    <span>PROGRESS</span>
                    <span className="font-bold text-white">{pct}%</span>
                  </div>
                  <div className="w-full bg-surface h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-traffic-green h-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Success Criteria & Interactive Speed/Radius Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Module Success Criteria */}
        <div className="bg-surface/90 border border-border/80 rounded-3xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-traffic-green" />
            <h3 className="text-base font-black font-mono text-white uppercase tracking-wider">
              MODULE 1 SUCCESS CRITERIA
            </h3>
          </div>

          <div className="space-y-2.5">
            {module.successCriteria?.map((crit, idx) => (
              <div
                key={idx}
                className="bg-background/70 p-3.5 rounded-xl border border-border/50 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-mono font-bold text-white block">{crit.criterion}</span>
                  <span className="text-text-secondary text-[11px]">{crit.requirement}</span>
                </div>
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 ${
                    completedSessions.length >= 12
                      ? 'text-traffic-green'
                      : 'text-text-muted/40'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Speed vs Radius Formula Tool */}
        <div className="bg-gradient-to-br from-surface-elevated to-surface border border-primary/40 rounded-3xl p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-primary" />
              <h3 className="text-base font-black font-mono text-white uppercase tracking-wider">
                RADIUS-SPEED PHYSICS LAB
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded bg-primary/20 text-primary font-mono text-[10px] font-bold">
              Formula: Speed² = 15 × G × R
            </span>
          </div>

          <p className="text-xs text-text-secondary leading-relaxed">
            Experiment with corner radius (R) and lateral G-force to see why the racing line allows higher cornering speed:
          </p>

          <div className="space-y-4 bg-background/80 p-4 rounded-2xl border border-border/60">
            {/* Radius Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-text-muted">Corner Radius (R):</span>
                <span className="font-bold text-primary">{radiusFt} Feet</span>
              </div>
              <input
                type="range"
                min="80"
                max="250"
                step="5"
                value={radiusFt}
                onChange={(e) => setRadiusFt(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-text-muted font-mono">
                <span>103ft (Inside)</span>
                <span>130ft (Outside)</span>
                <span>195ft (Racing Line)</span>
              </div>
            </div>

            {/* Lateral G Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-text-muted">Lateral Grip (G):</span>
                <span className="font-bold text-traffic-green">{corneringG.toFixed(2)} G</span>
              </div>
              <input
                type="range"
                min="0.7"
                max="1.5"
                step="0.05"
                value={corneringG}
                onChange={(e) => setCorneringG(Number(e.target.value))}
                className="w-full accent-traffic-green cursor-pointer"
              />
            </div>

            {/* Calculated Output Display */}
            <div className="pt-3 border-t border-border/60 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-text-muted block uppercase">
                  MAX POTENTIAL APEX SPEED
                </span>
                <span className="text-2xl font-black font-mono text-white">
                  {maxSpeedMph.toFixed(1)} <span className="text-sm font-normal text-primary">MPH</span>
                </span>
              </div>
              <div className="text-right text-[11px] font-mono text-text-secondary">
                <span>{radiusFt <= 110 ? 'Inside Line (Tight)' : radiusFt >= 180 ? 'Racing Line (Optimal)' : 'Mid-Line'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
