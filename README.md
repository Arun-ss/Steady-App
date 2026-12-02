# Steady — a Man Matters routine companion (Mosaic Fellowship Part 2)

Next.js 14 (App Router) · React 18 · TypeScript (strict) · Tailwind CSS · Framer Motion · Lucide.
No login, no personal data, no external images. All state lives in `localStorage` (key `steady.routine.v1`).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build
```

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. vercel.com → Add New Project → import the repo (framework auto-detected as Next.js).
3. Click Deploy. No environment variables needed.
(Or: `npx vercel` from this folder.)

## Reviewer shortcuts
- **Load Sample Active Routine (Day 18)** toggle in the top bar: 6-day streak, Week 3 shedding alert, low Biotin supply (3 days), and a derma-roller night with Minoxidil paused. Toggle off to reset.
- **Simulate next day** on the Today screen to test streaks and supply countdowns.
- **Restock (+30 days)** on the Supply tab.

## Structure
```
app/            layout, page (tab shell), globals.css, icon.svg
components/     RoutineBuilder, TodayRoutine, StepCard, ConsistencyRing, Timeline, SelfCheck, SupplyTracker, TopBar, Confetti, ProductIcon
data/           products.ts (products, kits, milestones), sample.ts (Day 18 demo state)
hooks/          useRoutineStorage.ts
lib/            schedule.ts (conflict-free schedule, supply math), stats.ts (streak, score)
types/          routine.ts
```

## Notes
- Product doses and timeline copy are illustrative concept content, not medical advice.
- Day 1 is the day the routine is started; weekdays are derived from it (Mon = 0).
