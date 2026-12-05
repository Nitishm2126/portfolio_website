import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { personal } from "@/content/site";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/** Short ink curtain on first paint. Skipped entirely for reduced motion. */
export function Preloader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(Boolean(reduce));

  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    const id = window.setTimeout(() => setDone(true), 1250);
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-end justify-between overflow-hidden bg-ink-deep px-5 pb-6 md:px-10 md:pb-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: EASE }}
        >
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
            className="display text-[clamp(2.6rem,11vw,9rem)] leading-[0.82] text-bone"
          >
            {personal.firstName.toUpperCase()}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-volt"
          >
            {personal.handle} — Chennai, IN
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
