import React, { useState } from 'react';
import { useUserStore } from '../stores/useUserStore';
import { useHardwareStore } from '../stores/useHardwareStore';
import { audioCoach } from '../services/audioCoaching';
import { User, Shield, Volume2, Save, Check } from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { user, updateUser } = useUserStore();
  const { config } = useHardwareStore();
  const [name, setName] = useState(user.name);
  const [volume, setVolume] = useState(90);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateUser({ name });
    audioCoach.setVolume(volume / 100);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-black font-mono text-white tracking-tight uppercase">
          DRIVER <span className="text-primary">PROFILE & PREFERENCES</span>
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Manage your simracing account, hardware profile, and audio coaching preferences
        </p>
      </div>

      <div className="bg-surface-elevated/80 border border-border/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex items-center gap-4 border-b border-border/60 pb-6">
          <div className="w-16 h-16 rounded-2xl bg-surface-highlight border border-border flex items-center justify-center text-4xl shadow-lg">
            {user.avatar}
          </div>
          <div>
            <h2 className="text-xl font-bold font-mono text-white">{user.name}</h2>
            <div className="text-xs text-text-muted font-mono mt-0.5">{user.email} • Joined {user.joinedDate}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
              <label className="text-xs font-mono font-bold text-text-primary block uppercase">DRIVER DISPLAY NAME</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-surface border border-border rounded-xl p-3 text-white font-mono text-xs focus:border-primary outline-none"
              />
            </div>

            <div className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
              <label className="text-xs font-mono font-bold text-text-primary block uppercase">SIMRACING SKILL TIER</label>
              <input
                type="text"
                disabled
                value={user.skillLevel}
                className="w-full bg-surface border border-border/40 rounded-xl p-3 text-text-muted font-mono text-xs cursor-not-allowed"
              />
            </div>
          </div>

          <div className="bg-background/80 p-5 rounded-2xl border border-border/60 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-bold text-text-primary uppercase flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-primary" /> AUDIO COACH VOICE VOLUME
              </label>
              <span className="text-xs font-mono font-bold text-primary">{volume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div className="bg-background/80 p-5 rounded-2xl border border-border/60 space-y-3">
            <h3 className="text-xs font-mono font-bold text-text-primary uppercase">HARDWARE & GAME PROFILE</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-text-secondary font-mono">
              <div className="bg-surface p-3 rounded-xl border border-border/40">
                <span className="text-text-muted block text-[10px]">WHEEL HARDWARE</span>
                <span className="font-bold text-white">{config.wheelModel}</span>
              </div>

              <div className="bg-surface p-3 rounded-xl border border-border/40">
                <span className="text-text-muted block text-[9px]">GAME PLATFORM</span>
                <span className="font-bold text-white">{user.game}</span>
              </div>
            </div>
          </div>
        </div>

        {saved && (
          <div className="bg-traffic-green/20 border border-traffic-green p-3 rounded-xl text-traffic-green font-mono text-xs font-bold flex items-center justify-center gap-2">
            <Check className="w-4 h-4" /> PROFILE SAVED SUCCESSFULLY!
          </div>
        )}

        <button
          onClick={handleSave}
          className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-mono font-bold text-xs shadow-glow-red hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" /> SAVE PREFERENCES
        </button>
      </div>
    </div>
  );
};
