import { PRODUCTS } from "@/data/products";
import type { Product, RoutineStep, Weekday } from "@/types/routine";

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const WEEKDAYS_LONG = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export const JOURNEY_DAYS = 60;
export const MAX_DAY = 90;

/** Day 1 falls on `start`; weekday index 0 = Monday. */
export const weekdayOf = (day: number, start: Weekday): Weekday =>
  (((start + day - 1) % 7) as Weekday);

export const todayWeekday = (): Weekday => (((new Date().getDay() + 6) % 7) as Weekday);

export const weekOf = (day: number): number => Math.min(12, Math.max(1, Math.ceil(day / 7)));

export function fmtTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const hh = h % 12 || 12;
  return `${hh}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

/**
 * Conflict-free schedule: on derma-roller nights, products flagged
 * `pauseOnRollerNight` (Minoxidil) are paused and resume the next night.
 */
export function stepsForDay(ids: string[], weekday: Weekday): { steps: RoutineStep[]; paused: Product[] } {
  const selected = PRODUCTS.filter((p) => ids.includes(p.id));
  const rollerNight = selected.some((p) => p.id === "derma-roller" && p.step.days.includes(weekday));
  const steps: RoutineStep[] = [];
  const paused: Product[] = [];
  for (const p of selected) {
    if (!p.step.days.includes(weekday)) continue;
    if (p.pauseOnRollerNight && rollerNight) {
      paused.push(p);
      continue;
    }
    steps.push({
      id: `${p.id}:${p.step.slot}`,
      productId: p.id,
      slot: p.step.slot,
      tip: p.step.tip,
      why: p.why,
      unitsPerUse: p.step.unitsPerUse,
    });
  }
  return { steps, paused };
}

export function weeklyGrid(ids: string[]) {
  return WEEKDAYS.map((label, i) => {
    const { steps, paused } = stepsForDay(ids, i as Weekday);
    return {
      label,
      morning: steps.filter((s) => s.slot === "morning"),
      night: steps.filter((s) => s.slot === "night"),
      weekly: steps.filter((s) => s.slot === "weekly"),
      paused,
    };
  });
}

export function usesPerWeek(product: Product, ids: string[]): number {
  let n = 0;
  for (let wd = 0; wd < 7; wd++) {
    if (stepsForDay(ids, wd as Weekday).steps.some((s) => s.productId === product.id)) n++;
  }
  return n;
}

export const avgUnitsPerDay = (product: Product, ids: string[]): number =>
  (product.step.unitsPerUse * usesPerWeek(product, ids)) / 7;

export function daysRemaining(product: Product, units: number, ids: string[]): number {
  const avg = avgUnitsPerDay(product, ids);
  return avg === 0 ? Infinity : Math.floor(units / avg);
}

export interface SupplyItem {
  product: Product;
  units: number;
  days: number;
  low: boolean;
}

export const LOW_SUPPLY_DAYS = 5;

export function supplyItems(ids: string[], supply: Record<string, number>): SupplyItem[] {
  return PRODUCTS.filter((p) => ids.includes(p.id) && p.consumable).map((product) => {
    const units = supply[product.id] ?? product.packUnits;
    const days = daysRemaining(product, units, ids);
    return { product, units, days, low: days < LOW_SUPPLY_DAYS };
  });
}

export const initialSupply = (ids: string[]): Record<string, number> =>
  Object.fromEntries(PRODUCTS.filter((p) => ids.includes(p.id) && p.consumable).map((p) => [p.id, p.packUnits]));
