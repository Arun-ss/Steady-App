"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { weekOf } from "@/lib/schedule";
import type { WeeklyCheckIn } from "@/types/routine";

interface Props {
  currentDay: number;
  checkIns: WeeklyCheckIn[];
  onSave: (entry: WeeklyCheckIn) => void;
}

type Metric = "hairFall" | "sleep" | "consistency";
const METRICS: { key: Metric; label: string; hint: string }[] = [
  { key: "hairFall", label: "Hair fall", hint: "1 = a lot of shedding, 5 = barely any" },
  { key: "sleep", label: "Sleep", hint: "1 = poor, 5 = great" },
  { key: "consistency", label: "Consistency", hint: "1 = missed most days, 5 = never missed" },
];

export default function SelfCheck({ currentDay, checkIns, onSave }: Props) {
  const week = weekOf(currentDay);
  const existing = checkIns.find((c) => c.week === week);
  const [vals, setVals] = useState<Record<Metric, number>>({ hairFall: 3, sleep: 3, consistency: 3 });
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setVals({ hairFall: existing?.hairFall ?? 3, sleep: existing?.sleep ?? 3, consistency: existing?.consistency ?? 3 });
    setNote(existing?.note ?? "");
  }, [week, existing]);

  const submit = () => {
    onSave({ week, ...vals, note: note.trim() });
    setSaved(true);
  };

  return (
    <section id="check-in" aria-labelledby="check-title" className="card scroll-mt-24 p-5">
      <h2 id="check-title" className="font-display text-2xl font-bold">Weekly self-check</h2>
      <p className="mt-1 text-sm text-muted">Three quick scores for Week {week}. Small changes show up here before they show up in the mirror.</p>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          {METRICS.map((m) => (
            <div key={m.key}>
              <div className="flex items-baseline justify-between">
                <label htmlFor={`m-${m.key}`} className="font-display font-semibold">{m.label}</label>
                <span className="font-display text-xl font-bold tabular-nums">{vals[m.key]}</span>
              </div>
              <input id={`m-${m.key}`} type="range" min={1} max={5} step={1} value={vals[m.key]}
                onChange={(e) => { setVals((v) => ({ ...v, [m.key]: Number(e.target.value) })); setSaved(false); }}
                className="mt-2 w-full" />
              <p className="text-xs text-muted">{m.hint}</p>
            </div>
          ))}
          <div>
            <label htmlFor="note" className="font-display font-semibold">Note <span className="font-normal text-muted">(optional)</span></label>
            <textarea id="note" value={note} onChange={(e) => { setNote(e.target.value); setSaved(false); }} rows={2} maxLength={240}
              placeholder="Anything you noticed this week" className="mt-2 w-full rounded-xl border border-line bg-surface p-3 text-sm" />
          </div>
          <button type="button" onClick={submit} className="btn-primary">
            {existing ? "Update Week " + week : "Save Week " + week}
          </button>
          {saved && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-leaf" role="status">Saved on this device.</motion.p>}
        </div>

        <div className="space-y-4">
          <h3 className="font-display font-semibold">Your trend</h3>
          {checkIns.length < 2 ? (
            <p className="rounded-xl bg-surface p-4 text-sm text-muted">Log two or more weeks to see how your scores are moving.</p>
          ) : (
            METRICS.map((m) => <Trend key={m.key} label={m.label} values={checkIns.map((c) => c[m.key])} weeks={checkIns.map((c) => c.week)} />)
          )}
          {checkIns.filter((c) => c.note).slice(-2).map((c) => (
            <p key={c.week} className="rounded-xl bg-surface p-3 text-sm"><span className="font-semibold">Week {c.week}:</span> {c.note}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trend({ label, values, weeks }: { label: string; values: number[]; weeks: number[] }) {
  const w = 160, h = 40;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * (w - 8) + 4, h - 4 - ((v - 1) / 4) * (h - 8)] as const);
  const delta = values[values.length - 1] - values[0];
  const text = delta > 0 ? `Up ${delta} since Week ${weeks[0]}` : delta < 0 ? `Down ${-delta} since Week ${weeks[0]}` : `Steady since Week ${weeks[0]}`;
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-surface p-3">
      <div>
        <p className="font-display text-sm font-semibold">{label}</p>
        <p className="text-xs text-muted">{text}</p>
      </div>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${label} trend`}>
        <motion.polyline fill="none" stroke="#164232" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
          points={pts.map((p) => p.join(",")).join(" ")} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={3} fill="#2C7A57" />)}
      </svg>
    </div>
  );
}
