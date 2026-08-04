import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCurriculumStore } from '../stores/useCurriculumStore';
import { useUserStore } from '../stores/useUserStore';
import { useSessionStore } from '../stores/useSessionStore';
import { CircuitView } from '../components/curriculum/CircuitView';
import { Module1Overview } from '../components/curriculum/Module1Overview';
import { Play, CheckCircle2, BookOpen, Car, MapPin, Clock } from 'lucide-react';
import { Session } from '../types';

export const CurriculumView: React.FC = () => {
  const navigate = useNavigate();
  const { modules, activeModuleId, setActiveModule, getModuleById } = useCurriculumStore();
  const { user } = useUserStore();
  const { startDrivingSession } = useSessionStore();

  const activeModule = getModuleById(activeModuleId) || modules[0];

  const handleLaunchSession = (session: Session) => {
    startDrivingSession(session);
    navigate(`/session/${session.id}`);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black font-mono text-white tracking-tight uppercase">
          CURRICULUM <span className="text-primary">ROADMAP</span>
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Explore all 16 modules based on "Going Faster! Mastering the Art of Race Driving"
        </p>
      </div>

      {/* Interactive Circuit Map */}
      <CircuitView
        modules={modules}
        activeModuleId={activeModuleId}
        completedSessionIds={user.completedSessions}
        onSelectModule={setActiveModule}
      />

      {/* Module 1 Dedicated Phase Timeline & Physics Lab */}
      {activeModule.id === 1 && (
        <Module1Overview module={activeModule} completedSessions={user.completedSessions} />
      )}


      {/* Active Module Detailed Breakdown */}
      <div className="bg-surface-elevated/80 border border-border/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-primary text-white font-mono font-bold text-xs uppercase">
                MODULE {activeModule.id}
              </span>
              <span className="text-xs font-mono text-text-muted">{activeModule.bookChapter}</span>
            </div>
            <h2 className="text-2xl font-black font-mono text-white mt-1">{activeModule.title}</h2>
            <p className="text-sm text-text-secondary mt-1">{activeModule.focus}</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="bg-background/80 px-3 py-2 rounded-xl border border-border/60">
              <span className="text-text-muted block text-[10px]">DURATION</span>
              <span className="font-bold text-white">{activeModule.durationDays} Days</span>
            </div>
            <div className="bg-background/80 px-3 py-2 rounded-xl border border-border/60">
              <span className="text-text-muted block text-[10px]">SESSIONS</span>
              <span className="font-bold text-white">{activeModule.sessions.length} Guided</span>
            </div>
          </div>
        </div>

        {/* Learning Objectives list */}
        <div className="bg-background/60 p-4 rounded-2xl border border-border/50 space-y-2">
          <h4 className="text-xs font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" /> MODULE LEARNING OBJECTIVES
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-text-secondary">
            {activeModule.learningObjectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-traffic-green font-bold">•</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sessions Grid */}
        <div className="space-y-3">
          <h3 className="text-sm font-mono font-bold text-text-primary uppercase tracking-wider">
            SESSIONS IN THIS MODULE ({activeModule.sessions.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeModule.sessions.map((session) => {
              const isCompleted = user.completedSessions.includes(session.id);

              return (
                <div
                  key={session.id}
                  className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between space-y-4 ${
                    isCompleted
                      ? 'bg-surface/90 border-traffic-green/40 hover:border-traffic-green'
                      : 'bg-surface/70 border-border/70 hover:border-primary/40'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/30">
                        {session.sessionNumber}
                      </span>
                      {isCompleted ? (
                        <span className="flex items-center gap-1 text-xs font-mono font-bold text-traffic-green">
                          <CheckCircle2 className="w-4 h-4" /> PASSED
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-text-muted flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {session.durationMinutes}m
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-bold text-white font-mono">{session.title}</h4>
                    <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                      {session.objective}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border/50 flex items-center justify-between text-xs text-text-muted">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 truncate max-w-[120px]">
                        <Car className="w-3.5 h-3.5 text-primary" /> {session.car}
                      </span>
                      <span className="flex items-center gap-1 truncate max-w-[120px]">
                        <MapPin className="w-3.5 h-3.5 text-traffic-green" /> {session.track}
                      </span>
                    </div>

                    <button
                      onClick={() => handleLaunchSession(session)}
                      className="px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-mono font-bold text-xs flex items-center gap-1.5 shadow-glow-red transition-all cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" /> DRIVE
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
