import { create } from 'zustand';
import { UserProfile } from '../types';

interface UserState {
  user: UserProfile;
  updateUser: (data: Partial<UserProfile>) => void;
  completeSession: (sessionId: string) => void;
  saveQuizScore: (quizId: string, score: number) => void;
  saveLapChart: (chartId: string, corners: any[]) => void;
  saveSelfReflection: (reflectionId: string, data: any[]) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: {
    id: 'usr-001',
    name: 'Alex Racer',
    email: 'alex@apex-simracing.com',
    avatar: '🏎️',
    skillLevel: 'Beginner',
    hardware: 'Moza R3 Wheel + Pedals',
    game: 'Forza Motorsport 2023',
    joinedDate: 'August 2026',
    completedSessions: ['0.1', '0.2'],
    currentModuleId: 1,
    currentSessionId: '1.1',
    streakDays: 4,
    quizScores: {},
    lapCharts: {},
    selfReflections: {},
  },
  updateUser: (data) =>
    set((state) => ({
      user: { ...state.user, ...data },
    })),
  completeSession: (sessionId) =>
    set((state) => {
      if (state.user.completedSessions.includes(sessionId)) {
        return state;
      }
      return {
        user: {
          ...state.user,
          completedSessions: [...state.user.completedSessions, sessionId],
        },
      };
    }),
  saveQuizScore: (quizId, score) =>
    set((state) => ({
      user: {
        ...state.user,
        quizScores: { ...(state.user.quizScores || {}), [quizId]: score },
      },
    })),
  saveLapChart: (chartId, corners) =>
    set((state) => ({
      user: {
        ...state.user,
        lapCharts: { ...(state.user.lapCharts || {}), [chartId]: corners },
      },
    })),
  saveSelfReflection: (reflectionId, data) =>
    set((state) => ({
      user: {
        ...state.user,
        selfReflections: { ...(state.user.selfReflections || {}), [reflectionId]: data },
      },
    })),
}));

