"use client";

import { motion, useReducedMotion } from "framer-motion";
import { JOURNEY_DAYS } from "@/lib/schedule";
import type { DayStatus, Stats } from "@/lib/stats";

const R = 84;
const C = 100;
const STEP = 360 / JOURNEY_DAYS;

function arc(i: number): string {
  const gap = 2;
  const a0 = ((i * STEP + gap / 2 - 90) * Math.PI) / 180;
  const a1 = (((i + 1) * STEP - gap / 2 - 90) * Math.PI) / 180;
  return `M ${C + R * Math.cos(a0)} ${C + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${C + R * Math.cos(a1)} ${C + R * Math.sin(a1)}`;
}

const COLOR: Record<DayStatus, string> = { done: "#164232", missed: "#E3B4A6", today: "#2C7A57", future: "#E4EBE7" };

/** One tile per day of the 60-day journey: the mosaic fills in as you stay consistent. */
export default function ConsistencyRing({ stats, day }: { stats: Stats; day: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-56 w-56 sm:h-60 sm:w-60">
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img"
          aria-label={`${stats.daysCompleted} of ${JOURNEY_DAYS} days completed`}>
          {stats.statuses.map((status, i) => (
            <motion.path
              key={i}
              d={arc(i)}
              fill="none"
              stroke={COLOR[status]}
              strokeWidth={13}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={status === "today" && !reduce ? { pathLength: 1, opacity: [1, 0.35, 1] } : { pathLength: 1, opacity: 1 }}
              transition={status === "today" && !reduce
                ? { opacity: { repeat: Infinity, duration: 1.8 }, pathLength: { duration: 0.4 } }
                : { duration: 0.35, delay: reduce ? 0 : i * 0.012 }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span key={stats.daysCompleted} initial={reduce ? false : { scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 380, damping: 18 }}
            className="font-display text-5xl font-bold tabular-nums">
            {stats.daysCompleted}
          </motion.span>
          <span className="text-sm text-muted">of {JOURNEY_DAYS} days</span>
          <span className="mt-1 text-xs text-muted">Day {Math.min(day, JOURNEY_DAYS)}</span>
        </div>
      </div>
      <div className="mt-4 grid w-full grid-cols-3 gap-2 text-center">
        <Stat label="Day streak" value={String(stats.streak)} />
        <Stat label="Consistency" value={`${stats.score}%`} />
        <Stat label="Missed days" value={String(stats.statuses.filter((s) => s === "missed").length)} />
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted">
        <Legend color={COLOR.done} label="Complete" />
        <Legend color={COLOR.missed} label="Missed" />
        <Legend color={COLOR.future} label="Upcoming" />
      </div>
    </div>
  );
}

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-xl bg-surface px-2 py-2.5">
    <div className="font-display text-xl font-bold tabular-nums">{value}</div>
    <div className="text-[11px] text-muted">{label}</div>
  </div>
);

const Legend = ({ color, label }: { color: string; label: string }) => (
  <span className="inline-flex items-center gap-1.5">
    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
    {label}
  </span>
);
