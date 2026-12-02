import { JOURNEY_DAYS, stepsForDay, weekdayOf } from "@/lib/schedule";
import type { DailyLog, UserRoutineState } from "@/types/routine";

export const expectedFor = (s: UserRoutineState, day: number): string[] =>
  stepsForDay(s.productIds, weekdayOf(day, s.startWeekday)).steps.map((x) => x.id);

export const getLog = (s: UserRoutineState, day: number): DailyLog =>
  s.logs[day] ?? { day, expected: expectedFor(s, day), completed: [] };

/** A day with nothing scheduled counts as complete (rest day). */
export const isDayComplete = (log: DailyLog): boolean =>
  log.expected.every((id) => log.completed.includes(id));

export type DayStatus = "done" | "missed" | "today" | "future";

export interface Stats {
  daysCompleted: number;
  streak: number;
  score: number;
  todayDone: number;
  todayTotal: number;
  todayComplete: boolean;
  statuses: DayStatus[];
}

export function computeStats(s: UserRoutineState): Stats {
  let daysCompleted = 0;
  let done = 0;
  let exp = 0;
  const statuses: DayStatus[] = [];
  for (let d = 1; d <= JOURNEY_DAYS; d++) {
    if (d > s.currentDay) {
      statuses.push("future");
      continue;
    }
    const log = getLog(s, d);
    const complete = isDayComplete(log);
    if (complete) daysCompleted++;
    if (d < s.currentDay || complete) {
      exp += log.expected.length;
      done += log.completed.filter((id) => log.expected.includes(id)).length;
    }
    statuses.push(complete ? "done" : d === s.currentDay ? "today" : "missed");
  }
  const today = getLog(s, s.currentDay);
  const todayComplete = isDayComplete(today);
  let streak = 0;
  let d = todayComplete ? s.currentDay : s.currentDay - 1;
  while (d >= 1 && isDayComplete(getLog(s, d))) {
    streak++;
    d--;
  }
  return {
    daysCompleted,
    streak,
    score: exp ? Math.round((done / exp) * 100) : 0,
    todayDone: today.completed.filter((id) => today.expected.includes(id)).length,
    todayTotal: today.expected.length,
    todayComplete,
    statuses,
  };
}
