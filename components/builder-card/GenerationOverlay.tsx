"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CHECKLIST = ["PHOTO", "BUILDER DATA", "GOA FRAME", "HH GOA BRANDING", "EXPORT"];
const STEP_MS = 220;

export function GenerationOverlay({ onDone }: { onDone: () => void }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= CHECKLIST.length) {
      const t = setTimeout(onDone, 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleCount((c) => c + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [visibleCount, onDone]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-goa-green-950/95 px-6 backdrop-blur-sm"
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-sm text-center">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide text-goa-cream sm:text-3xl">
          Building your
          <br />
          HH Goa identity
        </h2>
        <ul className="mt-8 space-y-3 text-left">
          {CHECKLIST.map((item, i) => (
            <li key={item} className="flex items-center gap-3 font-mono text-sm text-goa-cream/90">
              <AnimatePresence mode="wait">
                {i < visibleCount ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-goa-yellow text-[11px] font-bold text-goa-ink"
                  >
                    ✓
                  </motion.span>
                ) : (
                  <span className="h-5 w-5 rounded-full border-2 border-goa-cream/25" />
                )}
              </AnimatePresence>
              <span className={i < visibleCount ? "opacity-100" : "opacity-40"}>{item}</span>
            </li>
          ))}
        </ul>
        {visibleCount >= CHECKLIST.length && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 font-display text-lg font-semibold uppercase tracking-wide text-goa-yellow"
          >
            Ready to ship.
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
