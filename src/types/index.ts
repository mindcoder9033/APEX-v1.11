export type TrafficLightStatus = 'green' | 'yellow' | 'red';

export interface TrafficLightMetrics {
  apexSpeed: TrafficLightStatus;
  exitSpeed: TrafficLightStatus;
  brakingPoint: TrafficLightStatus;
  smoothness: TrafficLightStatus;
}

export interface TelemetryData {
  timestamp: number;
  speed: number; // MPH
  rpm: number;
  gear: number; // 0=N, -1=R, 1..6
  throttle: number; // 0..100
  brake: number; // 0..100
  clutch: number; // 0..100
  steerAngle: number; // -180..180 degrees
  posX: number;
  posY: number;
  posZ: number;
  lapTime: number; // Seconds
  currentLap: number;
}

export interface TheorySection {
  title: string;
  content: string;
  bulletPoints?: string[];
  tableData?: { headers: string[]; rows: string[][] };
  diagramCode?: string;
}

export interface SessionQuote {
  quote: string;
  author: string;
}

export interface QuizQuestion {
  id: number;
  section: 'A' | 'B' | 'C';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface LapChartCorner {
  cornerName: string;
  brakePoint: string;
  turnIn: string;
  apex: string;
  trackOut: string;
  suggestedGear: string;
}

export interface Session {
  id: string;
  moduleId: number;
  sessionNumber: string; // e.g. "1.1"
  title: string;
  objective: string;
  car: string;
  track: string;
  durationMinutes: number;
  isTheory?: boolean;
  keyActivity: string;
  targetApexSpeed?: number;
  targetExitSpeed?: number;
  passingCriteria: string;
  // Detailed Module Specs
  quotes?: SessionQuote[];
  theorySections?: TheorySection[];
  keyTakeaways?: { takeaway: string; details: string }[];
  debriefQuestions?: string[];
  exerciseInstructions?: string[];
  quizQuestions?: QuizQuestion[];
  lapChartTemplate?: LapChartCorner[];
}

export interface Module {
  id: number;
  title: string;
  bookChapter: string;
  durationDays: number;
  sessionCount: number;
  focus: string;
  recommendedCars: string[];
  sessions: Session[];
  learningObjectives: string[];
  successCriteria?: { criterion: string; requirement: string }[];
  phases?: { phase: string; title: string; sessions: string[]; days: string }[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  skillLevel: string;
  hardware: string;
  game: string;
  joinedDate: string;
  completedSessions: string[];
  currentModuleId: number;
  currentSessionId: string;
  streakDays: number;
  quizScores?: Record<string, number>;
  lapCharts?: Record<string, LapChartCorner[]>;
  selfReflections?: Record<string, { rating: number; text: string }[]>;
}

export interface HardwareConfig {
  wheelModel: string;
  isXboxCompatible: boolean;
  udpPort: number;
  forzaIpAddress: string;
  isConfigured: boolean;
  forceFeedbackGain: number;
  steeringLockDegrees: number;
  brakeLinearity: number;
}

export interface CoachingCue {
  id: string;
  timestamp: number;
  text: string;
  category: 'line' | 'braking' | 'throttle' | 'control' | 'general';
  severity: 'info' | 'warning' | 'success';
}

export interface SessionResult {
  sessionId: string;
  completedAt: string;
  durationSeconds: number;
  lapsCompleted: number;
  bestLapTime: number; // Seconds
  avgLapTime: number;
  metrics: TrafficLightMetrics;
  scorePercent: number;
  passed: boolean;
}

