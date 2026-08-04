import React from 'react';
import { useProgressStore } from '../stores/useProgressStore';
import { useUserStore } from '../stores/useUserStore';
import { useCurriculumStore } from '../stores/useCurriculumStore';
import { TrafficLightGrid } from '../components/telemetry/TrafficLightGrid';
import { Trophy, Award, LineChart, CheckCircle2, Zap, Flame } from 'lucide-react';

export const ProgressView: React.FC = () => {
  const { sessionHistory, achievements, getOverallProgressPercent } = useProgressStore();
  const { user } = useUserStore();
  const { modules } = useCurriculumStore();

  const totalSessions = modules.reduce((acc, m) => acc + m.sessions.length, 0);
  const completedCount = user.completedSessions.length;
  const overallProgress = getOverallProgressPercent(completedCount, totalSessions);

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black font-mono text-white tracking-tight uppercase">
          PERFORMANCE <span className="text-primary font-mono">ANALYTICS & PROGRESS</span>
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Detailed telemetry statistics, traffic light distribution, and curriculum milestones
        </p>
      </div>

      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-elevated/80 p-5 rounded-2xl border border-border/80 space-y-2">
          <div className="flex items-center justify-between text-text-muted font-mono text-xs">
            <span>OVERALL PROGRESS</span>
            <LineChart className="w-4 h-4 text-primary" />
          </div>
          <div className="text-3xl font-black font-mono text-white">{overallProgress}%</div>
          <div className="w-full bg-background h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>

        <div className="bg-surface-elevated/80 p-5 rounded-2xl border border-border/80 space-y-2">
          <div className="flex items-center justify-between text-text-muted font-mono text-xs">
            <span>SESSIONS COMPLETED</span>
            <CheckCircle2 className="w-4 h-4 text-traffic-green" />
          </div>
          <div className="text-3xl font-black font-mono text-white">
            {completedCount} <span className="text-xs text-text-muted font-normal">/ {totalSessions}</span>
          </div>
          <div className="text-xs text-text-secondary">Across 16 Skip Barber Modules</div>
        </div>

        <div className="bg-surface-elevated/80 p-5 rounded-2xl border border-border/80 space-y-2">
          <div className="flex items-center justify-between text-text-muted font-mono text-xs">
            <span>PRACTICE STREAK</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-black font-mono text-amber-400">{user.streakDays} DAYS</div>
          <div className="text-xs text-text-secondary">Consistent Practice Drive</div>
        </div>

        <div className="bg-surface-elevated/80 p-5 rounded-2xl border border-border/80 space-y-2">
          <div className="flex items-center justify-between text-text-muted font-mono text-xs">
            <span>ACHIEVEMENTS</span>
            <Trophy className="w-4 h-4 text-yellow-400" />
          </div>
          <div className="text-3xl font-black font-mono text-white">
            {achievements.filter((a) => a.unlockedAt).length} <span className="text-xs text-text-muted font-normal">/ {achievements.length}</span>
          </div>
          <div className="text-xs text-text-secondary">Badges Unlocked</div>
        </div>
      </div>

      {/* Session History & Traffic Light Analysis */}
      <div className="bg-surface-elevated/80 border border-border/80 rounded-3xl p-6 space-y-6 shadow-2xl">
        <h2 className="text-xl font-black font-mono text-white uppercase tracking-wider flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" /> DRIVING SESSION PERFORMANCE LOG
        </h2>

        <div className="space-y-4">
          {sessionHistory.map((res, i) => (
            <div key={i} className="bg-background/80 p-5 rounded-2xl border border-border/60 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/40 pb-3">
                <div>
                  <span className="text-base font-bold font-mono text-white">Session {res.sessionId}</span>
                  <span className="text-xs text-text-muted ml-3 font-mono">
                    {new Date(res.completedAt).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-text-secondary">BEST LAP: <strong className="text-white">{res.bestLapTime}s</strong></span>
                  <span className="text-text-secondary">LAPS: <strong className="text-white">{res.lapsCompleted}</strong></span>
                  <span className="px-3 py-1 rounded-full bg-traffic-green/20 text-traffic-green font-bold border border-traffic-green/40">
                    SCORE {res.scorePercent}%
                  </span>
                </div>
              </div>

              <TrafficLightGrid metrics={res.metrics} />
            </div>
          ))}
        </div>
      </div>

      {/* Achievements Gallery */}
      <div className="bg-surface-elevated/80 border border-border/80 rounded-3xl p-6 space-y-6 shadow-2xl">
        <h2 className="text-xl font-black font-mono text-white uppercase tracking-wider flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-400" /> APEX MILESTONES & ACHIEVEMENTS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((ach) => {
            const isUnlocked = Boolean(ach.unlockedAt);
            return (
              <div
                key={ach.id}
                className={`p-4 rounded-2xl border flex items-start gap-3.5 transition-all ${
                  isUnlocked
                    ? 'bg-surface/90 border-yellow-500/40'
                    : 'bg-background/50 border-border/40 opacity-50'
                }`}
              >
                <div className="text-3xl p-2 rounded-xl bg-background border border-border/50 shrink-0">
                  {ach.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-mono">{ach.title}</h4>
                  <p className="text-xs text-text-secondary mt-0.5">{ach.description}</p>
                  {isUnlocked && (
                    <span className="text-[10px] font-mono text-yellow-400 mt-2 block font-semibold">
                      Unlocked on {ach.unlockedAt}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
