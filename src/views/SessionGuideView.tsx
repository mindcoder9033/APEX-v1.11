import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCurriculumStore } from '../stores/useCurriculumStore';
import { useSessionStore } from '../stores/useSessionStore';
import { useUserStore } from '../stores/useUserStore';
import { CARS_DATABASE } from '../data/cars';
import { TRACKS_DATABASE } from '../data/tracks';
import { Play, ArrowLeft, Car, MapPin, Target, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { TheorySessionModal } from '../components/curriculum/TheorySessionModal';
import { LapChartTool } from '../components/curriculum/LapChartTool';
import { ModuleQuizAssessment } from '../components/curriculum/ModuleQuizAssessment';
import { SelfReflectionForm } from '../components/curriculum/SelfReflectionForm';

export const SessionGuideView: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { getSessionById, getModuleById } = useCurriculumStore();
  const { startDrivingSession } = useSessionStore();
  const { completeSession } = useUserStore();

  const session = getSessionById(sessionId || '1.1');
  if (!session) {
    return (
      <div className="p-8 text-center text-white space-y-4">
        <h2 className="text-xl font-bold font-mono">Session Not Found</h2>
        <button
          onClick={() => navigate('/curriculum')}
          className="px-4 py-2 bg-primary rounded font-mono text-xs text-white"
        >
          Back to Curriculum
        </button>
      </div>
    );
  }

  const module = getModuleById(session.moduleId);
  const carInfo = CARS_DATABASE[session.car];
  const trackInfo = TRACKS_DATABASE[session.track];

  const handleStart = () => {
    startDrivingSession(session);
  };

  const handleTheoryComplete = () => {
    completeSession(session.id);
  };

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      {/* Top navigation */}
      <button
        onClick={() => navigate('/curriculum')}
        className="flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Curriculum Roadmap
      </button>

      {/* Main Session Banner */}
      <div className="bg-gradient-to-br from-surface-elevated via-surface to-background border-2 border-primary/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-0.5 rounded bg-primary text-white font-bold">
                SESSION {session.sessionNumber}
              </span>
              <span className="text-text-muted">Module {session.moduleId}: {module?.title}</span>
            </div>
            <h1 className="text-3xl font-black font-mono text-white mt-2">{session.title}</h1>
          </div>

          {session.car !== 'N/A' && session.track !== 'N/A' && (
            <button
              onClick={handleStart}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary via-red-600 to-primary-dark text-white font-mono font-black tracking-wider text-base shadow-glow-red hover:scale-105 transition-all flex items-center justify-center gap-3 cursor-pointer shrink-0"
            >
              <Play className="w-5 h-5 fill-white" /> DRIVE SESSION NOW
            </button>
          )}
        </div>

        {/* Objective & Passing Criteria */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-background/80 p-5 rounded-2xl border border-border/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase">
              <Target className="w-4 h-4" /> SESSION OBJECTIVE
            </div>
            <p className="text-sm text-text-primary leading-relaxed">{session.objective}</p>
          </div>

          <div className="bg-background/80 p-5 rounded-2xl border border-border/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-traffic-green uppercase">
              <Award className="w-4 h-4" /> PASSING CRITERIA
            </div>
            <p className="text-sm text-text-primary leading-relaxed">{session.passingCriteria}</p>
          </div>
        </div>

        {/* Car & Track Details if applicable */}
        {session.car !== 'N/A' && session.track !== 'N/A' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Car Card */}
            <div className="bg-surface/90 p-5 rounded-2xl border border-border/70 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-mono font-bold text-white">
                  <Car className="w-4 h-4 text-primary" /> {session.car}
                </div>
                {carInfo && (
                  <span className="px-2 py-0.5 rounded bg-surface-highlight text-[10px] font-mono text-text-secondary">
                    {carInfo.driveType} • {carInfo.class}
                  </span>
                )}
              </div>
              {carInfo && (
                <>
                  <p className="text-xs text-text-secondary">{carInfo.description}</p>
                  <div className="grid grid-cols-3 gap-2 text-[11px] font-mono pt-1 text-center">
                    <div className="bg-background p-2 rounded-lg border border-border/40">
                      <span className="text-text-muted block text-[9px]">POWER</span>
                      <span className="font-bold text-white">{carInfo.horsepower} HP</span>
                    </div>
                    <div className="bg-background p-2 rounded-lg border border-border/40">
                      <span className="text-text-muted block text-[9px]">WEIGHT</span>
                      <span className="font-bold text-white">{carInfo.weightLbs} LBS</span>
                    </div>
                    <div className="bg-background p-2 rounded-lg border border-border/40">
                      <span className="text-text-muted block text-[9px]">TOP SPEED</span>
                      <span className="font-bold text-white">{carInfo.topSpeedMph} MPH</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Track Card */}
            <div className="bg-surface/90 p-5 rounded-2xl border border-border/70 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-mono font-bold text-white">
                  <MapPin className="w-4 h-4 text-traffic-green" /> {session.track}
                </div>
                {trackInfo && (
                  <span className="px-2 py-0.5 rounded bg-surface-highlight text-[10px] font-mono text-text-secondary">
                    {trackInfo.difficulty}
                  </span>
                )}
              </div>
              {trackInfo && (
                <>
                  <p className="text-xs text-text-secondary">{trackInfo.description}</p>
                  <div className="grid grid-cols-3 gap-2 text-[11px] font-mono pt-1 text-center">
                    <div className="bg-background p-2 rounded-lg border border-border/40">
                      <span className="text-text-muted block text-[9px]">LENGTH</span>
                      <span className="font-bold text-white">{trackInfo.lengthMiles} MI</span>
                    </div>
                    <div className="bg-background p-2 rounded-lg border border-border/40">
                      <span className="text-text-muted block text-[9px]">TURNS</span>
                      <span className="font-bold text-white">{trackInfo.turns} TURNS</span>
                    </div>
                    <div className="bg-background p-2 rounded-lg border border-border/40">
                      <span className="text-text-muted block text-[9px]">LAYOUT</span>
                      <span className="font-bold text-white truncate max-w-[80px] inline-block">{trackInfo.layout}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Audio Coaching Cue Teaser */}
        {session.car !== 'N/A' && (
          <div className="bg-primary/10 border border-primary/30 p-4 rounded-2xl flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-primary uppercase">INTEGRATED SKIP BARBER AUDIO COACH</div>
              <p className="text-xs text-text-secondary leading-relaxed">
                During this session, real-time telemetry monitors your throttle application, brake points, and corner speeds, providing voice cues straight into your headset.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Special Interactive Section: Lap Chart Tool for Session 1.9 */}
      {session.id === '1.9' && session.lapChartTemplate && (
        <LapChartTool sessionId={session.id} defaultCorners={session.lapChartTemplate} />
      )}

      {/* Special Interactive Section: Module Assessment & Reflection for Session 1.12 */}
      {session.id === '1.12' && session.quizQuestions && (
        <div className="space-y-8">
          <ModuleQuizAssessment quizId={session.id} questions={session.quizQuestions} />
          <SelfReflectionForm sessionId={session.id} />
        </div>
      )}

      {/* Deep Theory & Curriculum Content */}
      <TheorySessionModal session={session} onComplete={handleTheoryComplete} />
    </div>
  );
};
