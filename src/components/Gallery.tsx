import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { frames } from "@/content/gallery";
import { offHours } from "@/content/site";
import { Close } from "./icons";
import { MaskLines, Reveal, SectionHead } from "./primitives";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Offset = { x: number; y: number; r: number };

const seed = frames.map((f) => ({ x: f.x * 9, y: f.y * 11, r: f.r }));

export function Gallery() {
  const boardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const [offsets, setOffsets] = useState<Offset[]>(seed);
  const [lit, setLit] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const apply = () => setFine(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!fine) setOffsets(frames.map(() => ({ x: 0, y: 0, r: 0 })));
    else setOffsets(seed);
  }, [fine]);

  const shuffle = useCallback(() => {
    const w = boardRef.current?.clientWidth ?? 1000;
    const rx = Math.min(w * 0.09, 130);
    const ry = Math.min(w * 0.07, 90);
    setOffsets(
      frames.map(() => ({
        x: (Math.random() * 2 - 1) * rx,
        y: (Math.random() * 2 - 1) * ry,
        r: (Math.random() * 2 - 1) * 7,
      }))
    );
  }, []);

  const tidy = useCallback(
    () => setOffsets(frames.map(() => ({ x: 0, y: 0, r: 0 }))),
    []
  );

  return (
    <section id="offhours" className="relative border-t border-line py-16 md:py-28">
      <div className="mx-auto max-w-[1720px] px-5 md:px-10">
        <Reveal>
          <SectionHead
            index="05"
            label="Beyond the code"
            right={
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={tidy}
                  className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ash transition-colors duration-500 hover:border-bone hover:text-bone"
                >
                  {offHours.controls.tidy}
                </button>
                <button
                  type="button"
                  onClick={shuffle}
                  className="border border-volt px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-volt transition-colors duration-500 hover:bg-volt hover:text-ink-deep"
                >
                  {offHours.controls.shuffle}
                </button>
              </div>
            }
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-12 gap-x-4 gap-y-6 md:mt-14 md:gap-x-6">
          <div className="col-span-12 lg:col-span-8">
            <MaskLines
              lines={[offHours.heading[0]]}
              className="display text-[clamp(2.1rem,7.4vw,6.8rem)] text-white"
            />
            <MaskLines
              lines={[offHours.heading[1]]}
              delay={0.08}
              className="display hollow text-[clamp(2.1rem,7.4vw,6.8rem)]"
            />
          </div>
          <Reveal delay={0.15} className="col-span-12 lg:col-span-4">
            <div className="flex h-full flex-col justify-end gap-3 lg:border-l lg:border-line lg:pl-6">
              <p className="text-[14.5px] leading-[1.75] text-ash md:text-[16px]">
                {offHours.body}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash-dim">
                {offHours.hint}
              </p>
            </div>
          </Reveal>
        </div>

        {/* controls for small screens */}
        <div className="mt-6 flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={shuffle}
            className="flex-1 border border-volt px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-volt"
          >
            {offHours.controls.shuffle}
          </button>
          <button
            type="button"
            onClick={tidy}
            className="flex-1 border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ash"
          >
            {offHours.controls.tidy}
          </button>
        </div>

        {/* board */}
        <div
          ref={boardRef}
          className="relative mt-10 grid grid-cols-2 items-start gap-3 md:mt-16 md:grid-cols-4 md:gap-5"
        >
          {frames.map((f, i) => {
            const o = offsets[i] ?? { x: 0, y: 0, r: 0 };
            const tall = i % 3 === 1;
            return (
              <motion.figure
                key={f.id}
                drag={fine && !reduce}
                dragConstraints={boardRef}
                dragElastic={0.14}
                dragMomentum={false}
                whileDrag={{ scale: 1.05, zIndex: 40, cursor: "grabbing" }}
                animate={{
                  x: fine && !reduce ? o.x : 0,
                  y: fine && !reduce ? o.y : 0,
                  rotate: fine && !reduce ? o.r : 0,
                }}
                transition={{ duration: reduce ? 0.001 : 0.85, ease: EASE }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-6%" }}
                onTap={() => setLit(i)}
                className={`group relative z-10 cursor-grab touch-pan-y ${
                  i % 3 === 1 ? "md:mt-12" : i % 3 === 2 ? "md:mt-5" : ""
                }`}
                style={{ willChange: "transform" }}
              >
                <div className="relative overflow-hidden border border-line bg-ink-card p-1.5 transition-colors duration-500 group-hover:border-volt/50 md:p-2">
                  <div
                    className={`relative w-full overflow-hidden ${
                      tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={f.src}
                      alt={f.caption}
                      loading="lazy"
                      decoding="async"
                      className="duotone h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-ink-deep/25 transition-opacity duration-700 group-hover:opacity-0" />
                  </div>
                  <figcaption className="flex items-baseline justify-between gap-2 px-1 pb-0.5 pt-2">
                    <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.16em] text-ash transition-colors duration-500 group-hover:text-bone">
                      {f.caption}
                    </span>
                    <span className="shrink-0 font-mono text-[9px] tracking-[0.16em] text-ash-dim">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            );
          })}
        </div>

        <p className="mt-10 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-ash-dim md:mt-16">
          Frames are stock placeholders wired into the board — swap them for real photographs in{" "}
          <span className="text-ash">/src/content/gallery.ts</span>. Credits:{" "}
          {frames.map((f) => f.credit.split(" / ")[0]).join(" · ")} / Pexels.
        </p>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lit !== null && (
          <motion.div
            className="fixed inset-0 z-[85] flex items-center justify-center bg-ink-deep/94 p-4 backdrop-blur-md md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.001 : 0.35 }}
            onClick={() => setLit(null)}
            role="dialog"
            aria-modal="true"
            aria-label={frames[lit].caption}
          >
            <button
              type="button"
              onClick={() => setLit(null)}
              aria-label="Close image"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-line text-ash transition-colors hover:border-volt hover:text-volt md:right-8 md:top-8"
            >
              <Close className="h-4 w-4" />
            </button>
            <motion.figure
              className="max-h-full w-full max-w-[1100px] border border-line bg-ink"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: reduce ? 0.001 : 0.55, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={frames[lit].src}
                alt={frames[lit].caption}
                className="max-h-[74vh] w-full object-cover"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
                <span className="display text-[1.3rem] text-white">{frames[lit].caption}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash-dim">
                  {frames[lit].meta} — {frames[lit].credit}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
