import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCurriculumStore } from '../stores/useCurriculumStore';
import { ArrowLeft } from 'lucide-react';
import { SessionStepper } from '../components/curriculum/SessionStepper';

export const SessionGuideView: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { getSessionById, getModuleById } = useCurriculumStore();

  const session = getSessionById(sessionId || '1.1');
  if (!session) {
    return (
      <div className="p-8 text-center text-white space-y-4">
        <h2 className="text-xl font-bold font-mono">Session Not Found</h2>
        <button
          onClick={() => navigate('/curriculum')}
          className="px-4 py-2 bg-primary rounded font-mono text-xs text-white cursor-pointer"
        >
          Back to Curriculum
        </button>
      </div>
    );
  }

  const module = getModuleById(session.moduleId);

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* Top navigation */}
      <button
        onClick={() => navigate('/curriculum')}
        className="flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Curriculum Roadmap
      </button>

      {/* Stepper Guided Session Flow */}
      <SessionStepper session={session} module={module} />
    </div>
  );
};
