"use client";

import { AnimatePresence, motion } from "framer-motion";
import { PackagePlus, ShoppingBag } from "lucide-react";
import ProductIcon from "@/components/ProductIcon";
import { supplyItems } from "@/lib/schedule";
import type { UserRoutineState } from "@/types/routine";

interface Props {
  state: UserRoutineState;
  onRestock: (id: string) => void;
}

const CATALOG_URL = "https://manmatters.com";

export default function SupplyTracker({ state, onRestock }: Props) {
  const items = supplyItems(state.productIds, state.supply);
  const low = items.filter((i) => i.low);
  const tools = state.productIds.includes("derma-roller");

  return (
    <section aria-labelledby="supply-title" className="space-y-5">
      <div>
        <h2 id="supply-title" className="font-display text-2xl font-bold">Supply countdown</h2>
        <p className="mt-1 text-sm text-muted">Running out mid-routine is the quietest way to lose a streak. Refill with at least 5 days to spare.</p>
      </div>

      <AnimatePresence>
        {low.length > 0 && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-2xl border border-amber-line bg-amber-soft p-4" role="status">
            <p className="font-display font-semibold">Refill soon to protect your streak</p>
            <p className="mt-0.5 text-sm">{low.map((i) => i.product.short).join(", ")} {low.length === 1 ? "is" : "are"} under 5 days of supply.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn-primary !py-2" onClick={() => low.forEach((i) => onRestock(i.product.id))}>
                <PackagePlus size={16} /> Restock all low (+30 days)
              </button>
              <a href={CATALOG_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2">
                <ShoppingBag size={16} /> View on Man Matters
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ul className="grid gap-3 md:grid-cols-2">
        {items.map(({ product, units, days, low: isLow }) => {
          const pct = Math.min(100, (units / product.packUnits) * 100);
          return (
            <li key={product.id} className="card p-4">
              <div className="flex items-center gap-3">
                <ProductIcon icon={product.icon} category={product.category} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display font-semibold">{product.name}</p>
                  <p className="text-sm text-muted">
                    {units} {product.unit} left = <span className={`font-semibold ${isLow ? "text-amber" : "text-ink"}`}>{days} {days === 1 ? "day" : "days"} remaining</span>
                  </p>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={`${product.short} supply`}>
                <motion.div className={`h-full rounded-full ${isLow ? "bg-amber" : "bg-leaf"}`} initial={false}
                  animate={{ width: `${pct}%` }} transition={{ type: "spring", stiffness: 160, damping: 22 }} />
              </div>
              <button type="button" onClick={() => onRestock(product.id)} className="btn-ghost mt-3 w-full !py-2">
                <PackagePlus size={16} /> Restock (+30 days)
              </button>
            </li>
          );
        })}
      </ul>

      {tools && <p className="text-sm text-muted">Derma roller is reusable. Replace the head about every 3 months.</p>}

      <a href={CATALOG_URL} target="_blank" rel="noopener noreferrer"
        className="card flex items-center justify-between gap-3 p-4 transition-colors hover:bg-mint/40">
        <span className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-white"><ShoppingBag size={20} /></span>
          <span>
            <span className="block font-display font-semibold">Man Matters catalog</span>
            <span className="block text-sm text-muted">manmatters.com · opens in a new tab</span>
          </span>
        </span>
        <span className="btn-ghost !py-2">Open</span>
      </a>
      <p className="text-xs text-muted">Restock buttons are a demo. They add 30 days to your counter without placing an order.</p>
    </section>
  );
}
