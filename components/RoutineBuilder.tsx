"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Rocket } from "lucide-react";
import { useState } from "react";
import ProductIcon from "@/components/ProductIcon";
import { KITS, PRODUCTS, getProduct } from "@/data/products";
import { fmtTime, weeklyGrid } from "@/lib/schedule";
import type { UserRoutineState } from "@/types/routine";

interface Props {
  state: UserRoutineState;
  firstRun: boolean;
  onSave: (kitId: string, ids: string[], wake: string, sleep: string) => void;
}

export default function RoutineBuilder({ state, firstRun, onSave }: Props) {
  const [kitId, setKitId] = useState(state.kitId);
  const [ids, setIds] = useState<string[]>(state.productIds);
  const [wake, setWake] = useState(state.wakeTime);
  const [sleep, setSleep] = useState(state.sleepTime);

  const pickKit = (id: string) => {
    setKitId(id);
    const kit = KITS.find((k) => k.id === id);
    if (kit && !kit.custom) setIds(kit.productIds);
  };
  const toggle = (id: string) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const grid = weeklyGrid(ids);
  const rollerOn = ids.includes("derma-roller") && ids.includes("minoxidil");

  return (
    <section aria-labelledby="builder-title" className="space-y-7">
      <div>
        <h1 id="builder-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {firstRun ? "Build your routine in one tap" : "Your routine"}
        </h1>
        <p className="mt-2 max-w-xl text-muted">
          Pick a kit or mix your own. We will sort it into mornings, nights and weekly treatments so you never wonder what comes next.
        </p>
      </div>

      <div role="radiogroup" aria-label="Kits" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {KITS.map((kit) => {
          const active = kitId === kit.id;
          return (
            <button key={kit.id} type="button" role="radio" aria-checked={active} onClick={() => pickKit(kit.id)}
              className={`relative rounded-2xl border p-4 text-left transition-colors ${active ? "border-transparent" : "border-line bg-white hover:bg-mint/40"}`}>
              {active && <motion.span layoutId="kit-active" className="absolute inset-0 rounded-2xl bg-mint ring-2 ring-forest"
                transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative block">
                <span className="flex items-start justify-between gap-2">
                  <span className="font-display font-semibold">{kit.name}</span>
                  {active && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-forest text-white"><Check size={13} /></span>}
                </span>
                <span className="mt-1 block text-sm text-muted">{kit.tagline}</span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {kitId === "custom" && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <fieldset className="card p-4">
              <legend className="px-1 font-display font-semibold">Choose your products</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {PRODUCTS.map((p) => {
                  const on = ids.includes(p.id);
                  return (
                    <button key={p.id} type="button" role="switch" aria-checked={on} onClick={() => toggle(p.id)}
                      className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${on ? "border-forest bg-mint/50" : "border-line bg-white"}`}>
                      <ProductIcon icon={p.icon} category={p.category} size={18} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{p.name}</span>
                        <span className="block text-xs text-muted">{p.badge}</span>
                      </span>
                      <span className={`h-6 w-10 rounded-full p-0.5 transition-colors ${on ? "bg-forest" : "bg-line"}`}>
                        <span className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : ""}`} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="card grid gap-4 p-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wake" className="font-display font-semibold">Wake-up time</label>
          <input id="wake" type="time" value={wake} onChange={(e) => setWake(e.target.value || "07:00")}
            className="mt-2 w-full rounded-xl border border-line bg-surface p-2.5" />
        </div>
        <div>
          <label htmlFor="sleep" className="font-display font-semibold">Bedtime</label>
          <input id="sleep" type="time" value={sleep} onChange={(e) => setSleep(e.target.value || "23:00")}
            className="mt-2 w-full rounded-xl border border-line bg-surface p-2.5" />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl font-semibold">Your week</h2>
        <p className="text-sm text-muted">Mornings start at {fmtTime(wake)}. Nights finish by {fmtTime(sleep)}.</p>
        {ids.length === 0 ? (
          <p className="card mt-3 p-5 text-sm text-muted">Pick a kit or at least one product to see your week.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <div className="grid min-w-[640px] grid-cols-7 gap-2">
              {grid.map((d) => (
                <div key={d.label} className="card p-2.5 text-xs">
                  <p className="font-display text-sm font-bold">{d.label}</p>
                  <Block title="AM" items={d.morning.map((s) => getProduct(s.productId)?.short ?? "")} />
                  <Block title="PM" items={[...d.night, ...d.weekly].map((s) => getProduct(s.productId)?.short ?? "")} accent={d.weekly.length > 0} />
                  {d.paused.map((p) => <p key={p.id} className="mt-1 rounded bg-amber-soft px-1.5 py-1 text-amber">{p.short} paused</p>)}
                </div>
              ))}
            </div>
          </div>
        )}
        {rollerOn && (
          <p className="mt-3 rounded-xl bg-amber-soft p-3 text-sm">
            Derma roller runs Tue and Fri nights. Minoxidil skips those nights and resumes the next evening, so the two never overlap.
          </p>
        )}
      </div>

      <button type="button" disabled={ids.length === 0} onClick={() => onSave(kitId, ids, wake, sleep)}
        className="btn-primary w-full !py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto">
        <Rocket size={18} /> {firstRun ? "Start my 60 days" : "Save changes"}
      </button>
    </section>
  );
}

function Block({ title, items, accent }: { title: string; items: string[]; accent?: boolean }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-2">
      <p className="text-[10px] font-semibold text-muted">{title}</p>
      <ul className="space-y-0.5">
        {items.map((i, idx) => (
          <li key={i + idx} className={`rounded px-1.5 py-0.5 ${accent && idx === items.length - 1 ? "bg-forest text-white" : "bg-surface"}`}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
