import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Target,
  BookOpen,
  ListChecks,
  Compass,
  HelpCircle,
  Lightbulb,
  Play,
  Award,
  Car,
  MapPin,
  Sparkles,
  Quote,
  Check
} from 'lucide-react';
import { Session, Module } from '../../types';
import { CARS_DATABASE } from '../../data/cars';
import { TRACKS_DATABASE } from '../../data/tracks';
import { LapChartTool } from './LapChartTool';
import { ModuleQuizAssessment } from './ModuleQuizAssessment';
import { SelfReflectionForm } from './SelfReflectionForm';
import { useSessionStore } from '../../stores/useSessionStore';
import { useUserStore } from '../../stores/useUserStore';

interface SessionStepperProps {
  session: Session;
  module?: Module;
}

export const SessionStepper: React.FC<SessionStepperProps> = ({ session, module }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const { startDrivingSession } = useSessionStore();
  const { user, completeSession } = useUserStore();

  const carInfo = CARS_DATABASE[session.car];
  const trackInfo = TRACKS_DATABASE[session.track];
  const isSessionCompleted = user.completedSessions.includes(session.id);

  // Stepper definition
  const STEPS = [
    { id: 1, label: 'Briefing & Setup', icon: Target },
    { id: 2, label: 'Core Theory', icon: BookOpen },
    { id: 3, label: 'Driving Exercise', icon: ListChecks },
    { id: 4, label: session.id === '1.9' ? 'Lap Charting' : session.id === '1.12' ? 'Knowledge Quiz' : 'Interactive Debrief', icon: session.id === '1.9' ? Compass : HelpCircle },
    { id: 5, label: 'Summary & Mastery', icon: Lightbulb },
  ];

  const totalSteps = STEPS.length;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartDriving = () => {
    startDrivingSession(session);
  };

  const handleCompleteTheory = () => {
    completeSession(session.id);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Horizontal Stepper Navigation Bar */}
      <div className="bg-surface/90 border border-border/80 rounded-3xl p-4 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between overflow-x-auto pb-2 sm:pb-0 gap-2 scrollbar-none">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <React.Fragment key={step.id}>
                <button
                  onClick={() => setCurrentStep(step.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl transition-all cursor-pointer shrink-0 font-mono text-xs ${
                    isActive
                      ? 'bg-primary text-white font-bold shadow-glow-red scale-105'
                      : isCompleted
                      ? 'bg-traffic-green/10 text-traffic-green border border-traffic-green/30'
                      : 'bg-background/60 text-text-muted hover:text-white border border-border/40'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-xl flex items-center justify-center font-bold text-[11px] ${
                      isActive
                        ? 'bg-white text-primary'
                        : isCompleted
                        ? 'bg-traffic-green text-white'
                        : 'bg-surface text-text-muted'
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : step.id}
                  </div>
                  <span className="hidden md:inline">{step.label}</span>
                </button>

                {idx < STEPS.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 min-w-[12px] hidden sm:block ${
                      currentStep > step.id ? 'bg-traffic-green/60' : 'bg-border/40'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Step Header Title */}
        <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs font-mono">
          <span className="text-text-muted">
            STEP {currentStep} OF {totalSteps}: <strong className="text-white uppercase">{STEPS[currentStep - 1].label}</strong>
          </span>
          <span className="text-primary font-bold">Session {session.sessionNumber}</span>
        </div>
      </div>

      {/* STEP CONTENT SWITCHER */}
      <div className="min-h-[420px]">
        {/* STEP 1: Briefing & Setup */}
        {currentStep === 1 && (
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
                  onClick={handleStartDriving}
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

            {/* Quotes */}
            {session.quotes && session.quotes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {session.quotes.map((q, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-primary/10 via-surface to-background border border-primary/30 p-5 rounded-2xl space-y-2 relative"
                  >
                    <Quote className="w-6 h-6 text-primary/40 absolute top-3 right-3" />
                    <p className="text-xs text-white italic leading-relaxed pr-6">"{q.quote}"</p>
                    <span className="text-[11px] font-mono font-bold text-primary block text-right">
                      — {q.author}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Car & Track Details */}
            {session.car !== 'N/A' && session.track !== 'N/A' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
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
                    <p className="text-xs text-text-secondary leading-relaxed">{carInfo.description}</p>
                  )}
                </div>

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
                    <p className="text-xs text-text-secondary leading-relaxed">{trackInfo.description}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Core Theory */}
        {currentStep === 2 && (
          <div className="space-y-6">
            {session.theorySections && session.theorySections.length > 0 ? (
              <div className="space-y-6">
                <h3 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> CORE LESSON THEORY & PHYSICS
                </h3>

                <div className="grid grid-cols-1 gap-6">
                  {session.theorySections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="bg-surface/90 border border-border/70 p-6 sm:p-8 rounded-3xl space-y-4 shadow-xl"
                    >
                      <h4 className="text-lg font-bold font-mono text-white">{sec.title}</h4>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{sec.content}</p>

                      {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                        <ul className="space-y-2.5 pt-2 text-xs font-mono text-text-primary">
                          {sec.bulletPoints.map((bp, bpIdx) => (
                            <li key={bpIdx} className="flex items-start gap-2.5 bg-background/70 p-3 rounded-2xl border border-border/40">
                              <span className="text-primary font-bold">•</span>
                              <span className="leading-relaxed">{bp}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.tableData && (
                        <div className="overflow-x-auto pt-2">
                          <table className="w-full text-left border-collapse text-xs font-mono">
                            <thead>
                              <tr className="border-b border-border/60 bg-background/90 text-text-muted">
                                {sec.tableData.headers.map((h, hIdx) => (
                                  <th key={hIdx} className="p-3 uppercase font-bold text-[10px]">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border/40">
                              {sec.tableData.rows.map((r, rIdx) => (
                                <tr key={rIdx} className="hover:bg-background/40">
                                  {r.map((c, cIdx) => (
                                    <td key={cIdx} className="p-3 text-text-secondary">
                                      {c}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-surface/90 border border-border/70 p-8 rounded-3xl text-center space-y-3">
                <BookOpen className="w-8 h-8 text-primary mx-auto" />
                <h4 className="text-base font-bold font-mono text-white">Practical Driving Focus</h4>
                <p className="text-xs text-text-secondary">
                  This session focuses primarily on driving execution and reference point calibration. Proceed to Step 3 for driving instructions.
                </p>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: Driving Exercise */}
        {currentStep === 3 && (
          <div className="space-y-6">
            {session.exerciseInstructions && session.exerciseInstructions.length > 0 ? (
              <div className="bg-surface/90 border border-border/70 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-traffic-green uppercase">
                  <ListChecks className="w-5 h-5" /> DRIVING EXERCISE CHECKLIST & PROCEDURE
                </div>
                <h3 className="text-xl font-black font-mono text-white">
                  Step-By-Step Execution Guide
                </h3>

                <ol className="space-y-3 text-xs sm:text-sm font-mono text-text-secondary list-none leading-relaxed">
                  {session.exerciseInstructions.map((inst, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-background/80 p-4 rounded-2xl border border-border/50">
                      <span className="w-6 h-6 rounded-full bg-traffic-green/20 text-traffic-green font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{inst}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <div className="bg-surface/90 border border-border/70 p-8 rounded-3xl text-center space-y-3">
                <ListChecks className="w-8 h-8 text-traffic-green mx-auto" />
                <h4 className="text-base font-bold font-mono text-white">Theory Overview Session</h4>
                <p className="text-xs text-text-secondary">
                  This session is structured as a theory and mindset module. Proceed to Step 4 for debrief questions and review.
                </p>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Interactive Analysis & Practice */}
        {currentStep === 4 && (
          <div className="space-y-6">
            {session.id === '1.9' && session.lapChartTemplate && (
              <LapChartTool sessionId={session.id} defaultCorners={session.lapChartTemplate} />
            )}

            {session.id === '1.12' && session.quizQuestions && (
              <ModuleQuizAssessment quizId={session.id} questions={session.quizQuestions} />
            )}

            {session.id !== '1.9' && session.id !== '1.12' && (
              <div className="bg-surface/90 border border-border/70 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-yellow-400 uppercase">
                  <HelpCircle className="w-5 h-5" /> POST-SESSION DEBRIEF QUESTIONS
                </div>

                <div className="space-y-4">
                  {session.debriefQuestions?.map((q, idx) => (
                    <div key={idx} className="bg-background/80 p-4.5 rounded-2xl border border-border/50 space-y-2">
                      <span className="text-xs font-mono font-bold text-yellow-400 block">QUESTION {idx + 1}</span>
                      <p className="text-sm font-mono text-white leading-relaxed">{q}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 5: Summary & Mastery */}
        {currentStep === 5 && (
          <div className="space-y-6">
            {session.id === '1.12' && <SelfReflectionForm sessionId={session.id} />}

            {session.keyTakeaways && session.keyTakeaways.length > 0 && (
              <div className="bg-surface/90 border border-border/80 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase">
                  <Lightbulb className="w-5 h-5" /> KEY LESSON TAKEAWAYS
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                  {session.keyTakeaways.map((kt, idx) => (
                    <div key={idx} className="bg-background/80 border border-border/60 p-5 rounded-2xl space-y-2">
                      <span className="font-bold text-white text-sm block">{kt.takeaway}</span>
                      <span className="text-text-secondary text-xs leading-relaxed block">
                        {kt.details}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Session Final Action */}
            <div className="bg-gradient-to-br from-surface to-background border border-border/70 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div>
                <h4 className="text-base font-bold font-mono text-white">Session Milestone Status</h4>
                <p className="text-xs text-text-secondary mt-0.5">
                  {isSessionCompleted
                    ? 'You have completed this session!'
                    : 'Mark session completed to record your progress in your profile.'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {session.car !== 'N/A' && (
                  <button
                    onClick={handleStartDriving}
                    className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-mono font-bold text-xs flex items-center gap-2 shadow-glow-red cursor-pointer transition-all"
                  >
                    <Play className="w-4 h-4 fill-white" /> DRIVE NOW
                  </button>
                )}
                <button
                  onClick={handleCompleteTheory}
                  className={`px-6 py-3 rounded-xl font-mono font-bold text-xs flex items-center gap-2 cursor-pointer transition-all ${
                    isSessionCompleted
                      ? 'bg-traffic-green/20 text-traffic-green border border-traffic-green/40'
                      : 'bg-traffic-green hover:bg-emerald-600 text-white shadow-glow-green'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isSessionCompleted ? 'SESSION COMPLETED' : 'MARK SESSION COMPLETED'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* STEPPER FOOTER CONTROLS */}
      <div className="bg-surface/90 border border-border/80 rounded-3xl p-4 sm:p-6 flex items-center justify-between gap-4 shadow-xl">
        <button
          onClick={handlePrev}
          disabled={currentStep === 1}
          className="px-5 py-2.5 rounded-xl bg-background/80 hover:bg-background disabled:opacity-30 text-text-secondary hover:text-white font-mono text-xs border border-border/60 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-4 h-4" /> Previous Step
        </button>

        <span className="text-xs font-mono text-text-muted hidden sm:inline">
          Step {currentStep} of {totalSteps}
        </span>

        {currentStep < totalSteps ? (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-mono font-bold text-xs shadow-glow-red flex items-center gap-2 cursor-pointer transition-all"
          >
            Next Step <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleCompleteTheory}
            className="px-6 py-2.5 rounded-xl bg-traffic-green hover:bg-emerald-600 text-white font-mono font-bold text-xs shadow-glow-green flex items-center gap-2 cursor-pointer transition-all"
          >
            <CheckCircle2 className="w-4 h-4" /> Finish Session
          </button>
        )}
      </div>
    </div>
  );
};
