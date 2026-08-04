import React from 'react';
import { Session, Module } from '../../types';
import { Play, Car, MapPin, Clock, Target, Flag } from 'lucide-react';

interface NextSessionCardProps {
  module: Module;
  session: Session;
  onStartSession: (session: Session) => void;
}

export const NextSessionCard: React.FC<NextSessionCardProps> = ({ module, session, onStartSession }) => {
  return (
    <div className="relative bg-gradient-to-br from-surface-elevated via-surface to-background border-2 border-primary/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden group hover:border-primary transition-all duration-300">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 group-hover:bg-primary/20 transition-all duration-500" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        <div className="space-y-4 max-w-2xl">
          {/* Header Pill */}
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary font-mono font-extrabold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-glow-red">
              <Flag className="w-3.5 h-3.5" /> RECOMMENDED NEXT SESSION
            </span>
            <span className="text-xs font-mono text-text-muted">
              Module {module.id}: {module.title}
            </span>
          </div>

          {/* Session Title & Objective */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight font-mono">
              Session {session.sessionNumber}: {session.title}
            </h2>
            <p className="text-sm text-text-secondary mt-2 leading-relaxed">
              {session.objective}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="flex items-center gap-2.5 bg-background/60 p-2.5 rounded-xl border border-border/50 text-xs">
              <Car className="w-4 h-4 text-primary shrink-0" />
              <div>
                <div className="text-[10px] text-text-muted font-mono">CAR</div>
                <div className="font-semibold text-text-primary truncate">{session.car}</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-background/60 p-2.5 rounded-xl border border-border/50 text-xs">
              <MapPin className="w-4 h-4 text-traffic-green shrink-0" />
              <div>
                <div className="text-[10px] text-text-muted font-mono">TRACK</div>
                <div className="font-semibold text-text-primary truncate">{session.track}</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-background/60 p-2.5 rounded-xl border border-border/50 text-xs col-span-2 sm:col-span-1">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <div className="text-[10px] text-text-muted font-mono">EST. DURATION</div>
                <div className="font-semibold text-text-primary">{session.durationMinutes} minutes</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action CTA Button */}
        <div className="flex flex-col items-stretch lg:items-end justify-center shrink-0 pt-2 lg:pt-0">
          <button
            onClick={() => onStartSession(session)}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary via-red-600 to-primary-dark text-white font-mono font-black tracking-wider text-base shadow-glow-red hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group/btn cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white group-hover/btn:translate-x-0.5 transition-transform" />
            START DRIVING SESSION
          </button>
          <span className="text-[11px] text-text-muted font-mono text-center lg:text-right mt-2">
            Moza R3 Telemetry Stream Ready
          </span>
        </div>
      </div>
    </div>
  );
};
