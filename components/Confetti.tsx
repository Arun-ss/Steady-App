"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const COLORS = ["#164232", "#2C7A57", "#DDEFE5", "#B7791F", "#F0D9AE"];

/** Pass an incrementing `burst` number to fire a short confetti shower. */
export default function Confetti({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const pieces = useMemo(
    () => Array.from({ length: 28 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 520,
      y: 140 + Math.random() * 260,
      r: (Math.random() - 0.5) * 540,
      color: COLORS[i % COLORS.length],
      size: 6 + Math.random() * 6,
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst],
  );

  useEffect(() => {
    if (burst === 0 || reduce) return;
    setActive(true);
    const t = setTimeout(() => setActive(false), 1600);
    return () => clearTimeout(t);
  }, [burst, reduce]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-1/3 z-50 flex justify-center" aria-hidden>
      <AnimatePresence>
        {active &&
          pieces.map((p) => (
            <motion.span key={`${burst}-${p.id}`} className="absolute rounded-[2px]"
              style={{ width: p.size, height: p.size * 0.6, background: p.color }}
              initial={{ x: 0, y: -20, opacity: 1, rotate: 0, scale: 1 }}
              animate={{ x: p.x, y: p.y, opacity: 0, rotate: p.r, scale: 0.8 }}
              transition={{ duration: 1.3, ease: "easeOut" }} />
          ))}
      </AnimatePresence>
    </div>
  );
}
