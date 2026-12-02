import { stepsForDay, weekdayOf } from "@/lib/schedule";
import type { DailyLog, UserRoutineState, Weekday } from "@/types/routine";

/** Day 18 (a Tuesday: roller night), 6-day streak, Week 3 critical zone, 3 days of Biotin left. */
export function buildSample(): UserRoutineState {
  const productIds = ["shampoo", "tonic", "biotin", "minoxidil", "derma-roller"];
  const startWeekday: Weekday = 5; // Day 1 = Saturday -> Day 18 = Tuesday
  const logs: Record<number, DailyLog> = {};
  for (let day = 1; day <= 17; day++) {
    const expected = stepsForDay(productIds, weekdayOf(day, startWeekday)).steps.map((s) => s.id);
    let completed = expected;
    if (day === 11) completed = [];
    if (day === 5) completed = expected.slice(0, Math.ceil(expected.length / 2));
    logs[day] = { day, expected, completed };
  }
  return {
    version: 1,
    onboarded: true,
    isSample: true,
    kitId: "custom",
    productIds,
    wakeTime: "07:00",
    sleepTime: "23:00",
    startWeekday,
    currentDay: 18,
    logs,
    supply: { shampoo: 7, tonic: 70, biotin: 6, minoxidil: 38 },
    checkIns: [
      { week: 1, hairFall: 2, sleep: 3, consistency: 4, note: "Slightly itchy scalp, got used to it." },
      { week: 2, hairFall: 2, sleep: 3, consistency: 4, note: "" },
    ],
  };
}
