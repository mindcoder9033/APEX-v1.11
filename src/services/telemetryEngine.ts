import { TelemetryData, TrafficLightMetrics, CoachingCue, Session } from '../types';
import { audioCoach } from './audioCoaching';

export interface TelemetryListener {
  onTelemetryUpdate: (data: TelemetryData) => void;
  onMetricsUpdate: (metrics: TrafficLightMetrics) => void;
  onCoachingCue: (cue: CoachingCue) => void;
}

class TelemetryEngine {
  private listener: TelemetryListener | null = null;
  private isSimulating: boolean = false;
  private animationFrameId: number | null = null;

  // Simulator state variables
  private simTime: number = 0;
  private currentLap: number = 1;
  private currentLapTime: number = 0;
  private speed: number = 0;
  private gear: number = 2;
  private throttle: number = 0;
  private brake: number = 0;
  private steerAngle: number = 0;
  private rpm: number = 3000;

  // Target metrics for active session evaluation
  private activeSession: Session | null = null;

  public setListener(listener: TelemetryListener) {
    this.listener = listener;
  }

  public setActiveSession(session: Session | null) {
    this.activeSession = session;
  }

  public startSimulation() {
    if (this.isSimulating) return;
    this.isSimulating = true;
    this.simTime = Date.now();
    this.currentLap = 1;
    this.currentLapTime = 0;

    let phase = 0; // 0 = straight, 1 = braking, 2 = trail-brake/turn-in, 3 = apex/throttle squeeze, 4 = track out

    const loop = () => {
      if (!this.isSimulating) return;

      this.currentLapTime += 0.05;
      phase = (this.currentLapTime % 25) / 25; // 25s loop per simulated corner lap segment

      // Simulate physics inputs for a corner
      if (phase < 0.3) {
        // Straightaway acceleration
        this.throttle = Math.min(100, this.throttle + 8);
        this.brake = Math.max(0, this.brake - 15);
        this.speed = Math.min(95, this.speed + 1.2);
        this.gear = this.speed > 60 ? 3 : 2;
        this.steerAngle = (Math.random() - 0.5) * 2;
        this.rpm = 4000 + (this.speed % 30) * 100;
      } else if (phase < 0.45) {
        // Threshold braking zone
        this.throttle = 0;
        this.brake = 85 + Math.sin(phase * 40) * 5; // ~85% pressure
        this.speed = Math.max(38, this.speed - 3.2);
        this.gear = 2;
        this.steerAngle = Math.sin((phase - 0.3) * 10) * 15;
        this.rpm = Math.max(2500, this.rpm - 150);
      } else if (phase < 0.65) {
        // Apex & Throttle Squeeze
        this.brake = Math.max(0, this.brake - 10);
        this.throttle = Math.min(75, (phase - 0.45) * 350); // Squeeze
        this.speed = 42 + (phase - 0.45) * 40;
        this.steerAngle = -28 * Math.sin((phase - 0.45) * 12);
        this.rpm = 3800 + (phase - 0.45) * 5000;
      } else {
        // Track out
        this.brake = 0;
        this.throttle = 100;
        this.speed = Math.min(88, this.speed + 1.5);
        this.steerAngle = Math.max(0, this.steerAngle - 3);
        this.rpm = 5500 + Math.sin(phase * 20) * 400;
      }

      if (this.currentLapTime >= 84) {
        this.currentLap += 1;
        this.currentLapTime = 0;
      }

      const telemetry: TelemetryData = {
        timestamp: Date.now(),
        speed: Math.round(this.speed),
        rpm: Math.round(this.rpm),
        gear: this.gear,
        throttle: Math.round(this.throttle),
        brake: Math.round(this.brake),
        clutch: 0,
        steerAngle: Math.round(this.steerAngle),
        posX: 120 + Math.sin(phase * 6.28) * 100,
        posY: 10,
        posZ: 80 + Math.cos(phase * 6.28) * 100,
        lapTime: parseFloat(this.currentLapTime.toFixed(2)),
        currentLap: this.currentLap,
      };

      const metrics = this.evaluateMetrics(telemetry);
      this.triggerCoachingIfNeeded(telemetry, metrics, phase);

      if (this.listener) {
        this.listener.onTelemetryUpdate(telemetry);
        this.listener.onMetricsUpdate(metrics);
      }

      this.animationFrameId = requestAnimationFrame(loop);
    };

    loop();
  }

  public stopSimulation() {
    this.isSimulating = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  public evaluateMetrics(telemetry: TelemetryData): TrafficLightMetrics {
    const targetApex = this.activeSession?.targetApexSpeed || 42;
    const targetExit = this.activeSession?.targetExitSpeed || 62;

    const apexStatus = telemetry.speed >= targetApex ? 'green' : telemetry.speed >= targetApex - 5 ? 'yellow' : 'red';

    const exitStatus = telemetry.speed >= targetExit ? 'green' : telemetry.speed >= targetExit - 8 ? 'yellow' : 'red';

    const brakeStatus = telemetry.brake > 80 && telemetry.brake < 92 ? 'green' : telemetry.brake > 65 ? 'yellow' : 'green';

    const smoothnessStatus = Math.abs(telemetry.steerAngle) < 35 && telemetry.throttle < 95 ? 'green' : 'yellow';

    return {
      apexSpeed: apexStatus,
      exitSpeed: exitStatus,
      brakingPoint: brakeStatus,
      smoothness: smoothnessStatus,
    };
  }

  private triggerCoachingIfNeeded(telemetry: TelemetryData, metrics: TrafficLightMetrics, phase: number) {
    if (!this.listener) return;

    if (phase > 0.32 && phase < 0.35 && telemetry.brake > 70) {
      const cue: CoachingCue = {
        id: `cue-${Date.now()}`,
        timestamp: Date.now(),
        text: 'Brake point hit. Squeeze the pedal firmly in a straight line.',
        category: 'braking',
        severity: 'info',
      };
      this.listener.onCoachingCue(cue);
      audioCoach.speak(cue.text);
    } else if (phase > 0.48 && phase < 0.52 && telemetry.throttle > 20) {
      const cue: CoachingCue = {
        id: `cue-${Date.now()}`,
        timestamp: Date.now(),
        text: 'Squeeze the throttle gradually on exit. Feel the rear tires load.',
        category: 'throttle',
        severity: 'success',
      };
      this.listener.onCoachingCue(cue);
      audioCoach.speak(cue.text);
    } else if (metrics.apexSpeed === 'red' && phase > 0.4 && phase < 0.45) {
      const cue: CoachingCue = {
        id: `cue-${Date.now()}`,
        timestamp: Date.now(),
        text: 'Apex speed low. Carry slightly more momentum into turn-in.',
        category: 'line',
        severity: 'warning',
      };
      this.listener.onCoachingCue(cue);
      audioCoach.speak(cue.text);
    }
  }
}

export const telemetryEngine = new TelemetryEngine();
