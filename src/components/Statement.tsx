import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FitText } from "./FitText";
import { Reveal } from "./primitives";

const LINE_A = "04 PROJECTS ACROSS";
const LINE_B = "WEB, MOBILE & EMBEDDED.";

/**
 * The reference's editorial statement band: oversized type that slides
 * horizontally against scroll, anchored by a small mono aside.
 */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const xA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-110, 110]);
  const xB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [130, -130]);

  return (
    <section
      ref={ref}
      aria-label="Statement"
      className="relative overflow-hidden border-y border-line bg-ink-deep py-14 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_15%_50%,rgba(200,255,0,0.06),transparent_65%)]" />

      <div className="relative mx-auto max-w-[1720px] px-5 md:px-10">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-4 md:mb-12">
            <span className="eyebrow text-volt">Statement</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash-dim">
              Embedded · Mobile · Web · Backend
            </span>
          </div>
        </Reveal>

        <motion.div style={{ x: xA }}>
          <FitText
            text={LINE_A}
            className="text-bone"
            max={200}
            fill={0.995}
            letterSpacing={-0.028}
          />
        </motion.div>
        <motion.div style={{ x: xB }} className="mt-1 md:mt-2">
          <FitText
            text={LINE_B}
            className="hollow-volt"
            max={200}
            fill={0.995}
            letterSpacing={-0.028}
          />
        </motion.div>

        <Reveal delay={0.1} className="mt-10 grid grid-cols-12 gap-4 md:mt-14">
          <p className="col-span-12 text-[14px] leading-[1.75] text-ash md:col-span-5 md:col-start-7 md:text-[15.5px]">
            Developing web applications and creating digital content through technology and
            creativity.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
