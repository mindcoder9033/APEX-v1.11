import React from 'react';
import { Session } from '../../types';
import { BookOpen, Quote, CheckCircle2, ListChecks, HelpCircle, Lightbulb } from 'lucide-react';

interface TheorySessionModalProps {
  session: Session;
  onComplete: () => void;
}

export const TheorySessionModal: React.FC<TheorySessionModalProps> = ({ session, onComplete }) => {
  return (
    <div className="space-y-8">
      {/* Quotes Section */}
      {session.quotes && session.quotes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

      {/* Main Theory Sections */}
      {session.theorySections && session.theorySections.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-sm font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> CORE THEORY & CONCEPTS
          </h3>

          <div className="grid grid-cols-1 gap-6">
            {session.theorySections.map((sec, idx) => (
              <div
                key={idx}
                className="bg-surface/90 border border-border/70 p-6 rounded-2xl space-y-4 shadow-lg"
              >
                <h4 className="text-base font-bold font-mono text-white">{sec.title}</h4>
                <p className="text-xs text-text-secondary leading-relaxed">{sec.content}</p>

                {/* Bullet Points */}
                {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                  <ul className="space-y-2 pt-1 text-xs text-text-primary font-mono">
                    {sec.bulletPoints.map((bp, bpIdx) => (
                      <li key={bpIdx} className="flex items-start gap-2 bg-background/60 p-2.5 rounded-xl border border-border/40">
                        <span className="text-primary font-bold">•</span>
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Table Data */}
                {sec.tableData && (
                  <div className="overflow-x-auto pt-2">
                    <table className="w-full text-left border-collapse text-xs font-mono">
                      <thead>
                        <tr className="border-b border-border/60 bg-background/80 text-text-muted">
                          {sec.tableData.headers.map((h, hIdx) => (
                            <th key={hIdx} className="p-2.5 uppercase font-bold text-[10px]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/40">
                        {sec.tableData.rows.map((r, rIdx) => (
                          <tr key={rIdx} className="hover:bg-background/40">
                            {r.map((c, cIdx) => (
                              <td key={cIdx} className="p-2.5 text-text-secondary">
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
      )}

      {/* Exercise Instructions */}
      {session.exerciseInstructions && session.exerciseInstructions.length > 0 && (
        <div className="bg-background/80 border border-border/70 p-6 rounded-2xl space-y-3">
          <h4 className="text-xs font-mono font-bold text-traffic-green uppercase tracking-wider flex items-center gap-2">
            <ListChecks className="w-4 h-4" /> DRIVING EXERCISE INSTRUCTIONS
          </h4>
          <ol className="space-y-2 text-xs font-mono text-text-secondary list-decimal list-inside leading-relaxed">
            {session.exerciseInstructions.map((inst, idx) => (
              <li key={idx} className="bg-surface/70 p-2.5 rounded-lg border border-border/40">
                {inst}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Debrief Questions */}
      {session.debriefQuestions && session.debriefQuestions.length > 0 && (
        <div className="bg-background/80 border border-border/70 p-6 rounded-2xl space-y-3">
          <h4 className="text-xs font-mono font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-2">
            <HelpCircle className="w-4 h-4" /> POST-SESSION DEBRIEF QUESTIONS
          </h4>
          <ul className="space-y-2 text-xs font-mono text-text-secondary">
            {session.debriefQuestions.map((q, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-surface/70 p-2.5 rounded-lg border border-border/40">
                <span className="text-yellow-400 font-bold">?</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Key Takeaways */}
      {session.keyTakeaways && session.keyTakeaways.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-xs font-mono font-bold text-primary uppercase tracking-wider flex items-center gap-2">
            <Lightbulb className="w-4 h-4" /> KEY TAKEAWAYS TO REMEMBER
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            {session.keyTakeaways.map((kt, idx) => (
              <div key={idx} className="bg-surface/90 border border-border/70 p-4 rounded-xl space-y-1">
                <span className="font-bold text-white block">{kt.takeaway}</span>
                <span className="text-text-secondary text-[11px] leading-relaxed block">
                  {kt.details}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mark Complete Action */}
      <div className="pt-4 border-t border-border/60 flex justify-end">
        <button
          onClick={onComplete}
          className="px-6 py-3 rounded-xl bg-traffic-green hover:bg-emerald-600 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-glow-green cursor-pointer transition-all"
        >
          <CheckCircle2 className="w-4 h-4" /> MARK THEORY LESSON COMPLETED
        </button>
      </div>
    </div>
  );
};
