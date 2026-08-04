import { create } from 'zustand';
import { Module, Session } from '../types';
import { CURRICULUM_DATA } from '../data/curriculum';

interface CurriculumState {
  modules: Module[];
  activeModuleId: number;
  activeSessionId: string | null;
  setActiveModule: (moduleId: number) => void;
  setActiveSession: (sessionId: string | null) => void;
  getModuleById: (id: number) => Module | undefined;
  getSessionById: (sessionId: string) => Session | undefined;
  getNextSession: (completedSessionIds: string[]) => { module: Module; session: Session } | undefined;
}

export const useCurriculumStore = create<CurriculumState>((set, get) => ({
  modules: CURRICULUM_DATA,
  activeModuleId: 2,
  activeSessionId: '2.6',
  setActiveModule: (moduleId) => set({ activeModuleId: moduleId }),
  setActiveSession: (sessionId) => set({ activeSessionId: sessionId }),
  getModuleById: (id) => get().modules.find((m) => m.id === id),
  getSessionById: (sessionId) => {
    for (const mod of get().modules) {
      const sess = mod.sessions.find((s) => s.id === sessionId);
      if (sess) return sess;
    }
    return undefined;
  },
  getNextSession: (completedSessionIds) => {
    for (const mod of get().modules) {
      for (const sess of mod.sessions) {
        if (!completedSessionIds.includes(sess.id)) {
          return { module: mod, session: sess };
        }
      }
    }
    return undefined;
  },
}));
