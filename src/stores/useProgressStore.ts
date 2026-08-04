import { create } from 'zustand';
import { SessionResult } from '../types';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
}

interface ProgressState {
  sessionHistory: SessionResult[];
  achievements: Achievement[];
  addSessionResult: (result: SessionResult) => void;
  getOverallProgressPercent: (completedCount: number, totalCount: number) => number;
}

const defaultAchievements: Achievement[] = [
  { id: 'ach-1', title: 'First Wheel Turn', description: 'Complete Hardware Setup Wizard', icon: '⚙️', unlockedAt: '2026-08-01' },
  { id: 'ach-2', title: 'Plan of Attack', description: 'Complete Module 1: A Plan of Attack', icon: '🏁', unlockedAt: '2026-08-03' },
  { id: 'ach-3', title: 'Apex Hunter', description: 'Achieve 5 Green Apex Speed indicators in a row', icon: '🎯', unlockedAt: '2026-08-04' },
  { id: 'ach-4', title: 'Smooth Operator', description: 'Maintain throttle smoothness above 85%', icon: '🧈', unlockedAt: null },
  { id: 'ach-5', title: 'Rain Master', description: 'Complete a session in wet rain conditions', icon: '🌧️', unlockedAt: null },
  { id: 'ach-6', title: 'Heel-Toe Hero', description: 'Perform 10 perfect heel-toe downshifts', icon: '👟', unlockedAt: null },
];

export const useProgressStore = create<ProgressState>((set) => ({
  sessionHistory: [
    {
      sessionId: '2.5',
      completedAt: '2026-08-04T10:15:00Z',
      durationSeconds: 2700,
      lapsCompleted: 12,
      bestLapTime: 83.1,
      avgLapTime: 84.5,
      metrics: { apexSpeed: 'green', exitSpeed: 'yellow', brakingPoint: 'green', smoothness: 'green' },
      scorePercent: 90,
      passed: true,
    },
    {
      sessionId: '2.4',
      completedAt: '2026-08-03T16:20:00Z',
      durationSeconds: 2650,
      lapsCompleted: 11,
      bestLapTime: 84.0,
      avgLapTime: 85.2,
      metrics: { apexSpeed: 'green', exitSpeed: 'green', brakingPoint: 'yellow', smoothness: 'green' },
      scorePercent: 88,
      passed: true,
    },
  ],
  achievements: defaultAchievements,
  addSessionResult: (result) =>
    set((state) => ({
      sessionHistory: [result, ...state.sessionHistory],
    })),
  getOverallProgressPercent: (completedCount, totalCount) => {
    if (totalCount === 0) return 0;
    return Math.min(100, Math.round((completedCount / totalCount) * 100));
  },
}));
