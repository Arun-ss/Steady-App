"use client";

import { RotateCcw } from "lucide-react";

interface Props {
  onboarded: boolean;
  day: number;
  isSample: boolean;
  onToggleSample: () => void;
  onReset: () => void;
}

export default function TopBar({ onboarded, day, isSample, onToggleSample, onReset }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden>
            <rect width="64" height="64" rx="14" fill="#0F2E22" />
            <g fill="#DDEFE5">
              <rect x="12" y="12" width="18" height="18" rx="3" /><rect x="34" y="12" width="18" height="18" rx="3" opacity=".55" />
              <rect x="12" y="34" width="18" height="18" rx="3" opacity=".55" /><rect x="34" y="34" width="18" height="18" rx="3" />
            </g>
          </svg>
          <div className="leading-tight">
            <p className="font-display text-lg font-bold">Steady</p>
            <p className="text-[11px] text-muted">Man Matters routine companion</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {onboarded && (
            <span className="hidden rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest sm:inline">Day {day}</span>
          )}
          <button type="button" role="switch" aria-checked={isSample} onClick={onToggleSample}
            className="flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-3 pr-1.5 text-xs font-medium">
            <span className="hidden sm:inline">Load Sample Active Routine (Day 18)</span>
            <span className="sm:hidden">Sample · Day 18</span>
            <span className={`h-6 w-10 rounded-full p-0.5 transition-colors ${isSample ? "bg-forest" : "bg-line"}`}>
              <span className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${isSample ? "translate-x-4" : ""}`} />
            </span>
          </button>
          {onboarded && !isSample && (
            <button type="button" onClick={onReset} aria-label="Reset all data" title="Reset all data"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-muted hover:text-ink">
              <RotateCcw size={15} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
