import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Award, RotateCcw, ArrowRight } from 'lucide-react';
import { QuizQuestion } from '../../types';
import { useUserStore } from '../../stores/useUserStore';

interface ModuleQuizAssessmentProps {
  quizId: string;
  questions: QuizQuestion[];
  onQuizComplete?: (scorePercent: number) => void;
}

export const ModuleQuizAssessment: React.FC<ModuleQuizAssessmentProps> = ({
  quizId,
  questions,
  onQuizComplete,
}) => {
  const { user, saveQuizScore, completeSession } = useUserStore();
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const handleSubmit = () => {
    const score = calculateScore();
    setIsSubmitted(true);
    saveQuizScore(quizId, score);
    if (score >= 80) {
      completeSession(quizId);
    }
    if (onQuizComplete) {
      onQuizComplete(score);
    }
  };

  const handleRetry = () => {
    setUserAnswers({});
    setIsSubmitted(false);
  };

  const scorePercent = isSubmitted ? calculateScore() : 0;
  const isPassed = scorePercent >= 80;

  return (
    <div className="bg-surface/90 border border-border/80 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl">
      {/* Quiz Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase">
            <HelpCircle className="w-4 h-4" /> KNOWLEDGE CHECK QUIZ
          </div>
          <h2 className="text-2xl font-black font-mono text-white mt-1">
            Module 1: 15-Question Comprehensive Quiz
          </h2>
          <p className="text-xs text-text-secondary mt-1">
            Passing requirement: Score 80%+ (12/15 correct answers) to pass Module 1 theory.
          </p>
        </div>

        {isSubmitted && (
          <div className="flex items-center gap-3 shrink-0 bg-background/80 p-3.5 rounded-2xl border border-border/70">
            <div className="text-right">
              <span className="text-[10px] font-mono text-text-muted block uppercase">FINAL SCORE</span>
              <span
                className={`text-2xl font-black font-mono ${
                  isPassed ? 'text-traffic-green' : 'text-primary'
                }`}
              >
                {scorePercent}%
              </span>
            </div>
            {isPassed ? (
              <span className="px-3 py-1 bg-traffic-green/20 text-traffic-green font-mono font-bold text-xs rounded-xl border border-traffic-green/40">
                PASSED
              </span>
            ) : (
              <button
                onClick={handleRetry}
                className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary font-mono font-bold text-xs rounded-xl border border-primary/40 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retry
              </button>
            )}
          </div>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const selected = userAnswers[q.id];
          const isCorrect = selected === q.correctAnswer;

          return (
            <div
              key={q.id}
              className={`p-5 rounded-2xl border transition-all space-y-4 ${
                isSubmitted
                  ? isCorrect
                    ? 'bg-surface/90 border-traffic-green/50'
                    : 'bg-surface/90 border-primary/50'
                  : 'bg-background/80 border-border/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-text-muted">
                    <span className="px-2 py-0.5 rounded bg-surface-highlight text-primary">
                      SECTION {q.section}
                    </span>
                    <span>QUESTION {idx + 1} OF {questions.length}</span>
                  </div>
                  <h4 className="text-base font-bold font-mono text-white leading-snug">
                    {q.question}
                  </h4>
                </div>

                {isSubmitted && (
                  <div className="shrink-0 pt-1">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-traffic-green" />
                    ) : (
                      <XCircle className="w-5 h-5 text-primary" />
                    )}
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {q.options.map((opt, optIdx) => {
                  const isThisSelected = selected === optIdx;
                  const isThisCorrect = optIdx === q.correctAnswer;

                  let btnStyle = 'bg-surface/70 border-border/60 hover:border-primary/40 text-text-secondary';

                  if (isSubmitted) {
                    if (isThisCorrect) {
                      btnStyle = 'bg-traffic-green/20 border-traffic-green text-white font-bold';
                    } else if (isThisSelected && !isThisCorrect) {
                      btnStyle = 'bg-primary/20 border-primary text-white font-bold';
                    }
                  } else if (isThisSelected) {
                    btnStyle = 'bg-primary/20 border-primary text-white font-bold';
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-start gap-2.5 ${btnStyle} cursor-pointer disabled:cursor-default`}
                    >
                      <span className="font-bold shrink-0 opacity-60">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation display when submitted */}
              {isSubmitted && (
                <div className="p-3.5 rounded-xl bg-background/90 border border-border/50 text-xs font-mono text-text-secondary space-y-1">
                  <span className="text-primary font-bold block">SKIP BARBER EXPLANATION:</span>
                  <p className="leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button Bar */}
      {!isSubmitted && (
        <div className="pt-4 border-t border-border/60 flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={Object.keys(userAnswers).length < questions.length}
            className="px-8 py-3.5 rounded-2xl bg-primary hover:bg-primary-dark disabled:opacity-40 disabled:hover:bg-primary text-white font-mono font-bold text-sm shadow-glow-red flex items-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            SUBMIT QUIZ FOR GRADING <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
