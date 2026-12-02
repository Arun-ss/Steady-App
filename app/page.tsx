"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Package, Settings2, TrendingUp, type LucideIcon } from "lucide-react";
import { useState } from "react";
import RoutineBuilder from "@/components/RoutineBuilder";
import SelfCheck from "@/components/SelfCheck";
import SupplyTracker from "@/components/SupplyTracker";
import Timeline from "@/components/Timeline";
import TodayRoutine from "@/components/TodayRoutine";
import TopBar from "@/components/TopBar";
import { useRoutineStorage } from "@/hooks/useRoutineStorage";
import { supplyItems } from "@/lib/schedule";
import { computeStats } from "@/lib/stats";
import type { TabId } from "@/types/routine";

const TABS: { id: TabId; label: string; Icon: LucideIcon }[] = [
  { id: "today", label: "Today", Icon: CalendarCheck },
  { id: "journey", label: "Journey", Icon: TrendingUp },
  { id: "supply", label: "Supply", Icon: Package },
  { id: "routine", label: "Routine", Icon: Settings2 },
];

export default function Page() {
  const r = useRoutineStorage();
  const [tab, setTab] = useState<TabId>("today");
  const { state } = r;

  if (!r.hydrated) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-muted" role="status">Loading your routine…</div>;
  }

  const stats = computeStats(state);
  const lowCount = state.onboarded ? supplyItems(state.productIds, state.supply).filter((i) => i.low).length : 0;
  const goCheckIn = () => {
    document.getElementById("check-in")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const nav = (variant: "side" | "bottom") => (
    <nav aria-label="Sections" className={variant === "side" ? "hidden flex-col gap-1 md:flex" : "flex justify-around md:hidden"}>
      {TABS.map(({ id, label, Icon }) => {
        const active = tab === id;
        return (
          <button key={id} type="button" onClick={() => setTab(id)} aria-current={active ? "page" : undefined}
            className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
              variant === "bottom" ? "flex-col gap-1 px-4 py-1.5 text-[11px]" : "w-full"} ${active ? "text-white" : "text-muted hover:text-ink"}`}>
            {active && <motion.span layoutId={`nav-${variant}`} className="absolute inset-0 rounded-xl bg-forest"
              transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="relative"><Icon size={variant === "bottom" ? 20 : 18} /></span>
            <span className="relative">{label}</span>
            {id === "supply" && lowCount > 0 && <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-amber md:right-3 md:top-3" aria-label="Low supply" />}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      <TopBar onboarded={state.onboarded} day={state.currentDay} isSample={state.isSample}
        onToggleSample={state.isSample ? r.reset : r.loadSample} onReset={r.reset} />
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-6 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8 md:pb-12">
        {state.onboarded && <aside className="md:sticky md:top-24 md:h-fit">{nav("side")}</aside>}
        <main className={state.onboarded ? "" : "md:col-span-2"}>
          {!state.onboarded ? (
            <RoutineBuilder key="first" state={state} firstRun onSave={(k, i, w, s) => { r.saveRoutine(k, i, w, s); setTab("today"); }} />
          ) : tab === "today" ? (
            <TodayRoutine state={state} stats={stats} onToggle={r.toggleStep} onNextDay={r.simulateNextDay}
              onGoSupply={() => setTab("supply")} onGoJourney={() => setTab("journey")} />
          ) : tab === "journey" ? (
            <div className="space-y-8">
              <Timeline productIds={state.productIds} currentDay={state.currentDay} onJumpToCheckIn={goCheckIn} />
              <SelfCheck currentDay={state.currentDay} checkIns={state.checkIns} onSave={r.saveCheckIn} />
            </div>
          ) : tab === "supply" ? (
            <SupplyTracker state={state} onRestock={r.restock} />
          ) : (
            <RoutineBuilder key={`${state.kitId}-${state.productIds.join()}`} state={state} firstRun={false}
              onSave={(k, i, w, s) => { r.saveRoutine(k, i, w, s); setTab("today"); }} />
          )}
        </main>
      </div>
      {state.onboarded && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 backdrop-blur md:hidden">
          {nav("bottom")}
        </div>
      )}
    </>
  );
}
