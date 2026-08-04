import { create } from 'zustand';
import { UserProfile } from '../types';

interface UserState {
  user: UserProfile;
  updateUser: (data: Partial<UserProfile>) => void;
  completeSession: (sessionId: string) => void;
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
    completedSessions: ['0.1', '0.2', '1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11', '1.12', '2.1', '2.2', '2.3', '2.4', '2.5'],
    currentModuleId: 2,
    currentSessionId: '2.6',
    streakDays: 4,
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
}));
