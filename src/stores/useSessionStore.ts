import { create } from 'zustand';
import { Session, TelemetryData, TrafficLightMetrics, CoachingCue, SessionResult } from '../types';
import { telemetryEngine } from '../services/telemetryEngine';
import { audioCoach } from '../services/audioCoaching';

interface SessionState {
  activeSession: Session | null;
  isDrivingModeActive: boolean;
  telemetry: TelemetryData | null;
  metrics: TrafficLightMetrics;
  coachingCues: CoachingCue[];
  sessionStartTime: number | null;
  elapsedSeconds: number;
  lastResult: SessionResult | null;

  startDrivingSession: (session: Session) => void;
  endDrivingSession: () => SessionResult | null;
  updateTelemetry: (data: TelemetryData) => void;
  updateMetrics: (metrics: TrafficLightMetrics) => void;
  addCoachingCue: (cue: CoachingCue) => void;
  tickElapsed: () => void;
}

const defaultMetrics: TrafficLightMetrics = {
  apexSpeed: 'green',
  exitSpeed: 'yellow',
  brakingPoint: 'green',
  smoothness: 'green',
};

export const useSessionStore = create<SessionState>((set, get) => ({
  activeSession: null,
  isDrivingModeActive: false,
  telemetry: null,
  metrics: defaultMetrics,
  coachingCues: [],
  sessionStartTime: null,
  elapsedSeconds: 0,
  lastResult: null,

  startDrivingSession: (session) => {
    telemetryEngine.setActiveSession(session);
    telemetryEngine.setListener({
      onTelemetryUpdate: (data) => get().updateTelemetry(data),
      onMetricsUpdate: (metrics) => get().updateMetrics(metrics),
      onCoachingCue: (cue) => get().addCoachingCue(cue),
    });

    telemetryEngine.startSimulation();
    audioCoach.speak(`Starting session ${session.sessionNumber}: ${session.title}. Target car: ${session.car}. Focus on your objectives.`, true);

    set({
      activeSession: session,
      isDrivingModeActive: true,
      sessionStartTime: Date.now(),
      elapsedSeconds: 0,
      coachingCues: [],
      metrics: defaultMetrics,
    });
  },

  endDrivingSession: () => {
    const { activeSession, elapsedSeconds, metrics, telemetry } = get();
    telemetryEngine.stopSimulation();

    if (!activeSession) {
      set({ isDrivingModeActive: false, activeSession: null });
      return null;
    }

    const greenCount = Object.values(metrics).filter((v) => v === 'green').length;
    const passed = greenCount >= 3;
    const scorePercent = Math.round((greenCount / 4) * 100);

    const result: SessionResult = {
      sessionId: activeSession.id,
      completedAt: new Date().toISOString(),
      durationSeconds: elapsedSeconds,
      lapsCompleted: telemetry?.currentLap || 5,
      bestLapTime: 82.4,
      avgLapTime: 84.1,
      metrics,
      scorePercent,
      passed,
    };

    audioCoach.speak(passed ? `Session finished! Excellent drive. You passed with ${scorePercent} percent score.` : `Session ended. Good effort, review your telemetry and try again.`);

    set({
      isDrivingModeActive: false,
      activeSession: null,
      lastResult: result,
    });

    return result;
  },

  updateTelemetry: (data) => set({ telemetry: data }),
  updateMetrics: (metrics) => set({ metrics }),
  addCoachingCue: (cue) =>
    set((state) => ({
      coachingCues: [cue, ...state.coachingCues].slice(0, 10),
    })),
  tickElapsed: () =>
    set((state) => ({
      elapsedSeconds: state.elapsedSeconds + 1,
    })),
}));
