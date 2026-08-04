import React, { useState } from 'react';
import { MapPin, Save, Check, RotateCcw, Compass } from 'lucide-react';
import { LapChartCorner } from '../../types';
import { useUserStore } from '../../stores/useUserStore';

interface LapChartToolProps {
  sessionId: string;
  defaultCorners: LapChartCorner[];
}

export const LapChartTool: React.FC<LapChartToolProps> = ({ sessionId, defaultCorners }) => {
  const { user, saveLapChart } = useUserStore();
  const savedChart = user.lapCharts?.[sessionId] || defaultCorners;

  const [corners, setCorners] = useState<LapChartCorner[]>(savedChart);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleChange = (index: number, field: keyof LapChartCorner, value: string) => {
    const updated = [...corners];
    updated[index] = { ...updated[index], [field]: value };
    setCorners(updated);
    setIsSaved(false);
  };

  const handleSave = () => {
    saveLapChart(sessionId, corners);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReset = () => {
    setCorners(defaultCorners);
    setIsSaved(false);
  };

  return (
    <div className="bg-surface/90 border border-border/80 rounded-3xl p-6 space-y-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase">
            <Compass className="w-4 h-4" /> INTERACTIVE CORNER MAPPER & LAP CHART
          </div>
          <h3 className="text-xl font-black font-mono text-white mt-1">Lime Rock Park - South Chart</h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Specify your visual reference markers and target gears for every turn before hitting the track.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-background/80 hover:bg-background text-text-secondary hover:text-white font-mono text-xs border border-border/60 flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white font-mono font-bold text-xs shadow-glow-red flex items-center gap-2 cursor-pointer transition-all"
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4 text-traffic-green" /> CHART SAVED!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> SAVE LAP CHART
              </>
            )}
          </button>
        </div>
      </div>

      {/* Corners Edit Table */}
      <div className="space-y-4">
        {corners.map((corner, idx) => (
          <div
            key={idx}
            className="bg-background/80 border border-border/60 rounded-2xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-traffic-green" /> {corner.cornerName}
              </span>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-text-muted">Target Gear:</span>
                <input
                  type="text"
                  value={corner.suggestedGear}
                  onChange={(e) => handleChange(idx, 'suggestedGear', e.target.value)}
                  className="bg-surface px-2 py-1 rounded border border-border/70 text-white font-bold w-20 text-center"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
              <div>
                <label className="text-text-muted block text-[10px] uppercase mb-1">
                  BRAKE MARKER
                </label>
                <input
                  type="text"
                  value={corner.brakePoint}
                  onChange={(e) => handleChange(idx, 'brakePoint', e.target.value)}
                  className="w-full bg-surface/90 px-3 py-1.5 rounded-lg border border-border/60 text-white"
                />
              </div>

              <div>
                <label className="text-text-muted block text-[10px] uppercase mb-1">
                  TURN-IN POINT
                </label>
                <input
                  type="text"
                  value={corner.turnIn}
                  onChange={(e) => handleChange(idx, 'turnIn', e.target.value)}
                  className="w-full bg-surface/90 px-3 py-1.5 rounded-lg border border-border/60 text-white"
                />
              </div>

              <div>
                <label className="text-text-muted block text-[10px] uppercase mb-1">
                  APEX TARGET
                </label>
                <input
                  type="text"
                  value={corner.apex}
                  onChange={(e) => handleChange(idx, 'apex', e.target.value)}
                  className="w-full bg-surface/90 px-3 py-1.5 rounded-lg border border-border/60 text-white"
                />
              </div>

              <div>
                <label className="text-text-muted block text-[10px] uppercase mb-1">
                  TRACK-OUT POINT
                </label>
                <input
                  type="text"
                  value={corner.trackOut}
                  onChange={(e) => handleChange(idx, 'trackOut', e.target.value)}
                  className="w-full bg-surface/90 px-3 py-1.5 rounded-lg border border-border/60 text-white"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
