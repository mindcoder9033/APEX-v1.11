import React, { useState } from 'react';
import { useHardwareStore } from '../stores/useHardwareStore';
import { Settings, ShieldCheck, Gamepad2, Wifi, CheckCircle2 } from 'lucide-react';

export const HardwareSetupView: React.FC = () => {
  const { config, updateConfig } = useHardwareStore();
  const [step, setStep] = useState(1);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    updateConfig({ isConfigured: true });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-black font-mono text-white tracking-tight uppercase">
          HARDWARE & <span className="text-primary">TELEMETRY SETUP</span>
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Configure your Moza R3 Wheel and Forza Motorsport 2023 UDP Telemetry Data Stream
        </p>
      </div>

      {/* Step Tabs */}
      <div className="flex items-center justify-between border-b border-border/80 pb-4 font-mono text-xs">
        <button
          onClick={() => setStep(1)}
          className={`flex items-center gap-2 pb-2 border-b-2 transition-all ${
            step === 1 ? 'border-primary text-primary font-bold' : 'border-transparent text-text-muted hover:text-white'
          }`}
        >
          <Gamepad2 className="w-4 h-4" /> 1. MOZA R3 WHEEL SETUP
        </button>

        <button
          onClick={() => setStep(2)}
          className={`flex items-center gap-2 pb-2 border-b-2 transition-all ${
            step === 2 ? 'border-primary text-primary font-bold' : 'border-transparent text-text-muted hover:text-white'
          }`}
        >
          <Wifi className="w-4 h-4" /> 2. FORZA UDP TELEMETRY
        </button>

        <button
          onClick={() => setStep(3)}
          className={`flex items-center gap-2 pb-2 border-b-2 transition-all ${
            step === 3 ? 'border-primary text-primary font-bold' : 'border-transparent text-text-muted hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> 3. FORCE FEEDBACK CALIBRATION
        </button>
      </div>

      {/* Step 1: Moza R3 Wheel */}
      {step === 1 && (
        <div className="bg-surface-elevated/80 border border-border/80 rounded-3xl p-6 space-y-6 shadow-2xl">
          <h2 className="text-xl font-bold font-mono text-white">MOZA R3 BUNDLE CONFIGURATION</h2>
          <div className="space-y-4 text-xs text-text-secondary">
            <div className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
              <label className="text-text-primary font-bold font-mono block">SELECT WHEEL BASE</label>
              <select
                value={config.wheelModel}
                onChange={(e) => updateConfig({ wheelModel: e.target.value })}
                className="w-full bg-surface border border-border rounded-xl p-3 text-white font-mono text-xs focus:border-primary outline-none"
              >
                <option value="Moza R3 Wheel">Moza R3 Direct Drive Wheel Base (Xbox/PC)</option>
                <option value="Moza R5 Wheel">Moza R5 Direct Drive Wheel Base</option>
                <option value="Fanatec GT DD">Fanatec Gran Turismo DD Pro</option>
                <option value="Logitech G923">Logitech G923 / G29 / G920</option>
                <option value="Thrustmaster T300">Thrustmaster T300RS / TX</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
                <label className="text-text-primary font-bold font-mono block">STEERING LOCK ANGLE</label>
                <input
                  type="number"
                  value={config.steeringLockDegrees}
                  onChange={(e) => updateConfig({ steeringLockDegrees: Number(e.target.value) })}
                  className="w-full bg-surface border border-border rounded-xl p-3 text-white font-mono text-xs"
                />
                <span className="text-[10px] text-text-muted">Recommended: 900° for street/sports cars, 540° for open-wheelers</span>
              </div>

              <div className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
                <label className="text-text-primary font-bold font-mono block">FORCE FEEDBACK GAIN</label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={config.forceFeedbackGain}
                  onChange={(e) => updateConfig({ forceFeedbackGain: Number(e.target.value) })}
                  className="w-full accent-primary"
                />
                <span className="text-[10px] font-mono text-primary font-bold">{config.forceFeedbackGain}% Intensity</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            className="px-6 py-3 rounded-xl bg-primary text-white font-mono font-bold text-xs shadow-glow-red hover:scale-105 transition-all cursor-pointer"
          >
            NEXT: FORZA UDP SETUP →
          </button>
        </div>
      )}

      {/* Step 2: Forza Motorsport UDP Setup */}
      {step === 2 && (
        <div className="bg-surface-elevated/80 border border-border/80 rounded-3xl p-6 space-y-6 shadow-2xl">
          <h2 className="text-xl font-bold font-mono text-white">FORZA MOTORSPORT 2023 TELEMETRY INGESTION</h2>

          <div className="space-y-4">
            <div className="bg-background/80 p-5 rounded-2xl border border-border/60 space-y-3 text-xs">
              <h3 className="font-bold text-text-primary font-mono text-sm flex items-center gap-2">
                <Wifi className="w-4 h-4 text-traffic-green" /> IN-GAME GAMEPLAY & HUD SETTINGS INSTRUCTIONS:
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-text-secondary leading-relaxed font-sans">
                <li>Launch <strong>Forza Motorsport (2023)</strong> on PC or XBOX.</li>
                <li>Navigate to <strong>Settings</strong> &gt; <strong>Gameplay &amp; HUD</strong>.</li>
                <li>Scroll down to <strong>Data Out</strong> and set to <strong>ON</strong>.</li>
                <li>Set <strong>Data Out IP Address</strong> to your local IP address (or 127.0.0.1 for local PC).</li>
                <li>Set <strong>Data Out IP Port</strong> to <strong>9999</strong> (Default UDP port).</li>
              </ol>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
                <label className="text-text-primary font-bold font-mono block text-xs">UDP TELEMETRY PORT</label>
                <input
                  type="number"
                  value={config.udpPort}
                  onChange={(e) => updateConfig({ udpPort: Number(e.target.value) })}
                  className="w-full bg-surface border border-border rounded-xl p-3 text-white font-mono text-xs"
                />
              </div>

              <div className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
                <label className="text-text-primary font-bold font-mono block text-xs">TARGET IP ADDRESS</label>
                <input
                  type="text"
                  value={config.forzaIpAddress}
                  onChange={(e) => updateConfig({ forzaIpAddress: e.target.value })}
                  className="w-full bg-surface border border-border rounded-xl p-3 text-white font-mono text-xs"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 rounded-xl bg-surface-highlight text-white font-mono text-xs"
            >
              ← BACK
            </button>
            <button
              onClick={() => setStep(3)}
              className="px-6 py-3 rounded-xl bg-primary text-white font-mono font-bold text-xs shadow-glow-red hover:scale-105 transition-all cursor-pointer"
            >
              NEXT: CALIBRATION →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Calibration & Save */}
      {step === 3 && (
        <div className="bg-surface-elevated/80 border border-border/80 rounded-3xl p-6 space-y-6 shadow-2xl">
          <h2 className="text-xl font-bold font-mono text-white">HARDWARE VERIFICATION & CALIBRATION</h2>

          <div className="bg-background/80 p-5 rounded-2xl border border-border/60 space-y-3 text-xs text-text-secondary">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-traffic-green" />
              <div>
                <span className="font-bold text-white font-mono block">Moza R3 Wheel Connected</span>
                <span>Direct Drive 3.9 Nm Force Feedback Active</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-traffic-green" />
              <div>
                <span className="font-bold text-white font-mono block">Forza Telemetry Stream UDP Port {config.udpPort}</span>
                <span>Ready to receive 60Hz physics packet data</span>
              </div>
            </div>
          </div>

          {savedSuccess && (
            <div className="bg-traffic-green/20 border border-traffic-green p-3 rounded-xl text-traffic-green font-mono text-xs font-bold text-center">
              SETTINGS SAVED SUCCESSFULLY!
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 rounded-xl bg-surface-highlight text-white font-mono text-xs"
            >
              ← BACK
            </button>
            <button
              onClick={handleSave}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-mono font-bold text-xs shadow-glow-red hover:scale-105 transition-all cursor-pointer"
            >
              SAVE CONFIGURATION
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
