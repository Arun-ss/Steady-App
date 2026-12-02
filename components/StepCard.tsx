"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";
import { useId, useState } from "react";
import ProductIcon from "@/components/ProductIcon";
import type { Product, RoutineStep } from "@/types/routine";

interface Props {
  step: RoutineStep;
  product: Product;
  done: boolean;
  onToggle: () => void;
  index: number;
}

export default function StepCard({ step, product, done, onToggle, index }: Props) {
  const [showWhy, setShowWhy] = useState(false);
  const whyId = useId();
  return (
    <motion.li layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 300, damping: 26 }}
      className={`card p-4 transition-colors ${done ? "border-leaf/40 bg-mint/40" : ""}`}>
      <div className="flex items-start gap-3">
        <ProductIcon icon={product.icon} category={product.category} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className={`font-display text-base font-semibold ${done ? "text-muted line-through decoration-leaf/50" : ""}`}>
              {product.name}
            </h3>
            <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line">
              {product.badge}
            </span>
          </div>
          <p className="mt-1 text-sm leading-snug text-muted">{step.tip}</p>
          <button type="button" onClick={() => setShowWhy((v) => !v)} aria-expanded={showWhy} aria-controls={whyId}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-leaf hover:text-forest">
            <Info size={13} /> Why this matters
          </button>
        </div>
        <motion.button type="button" onClick={onToggle} aria-pressed={done}
          aria-label={done ? `Undo ${product.name}` : `Mark ${product.name} done`}
          whileTap={{ scale: 0.88 }} animate={{ scale: done ? [1, 1.18, 1] : 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 16 }}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            done ? "border-forest bg-forest" : "border-line bg-white hover:border-leaf"}`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={false}
              animate={{ pathLength: done ? 1 : 0, opacity: done ? 1 : 0 }} transition={{ duration: 0.25 }} />
          </svg>
        </motion.button>
      </div>
      <AnimatePresence initial={false}>
        {showWhy && (
          <motion.div id={whyId} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="mt-3 rounded-xl bg-surface p-3 text-sm leading-relaxed text-ink">{step.why}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
