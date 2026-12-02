"use client";

import { useCallback, useEffect, useState } from "react";
import { buildSample } from "@/data/sample";
import { getProduct } from "@/data/products";
import { MAX_DAY, avgUnitsPerDay, initialSupply, stepsForDay, todayWeekday, weekdayOf } from "@/lib/schedule";
import { getLog } from "@/lib/stats";
import type { UserRoutineState, WeeklyCheckIn } from "@/types/routine";

const KEY = "steady.routine.v1";

export const DEFAULT_STATE: UserRoutineState = {
  version: 1,
  onboarded: false,
  isSample: false,
  kitId: "stage2",
  productIds: ["shampoo", "tonic", "biotin"],
  wakeTime: "07:00",
  sleepTime: "23:00",
  startWeekday: 0,
  currentDay: 1,
  logs: {},
  supply: {},
  checkIns: [],
};

export function useRoutineStorage() {
  const [state, setState] = useState<UserRoutineState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as UserRoutineState;
        if (parsed.version === 1) setState(parsed);
      }
    } catch {
      /* ignore corrupted or unavailable storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked: app keeps working in memory */
    }
  }, [state, hydrated]);

  const toggleStep = useCallback((stepId: string) => {
    setState((prev) => {
      const log = getLog(prev, prev.currentDay);
      const has = log.completed.includes(stepId);
      const completed = has ? log.completed.filter((id) => id !== stepId) : [...log.completed, stepId];
      const product = getProduct(stepId.split(":")[0]);
      const supply = { ...prev.supply };
      if (product?.consumable) {
        const use = stepsForDay(prev.productIds, weekdayOf(prev.currentDay, prev.startWeekday)).steps
          .find((s) => s.id === stepId)?.unitsPerUse ?? 0;
        const current = supply[product.id] ?? product.packUnits;
        supply[product.id] = Math.max(0, current + (has ? use : -use));
      }
      return { ...prev, supply, logs: { ...prev.logs, [prev.currentDay]: { ...log, completed } } };
    });
  }, []);

  const simulateNextDay = useCallback(() => {
    setState((prev) => ({ ...prev, currentDay: Math.min(MAX_DAY, prev.currentDay + 1) }));
  }, []);

  const saveRoutine = useCallback((kitId: string, productIds: string[], wakeTime: string, sleepTime: string) => {
    setState((prev) => {
      const fresh = initialSupply(productIds);
      const supply: Record<string, number> = {};
      for (const id of Object.keys(fresh)) supply[id] = prev.onboarded && id in prev.supply ? prev.supply[id] : fresh[id];
      if (!prev.onboarded) {
        return { ...DEFAULT_STATE, onboarded: true, kitId, productIds, wakeTime, sleepTime, supply, startWeekday: todayWeekday() };
      }
      return { ...prev, kitId, productIds, wakeTime, sleepTime, supply, isSample: false };
    });
  }, []);

  const restock = useCallback((productId: string) => {
    setState((prev) => {
      const p = getProduct(productId);
      if (!p) return prev;
      const add = Math.ceil(avgUnitsPerDay(p, prev.productIds) * 30);
      return { ...prev, supply: { ...prev.supply, [productId]: (prev.supply[productId] ?? 0) + add } };
    });
  }, []);

  const saveCheckIn = useCallback((entry: WeeklyCheckIn) => {
    setState((prev) => ({
      ...prev,
      checkIns: [...prev.checkIns.filter((c) => c.week !== entry.week), entry].sort((a, b) => a.week - b.week),
    }));
  }, []);

  const loadSample = useCallback(() => setState(buildSample()), []);
  const reset = useCallback(() => setState(DEFAULT_STATE), []);

  return { state, hydrated, toggleStep, simulateNextDay, saveRoutine, restock, saveCheckIn, loadSample, reset };
}
