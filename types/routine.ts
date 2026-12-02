export type Slot = "morning" | "night" | "weekly";
export type Category = "hair" | "beard" | "sleep";
export type IconKey =
  | "shampoo" | "tonic" | "gummy" | "solution" | "roller" | "oil" | "moon" | "leaf";
/** 0 = Monday ... 6 = Sunday */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type TabId = "today" | "journey" | "supply" | "routine";

export interface ProductStep {
  slot: Slot;
  days: Weekday[];
  /** Dosage / application tip shown on the card */
  tip: string;
  unitsPerUse: number;
}

export interface Product {
  id: string;
  name: string;
  short: string;
  category: Category;
  icon: IconKey;
  badge: string;
  unit: string;
  /** Units in one 30-day pack (0 for reusable tools) */
  packUnits: number;
  consumable: boolean;
  step: ProductStep;
  why: string;
  /** Skip this product on derma-roller nights */
  pauseOnRollerNight?: boolean;
}

export interface Kit {
  id: string;
  name: string;
  tagline: string;
  productIds: string[];
  custom?: boolean;
}

export interface RoutineStep {
  id: string;
  productId: string;
  slot: Slot;
  tip: string;
  why: string;
  unitsPerUse: number;
}

export interface MilestoneNote {
  productIds: string[];
  text: string;
}

export interface MilestoneStage {
  id: string;
  weeks: [number, number];
  phase: "adapt" | "critical" | "early" | "visible";
  title: string;
  summary: string;
  bullets: string[];
  notes: MilestoneNote[];
}

export interface DailyLog {
  day: number;
  expected: string[];
  completed: string[];
}

export interface WeeklyCheckIn {
  week: number;
  hairFall: number; // 1-5, 5 = barely any shedding
  sleep: number; // 1-5, 5 = great
  consistency: number; // 1-5, 5 = never missed
  note: string;
}

export interface UserRoutineState {
  version: 1;
  onboarded: boolean;
  isSample: boolean;
  kitId: string;
  productIds: string[];
  wakeTime: string;
  sleepTime: string;
  startWeekday: Weekday;
  currentDay: number;
  logs: Record<number, DailyLog>;
  supply: Record<string, number>;
  checkIns: WeeklyCheckIn[];
}
