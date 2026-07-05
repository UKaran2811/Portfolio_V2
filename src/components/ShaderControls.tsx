import React from 'react';
import { Sliders, Zap, Sparkles, RefreshCw } from 'lucide-react';

interface ShaderControlsProps {
  warpFactor: number;
  setWarpFactor: (val: number) => void;
  colorShift: number;
  setColorShift: (val: number) => void;
  speedMultiplier: number;
  setSpeedMultiplier: (val: number) => void;
  onReset: () => void;
}

export const ShaderControls: React.FC<ShaderControlsProps> = ({
  warpFactor,
  setWarpFactor,
  colorShift,
  setColorShift,
  speedMultiplier,
  setSpeedMultiplier,
  onReset,
}) => {
  return (
    <div className="terminal-glass rounded-xl p-5 border border-neutral-200/60 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-200/60">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-accent" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-800">
            WebGL Liquid Core Controls
          </span>
        </div>
        <button
          onClick={onReset}
          className="p-1 hover:bg-neutral-100 rounded text-neutral-500 hover:text-neutral-950 transition-colors"
          title="Reset Parameters"
        >
          <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
        </button>
      </div>

      <div className="space-y-4">
        {/* Warp slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-600" /> Domain Warping
            </label>
            <span className="font-mono text-[10px] text-neutral-700 bg-neutral-100 px-1.5 py-0.5 rounded">
              {warpFactor.toFixed(2)}x
            </span>
          </div>
          <input
            type="range"
            min="0.1"
            max="2.5"
            step="0.05"
            value={warpFactor}
            onChange={(e) => setWarpFactor(parseFloat(e.target.value))}
            className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>

        {/* Color shift slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-500" /> Color Shift (Spectral)
            </label>
            <span className="font-mono text-[10px] text-neutral-700 bg-neutral-100 px-1.5 py-0.5 rounded">
              {colorShift.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0.0"
            max="1.0"
            step="0.02"
            value={colorShift}
            onChange={(e) => setColorShift(parseFloat(e.target.value))}
            className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>

        {/* Speed slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider flex items-center gap-1">
              <Sliders className="w-3 h-3 text-rose-500" /> Temporal Speed
            </label>
            <span className="font-mono text-[10px] text-neutral-700 bg-neutral-100 px-1.5 py-0.5 rounded">
              {speedMultiplier.toFixed(2)}x
            </span>
          </div>
          <input
            type="range"
            min="0.25"
            max="3.0"
            step="0.05"
            value={speedMultiplier}
            onChange={(e) => setSpeedMultiplier(parseFloat(e.target.value))}
            className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-neutral-200/60 flex items-center justify-between">
        <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider">
          Renderer Status
        </span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-mono text-[9px] text-emerald-600 font-bold uppercase tracking-widest">
            GPU Active
          </span>
        </div>
      </div>
    </div>
  );
};
