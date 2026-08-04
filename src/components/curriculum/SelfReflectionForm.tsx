import React, { useState } from 'react';
import { BookOpen, Star, Save, Check, MessageSquare } from 'lucide-react';
import { useUserStore } from '../../stores/useUserStore';

interface SelfReflectionFormProps {
  sessionId: string;
}

const SKILL_ITEMS = [
  'Understanding the line',
  'Hitting reference points',
  'Corner exit speed',
  'Braking technique',
  'Identifying mistakes',
];

const REFLECTION_QUESTIONS = [
  '1. What was the most surprising thing you learned this module?',
  '2. What skill was most challenging for you?',
  '3. What skill do you feel most confident about?',
  '4. What will you practice before Module 2?',
  '5. What aspect of the module would you like to revisit?',
];

export const SelfReflectionForm: React.FC<SelfReflectionFormProps> = ({ sessionId }) => {
  const { user, saveSelfReflection } = useUserStore();

  const savedData = user.selfReflections?.[sessionId] || [];
  const initialRatings: Record<string, number> = {};
  const initialAnswers: Record<number, string> = {};

  SKILL_ITEMS.forEach((item, idx) => {
    initialRatings[item] = savedData[idx]?.rating || 4;
  });
  REFLECTION_QUESTIONS.forEach((_, idx) => {
    initialAnswers[idx] = savedData[SKILL_ITEMS.length + idx]?.text || '';
  });

  const [ratings, setRatings] = useState<Record<string, number>>(initialRatings);
  const [answers, setAnswers] = useState<Record<number, string>>(initialAnswers);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleRating = (skill: string, val: number) => {
    setRatings((prev) => ({ ...prev, [skill]: val }));
    setIsSaved(false);
  };

  const handleAnswer = (index: number, text: string) => {
    setAnswers((prev) => ({ ...prev, [index]: text }));
    setIsSaved(false);
  };

  const handleSave = () => {
    const formattedData = [
      ...SKILL_ITEMS.map((item) => ({ rating: ratings[item], text: item })),
      ...REFLECTION_QUESTIONS.map((q, idx) => ({ rating: 0, text: `${q}: ${answers[idx] || ''}` })),
    ];
    saveSelfReflection(sessionId, formattedData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-surface/90 border border-border/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-traffic-green uppercase">
            <MessageSquare className="w-4 h-4" /> POST-MODULE SELF-REFLECTION & EVALUATION
          </div>
          <h3 className="text-xl font-black font-mono text-white mt-1">Module 1 Self-Assessment</h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Reflect on your progress and rate your skill confidence before proceeding to Module 2.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-mono font-bold text-xs shadow-glow-red flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          {isSaved ? (
            <>
              <Check className="w-4 h-4 text-traffic-green" /> REFLECTION SAVED!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" /> SAVE REFLECTION
            </>
          )}
        </button>
      </div>

      {/* Skill Confidence Ratings (1-5 Scale) */}
      <div className="space-y-4">
        <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> SKILL CONFIDENCE RATING (SCALE 1-5)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
          {SKILL_ITEMS.map((skill) => (
            <div
              key={skill}
              className="bg-background/80 p-4 rounded-2xl border border-border/60 flex items-center justify-between"
            >
              <span className="text-text-primary font-bold">{skill}</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRating(skill, star)}
                    className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center transition-all cursor-pointer ${
                      ratings[skill] >= star
                        ? 'bg-primary text-white shadow-glow-red'
                        : 'bg-surface text-text-muted hover:text-white'
                    }`}
                  >
                    {star}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Qualitative Reflection Prompts */}
      <div className="space-y-4 pt-4 border-t border-border/60">
        <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" /> DRIVER REFLECTION QUESTIONS
        </h4>

        <div className="space-y-4">
          {REFLECTION_QUESTIONS.map((q, idx) => (
            <div key={idx} className="bg-background/80 p-4 rounded-2xl border border-border/60 space-y-2">
              <label className="text-xs font-mono font-bold text-white block">{q}</label>
              <textarea
                rows={2}
                value={answers[idx] || ''}
                onChange={(e) => handleAnswer(idx, e.target.value)}
                placeholder="Type your reflection notes here..."
                className="w-full bg-surface/90 p-3 rounded-xl border border-border/60 text-xs text-white placeholder-text-muted focus:outline-none focus:border-primary"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
