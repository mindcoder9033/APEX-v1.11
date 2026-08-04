import React, { useState, useEffect } from 'react';
import { useSessionStore } from '../../stores/useSessionStore';
import { useUserStore } from '../../stores/useUserStore';
import { TrafficLightGrid } from '../telemetry/TrafficLightGrid';
import { TelemetryDisplay } from '../telemetry/TelemetryDisplay';
import { audioCoach } from '../../services/audioCoaching';
import { StopCircle, ChevronDown, ChevronUp, Volume2, VolumeX, Radio, Sparkles } from 'lucide-react';

export const SessionOverlay: React.FC = () => {
  const {
    activeSession,
    isDrivingModeActive,
    telemetry,
    metrics,
    coachingCues,
    elapsedSeconds,
    tickElapsed,
    endDrivingSession,
  } = useSessionStore();

  const { completeSession } = useUserStore();

  const [isExpanded, setIsExpanded] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!isDrivingModeActive) return;
    const timer = setInterval(() => {
      tickElapsed();
    }, 1000);
    return () => clearInterval(timer);
  }, [isDrivingModeActive, tickElapsed]);

  if (!isDrivingModeActive || !activeSession) return null;

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainder = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    audioCoach.setMute(next);
  };

  const handleFinish = () => {
    completeSession(activeSession.id);
    endDrivingSession();
  };

  return (
    <div className={`fixed z-50 transition-all duration-300 ${
      isExpanded ? 'bottom-4 right-4 left-4 sm:left-auto sm:w-96' : 'bottom-4 right-4 w-72'
    }`}>
      <div className="bg-surface/95 backdrop-blur-xl border-2 border-primary/60 rounded-2xl shadow-2xl overflow-hidden glass-panel">
        {/* HUD Top Bar */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between px-4 py-3 bg-surface-highlight/80 border-b border-border/60 cursor-pointer select-none"
        >
          <div className="flex items-center gap-2 font-mono">
            <Radio className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-black text-white uppercase tracking-wider">
              DRIVING HUD • {activeSession.sessionNumber}
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="font-bold text-text-primary bg-background px-2 py-0.5 rounded border border-border/60">
              {formatTimer(elapsedSeconds)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleMute();
              }}
              className="text-text-secondary hover:text-white transition-colors"
              title={isMuted ? 'Unmute Audio Coach' : 'Mute Audio Coach'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-traffic-red" /> : <Volume2 className="w-4 h-4 text-traffic-green" />}
            </button>
            <button className="text-text-secondary hover:text-white">
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* HUD Content Area when Expanded */}
        {isExpanded && (
          <div className="p-4 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Session Objectives */}
            <div className="bg-background/80 p-3 rounded-xl border border-border/50">
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">OBJECTIVE</div>
              <div className="text-xs font-semibold text-text-primary mt-0.5">{activeSession.objective}</div>
            </div>

            {/* Live Telemetry Display */}
            <TelemetryDisplay data={telemetry} compact />

            {/* Traffic Light Grid */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">TRAFFIC LIGHT METRICS</div>
              <TrafficLightGrid metrics={metrics} compact />
            </div>

            {/* Latest Coaching Cue Alert */}
            {coachingCues.length > 0 && (
              <div className="bg-primary/10 border border-primary/40 p-3 rounded-xl flex items-start gap-2.5 shadow-glow-red animate-fade-in">
                <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-mono font-bold text-primary uppercase">INSTRUCTOR VOICE CUE</div>
                  <div className="text-xs font-medium text-text-primary mt-0.5 leading-snug">
                    "{coachingCues[0].text}"
                  </div>
                </div>
              </div>
            )}

            {/* End Session Button */}
            <button
              onClick={handleFinish}
              className="w-full py-3 rounded-xl bg-traffic-red/90 hover:bg-traffic-red text-white font-mono font-bold text-xs tracking-wider uppercase transition-all shadow-glow-red flex items-center justify-center gap-2 cursor-pointer"
            >
              <StopCircle className="w-4 h-4" /> END & COMPLETE SESSION
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
