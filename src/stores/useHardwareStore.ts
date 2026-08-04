import { create } from 'zustand';
import { HardwareConfig } from '../types';

interface HardwareState {
  config: HardwareConfig;
  updateConfig: (data: Partial<HardwareConfig>) => void;
  resetConfig: () => void;
}

const defaultConfig: HardwareConfig = {
  wheelModel: 'Moza R3 Wheel',
  isXboxCompatible: true,
  udpPort: 9999,
  forzaIpAddress: '192.168.1.100',
  isConfigured: true,
  forceFeedbackGain: 80,
  steeringLockDegrees: 900,
  brakeLinearity: 50,
};

export const useHardwareStore = create<HardwareState>((set) => ({
  config: defaultConfig,
  updateConfig: (data) =>
    set((state) => ({
      config: { ...state.config, ...data },
    })),
  resetConfig: () => set({ config: defaultConfig }),
}));
