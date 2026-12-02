"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronDown } from "lucide-react";
import { useState } from "react";
import ProductIcon from "@/components/ProductIcon";
import { MILESTONES, getProduct } from "@/data/products";
import { weekOf } from "@/lib/schedule";
import type { MilestoneStage } from "@/types/routine";

const stageForWeek = (w: number): MilestoneStage =>
  MILESTONES.find((m) => w >= m.weeks[0] && w <= m.weeks[1]) ?? MILESTONES[0];

interface Props {
  productIds: string[];
  currentDay: number;
  onJumpToCheckIn: () => void;
}

export default function Timeline({ productIds, currentDay, onJumpToCheckIn }: Props) {
  const currentWeek = weekOf(currentDay);
  const [selected, setSelected] = useState(currentWeek);
  const openStage = stageForWeek(selected);

  return (
    <section aria-labelledby="timeline-title" className="space-y-5">
      <div>
        <h2 id="timeline-title" className="font-display text-2xl font-bold">What to expect, week by week</h2>
        <p className="mt-1 max-w-xl text-sm text-muted">
          Hair, beard and sleep products take 60–90 days of daily use to show. Here is what is happening in the meantime.
        </p>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-1" role="tablist" aria-label="Weeks">
        <div className="flex min-w-max gap-1.5">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((w) => {
            const critical = w === 3 || w === 4;
            return (
              <button key={w} role="tab" aria-selected={selected === w} onClick={() => setSelected(w)}
                className={`relative h-11 w-12 rounded-xl text-sm font-semibold transition-colors ${
                  selected === w ? "text-white" : critical ? "bg-amber-soft text-amber" : "bg-white text-ink ring-1 ring-line"}`}>
                {selected === w && (
                  <motion.span layoutId="week-pill" className="absolute inset-0 rounded-xl bg-forest"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                )}
                <span className="relative">W{w}</span>
                {w === currentWeek && (
                  <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-leaf ring-2 ring-surface" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <ol className="relative space-y-3 border-l-2 border-line pl-5">
        {MILESTONES.map((stage) => {
          const isOpen = stage.id === openStage.id;
          const isCritical = stage.phase === "critical";
          const isNow = currentWeek >= stage.weeks[0] && currentWeek <= stage.weeks[1];
          const notes = stage.notes.filter((n) => n.productIds.some((id) => productIds.includes(id)));
          return (
            <li key={stage.id} className="relative">
              <span className={`absolute -left-[29px] top-5 h-3.5 w-3.5 rounded-full ring-4 ring-surface ${
                isNow ? "bg-leaf" : isCritical ? "bg-amber" : "bg-line"}`} />
              <div className={`rounded-2xl border bg-white shadow-card ${isCritical ? "border-amber-line" : "border-line"} ${isCritical ? "bg-amber-soft/60" : ""}`}>
                <button type="button" onClick={() => setSelected(stage.weeks[0])} aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left">
                  <span>
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-lg font-semibold">{stage.title}</span>
                      <span className="text-sm text-muted">Weeks {stage.weeks[0]}–{stage.weeks[1]}</span>
                      {isNow && <span className="rounded-full bg-forest px-2 py-0.5 text-[11px] font-medium text-white">You are here</span>}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{stage.summary}</span>
                  </span>
                  <ChevronDown className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} size={18} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="space-y-4 px-4 pb-4">
                        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                          {stage.bullets.map((b) => <li key={b}>{b}</li>)}
                        </ul>
                        {notes.length > 0 && (
                          <div className="space-y-2">
                            <h3 className="font-display text-sm font-semibold">For your products</h3>
                            {notes.map((n) => {
                              const mine = n.productIds.map(getProduct).find((p) => p && productIds.includes(p.id));
                              return (
                                <div key={n.text} className="flex gap-3 rounded-xl bg-surface p-3">
                                  {mine && <ProductIcon icon={mine.icon} category={mine.category} size={18} />}
                                  <p className="text-sm leading-relaxed">
                                    <span className="font-semibold">{n.productIds.map(getProduct).filter((p) => p && productIds.includes(p.id)).map((p) => p?.short).join(", ")}: </span>
                                    {n.text}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        )}
                        {stage.phase === "visible" && (
                          <button type="button" onClick={onJumpToCheckIn} className="btn-primary">
                            <Camera size={16} /> Take your comparison check-in
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
