import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/useUserStore';
import { useCurriculumStore } from '../stores/useCurriculumStore';
import { useSessionStore } from '../stores/useSessionStore';
import { useProgressStore } from '../stores/useProgressStore';
import { NextSessionCard } from '../components/dashboard/NextSessionCard';
import { TrafficLightGrid } from '../components/telemetry/TrafficLightGrid';
import { Trophy, Flame, Clock, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const { modules, getNextSession } = useCurriculumStore();
  const { startDrivingSession } = useSessionStore();
  const { sessionHistory, getOverallProgressPercent } = useProgressStore();

  const nextInfo = getNextSession(user.completedSessions);
  const totalSessions = modules.reduce((acc, m) => acc + m.sessions.length, 0);
  const completedCount = user.completedSessions.length;
  const overallProgress = getOverallProgressPercent(completedCount, totalSessions);

  const handleStartSession = (sess: any) => {
    startDrivingSession(sess);
    navigate(`/session/${sess.id}`);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-white font-mono tracking-tight flex items-center gap-3">
            WELCOME BACK, <span className="text-primary">{user.name.toUpperCase()}</span>
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Forza Motorsport 2023 • Moza R3 Wheel • Skip Barber Curriculum
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-surface-elevated p-3 rounded-2xl border border-border/80 flex items-center gap-3">
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500 animate-pulse" />
            <div>
              <div className="text-[10px] text-text-muted font-mono uppercase">STREAK</div>
              <div className="text-sm font-black font-mono text-white">{user.streakDays} DAYS</div>
            </div>
          </div>

          <div className="bg-surface-elevated p-3 rounded-2xl border border-border/80 flex items-center gap-3">
            <Trophy className="w-5 h-5 text-primary" />
            <div>
              <div className="text-[10px] text-text-muted font-mono uppercase">PROGRESS</div>
              <div className="text-sm font-black font-mono text-primary">{overallProgress}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Recommended Next Session Card */}
      {nextInfo ? (
        <NextSessionCard
          module={nextInfo.module}
          session={nextInfo.session}
          onStartSession={handleStartSession}
        />
      ) : (
        <div className="bg-surface-elevated p-8 rounded-3xl border border-traffic-green text-center space-y-2">
          <CheckCircle2 className="w-12 h-12 text-traffic-green mx-auto" />
          <h2 className="text-2xl font-black font-mono text-white">CURRICULUM FULLY COMPLETED!</h2>
          <p className="text-sm text-text-secondary">You have completed all 16 modules of the APEX Simracing program!</p>
        </div>
      )}

      {/* Middle Grid: Quick Stats & Recent Session History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Session Activity (2 cols) */}
        <div className="lg:col-span-2 bg-surface-elevated/70 p-6 rounded-3xl border border-border/80 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black font-mono text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" /> RECENT SESSION HISTORY
            </h3>
            <button
              onClick={() => navigate('/progress')}
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
            >
              View Full Analytics <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {sessionHistory.slice(0, 3).map((res, idx) => (
              <div key={idx} className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-traffic-green" />
                    <span className="font-mono font-bold text-sm text-white">Session {res.sessionId}</span>
                    <span className="text-xs text-text-muted">
                      {new Date(res.completedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-traffic-green/20 text-traffic-green text-xs font-mono font-bold border border-traffic-green/40">
                    SCORE {res.scorePercent}%
                  </span>
                </div>

                <TrafficLightGrid metrics={res.metrics} compact />
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Skip Barber Quick Pro Tips */}
        <div className="bg-surface-elevated/70 p-6 rounded-3xl border border-border/80 space-y-4">
          <h3 className="text-lg font-black font-mono text-white uppercase tracking-wider flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-400" /> SKIP BARBER PRO TIPS
          </h3>

          <div className="space-y-3 font-sans text-xs text-text-secondary">
            <div className="p-3.5 rounded-2xl bg-background/80 border border-border/60 space-y-1">
              <div className="font-bold text-text-primary font-mono text-xs">"Squeeze, Don't Stomp"</div>
              <p>Apply throttle like a sponge under your foot. Smooth progressive weight transfer gives rear grip.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-background/80 border border-border/60 space-y-1">
              <div className="font-bold text-text-primary font-mono text-xs">"Eyes 300ft Ahead"</div>
              <p>Look where you want the car to go, not at the nose. Your hands automatically follow your vision.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-background/80 border border-border/60 space-y-1">
              <div className="font-bold text-text-primary font-mono text-xs">"Slow In, Fast Out"</div>
              <p>Sacrifice 2 MPH on entry to gain 5 MPH down the entire main straightaway. Exit velocity wins races.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
