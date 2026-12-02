"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, FastForward, Moon, PartyPopper, Sun, CalendarDays } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Confetti from "@/components/Confetti";
import ConsistencyRing from "@/components/ConsistencyRing";
import StepCard from "@/components/StepCard";
import { MILESTONES, PRODUCTS, getProduct } from "@/data/products";
import { WEEKDAYS, WEEKDAYS_LONG, fmtTime, stepsForDay, supplyItems, weekOf, weekdayOf } from "@/lib/schedule";
import { getLog, type Stats } from "@/lib/stats";
import type { UserRoutineState, Weekday } from "@/types/routine";

interface Props {
  state: UserRoutineState;
  stats: Stats;
  onToggle: (id: string) => void;
  onNextDay: () => void;
  onGoSupply: () => void;
  onGoJourney: () => void;
}

export default function TodayRoutine({ state, stats, onToggle, onNextDay, onGoSupply, onGoJourney }: Props) {
  const wd = weekdayOf(state.currentDay, state.startWeekday);
  const week = weekOf(state.currentDay);
  const { steps, paused } = stepsForDay(state.productIds, wd);
  const log = getLog(state, state.currentDay);
  const low = supplyItems(state.productIds, state.supply).filter((i) => i.low);
  const morning = steps.filter((s) => s.slot === "morning");
  const night = steps.filter((s) => s.slot === "night");
  const weekly = steps.filter((s) => s.slot === "weekly");
  const weeklyProducts = PRODUCTS.filter((p) => state.productIds.includes(p.id) && p.step.slot === "weekly");

  const [burst, setBurst] = useState(0);
  const prevComplete = useRef(stats.todayComplete);
  useEffect(() => {
    if (stats.todayComplete && !prevComplete.current && stats.todayTotal > 0) setBurst((b) => b + 1);
    prevComplete.current = stats.todayComplete;
  }, [stats.todayComplete, stats.todayTotal]);

  const critical = MILESTONES.find((m) => m.phase === "critical");
  const criticalNotes = week >= 3 && week <= 4 && critical
    ? critical.notes.filter((n) => n.productIds.some((id) => state.productIds.includes(id))).slice(0, 2)
    : [];

  const renderList = (list: typeof steps, offset = 0) => (
    <ul className="space-y-3">
      {list.map((s, i) => {
        const product = getProduct(s.productId);
        if (!product) return null;
        return <StepCard key={s.id} step={s} product={product} index={i + offset}
          done={log.completed.includes(s.id)} onToggle={() => onToggle(s.id)} />;
      })}
    </ul>
  );

  const nextWeekly = (days: Weekday[]): string => {
    for (let k = 1; k <= 7; k++) {
      const d = ((wd + k) % 7) as Weekday;
      if (days.includes(d)) return WEEKDAYS_LONG[d];
    }
    return "";
  };

  return (
    <div className="space-y-6">
      <Confetti burst={burst} />
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{WEEKDAYS_LONG[wd]} · Week {week} of 12</p>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Day {state.currentDay}</h1>
        </div>
        <button type="button" onClick={onNextDay} className="btn-ghost" title="Demo only: jump to the next day">
          <FastForward size={16} /> Simulate next day
        </button>
      </header>

      <AnimatePresence>
        {criticalNotes.length > 0 && (
          <motion.section initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-2xl border border-amber-line bg-amber-soft p-4" aria-label="Week 3 and 4 alert">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 shrink-0 text-amber" size={20} />
              <div className="min-w-0">
                <h2 className="font-display text-base font-semibold">You are in the critical zone. This is normal.</h2>
                <ul className="mt-1 space-y-1 text-sm leading-relaxed">
                  {criticalNotes.map((n) => <li key={n.text}>{n.text}</li>)}
                </ul>
                <button type="button" onClick={onGoJourney} className="mt-2 text-sm font-semibold text-amber underline-offset-2 hover:underline">
                  See what to expect in weeks 1–12
                </button>
              </div>
            </div>
          </motion.section>
        )}
        {low.length > 0 && (
          <motion.section initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 shadow-card">
            <p className="text-sm">
              <span className="font-semibold">Refill soon to protect your streak.</span>{" "}
              {low.map((i) => `${i.product.short} (${i.days} ${i.days === 1 ? "day" : "days"} left)`).join(", ")}
            </p>
            <button type="button" onClick={onGoSupply} className="btn-primary !py-2">Review supply</button>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-7">
          <AnimatePresence>
            {stats.todayComplete && stats.todayTotal > 0 && (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                className="flex items-center gap-3 rounded-2xl bg-forest p-4 text-white">
                <PartyPopper />
                <p className="text-sm font-medium">Day {state.currentDay} done. {stats.streak}-day streak. See you tomorrow.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {morning.length > 0 && (
            <section aria-labelledby="am">
              <SectionTitle id="am" icon={<Sun size={18} />} title="Morning routine" meta={`from ${fmtTime(state.wakeTime)}`} />
              {renderList(morning)}
            </section>
          )}
          {night.length > 0 && (
            <section aria-labelledby="pm">
              <SectionTitle id="pm" icon={<Moon size={18} />} title="Night routine" meta={`before ${fmtTime(state.sleepTime)}`} />
              {renderList(night, morning.length)}
              {paused.map((p) => (
                <p key={p.id} className="mt-3 rounded-xl border border-dashed border-amber-line bg-amber-soft px-3 py-2 text-sm">
                  {p.short} is paused tonight because of the derma roller. Resume tomorrow night.
                </p>
              ))}
            </section>
          )}
          {weeklyProducts.length > 0 && (
            <section aria-labelledby="wk">
              <SectionTitle id="wk" icon={<CalendarDays size={18} />} title="Weekly treatments" meta="night" />
              {weekly.length > 0 ? renderList(weekly, morning.length + night.length) : null}
              {weeklyProducts.map((p) => (
                <div key={p.id} className="card mt-3 flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="font-display font-semibold">{p.short}</p>
                    <p className="text-sm text-muted">
                      {weekly.some((s) => s.productId === p.id) ? "Due tonight." : `Next: ${nextWeekly(p.step.days)} night.`}
                    </p>
                  </div>
                  <div className="flex gap-1" aria-label="Weekly schedule">
                    {WEEKDAYS.map((d, i) => (
                      <span key={d} className={`flex h-8 w-9 items-center justify-center rounded-lg text-[11px] font-medium ${
                        p.step.days.includes(i as Weekday) ? "bg-forest text-white" : "bg-surface text-muted"
                      } ${i === wd ? "ring-2 ring-leaf ring-offset-1" : ""}`}>{d}</span>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}
          {steps.length === 0 && <p className="card p-5 text-sm text-muted">Nothing scheduled today. Rest day.</p>}
        </div>

        <aside className="card h-fit p-5 lg:sticky lg:top-24">
          <h2 className="mb-4 font-display text-lg font-semibold">Your 60-day journey</h2>
          <ConsistencyRing stats={stats} day={state.currentDay} />
          <p className="mt-4 text-center text-sm text-muted">
            Today: {stats.todayDone} of {stats.todayTotal} steps
          </p>
        </aside>
      </div>
    </div>
  );
}

function SectionTitle({ id, icon, title, meta }: { id: string; icon: React.ReactNode; title: string; meta: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 id={id} className="flex items-center gap-2 font-display text-lg font-semibold">
        <span className="text-leaf">{icon}</span>{title}
      </h2>
      <span className="text-sm text-muted">{meta}</span>
    </div>
  );
}
