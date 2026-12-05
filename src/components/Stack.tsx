import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { skillGroups } from "@/content/skills";
import { stack } from "@/content/site";
import { Plus, TechGlyph } from "./icons";
import { FitText } from "./FitText";
import { MaskLines, Reveal, SectionHead } from "./primitives";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const totalItems = skillGroups.reduce((n, g) => n + g.items.length, 0);

function Group({
  g,
  open,
  onToggle,
}: {
  g: (typeof skillGroups)[number];
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: reduce ? 0.001 : 0.8, ease: EASE }}
      className={`group relative border-b border-line transition-colors duration-500 ${
        open ? "bg-ink-raise/50" : "hover:bg-ink-raise/30"
      }`}
    >
      <span
        className={`absolute left-0 top-0 h-full w-px origin-top bg-volt transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
          open ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
        }`}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-4 px-1 py-6 text-left transition-[padding] duration-700 group-hover:px-4 md:gap-6 md:py-8"
      >
        <span
          className={`font-mono text-[10px] tracking-[0.2em] transition-colors duration-500 ${
            open ? "text-volt" : "text-ash-dim group-hover:text-volt"
          }`}
        >
          {g.index}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span
              className={`display text-[clamp(1.6rem,4.4vw,3.6rem)] leading-[0.94] transition-colors duration-500 ${
                open ? "text-white" : "text-bone group-hover:text-white"
              }`}
            >
              {g.title}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash-dim">
              {String(g.items.length).padStart(2, "0")} items
            </span>
          </span>
          <span className="mt-2 block text-[13px] leading-relaxed text-ash md:text-[14.5px]">
            {g.blurb}
          </span>
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-500 ${
            open
              ? "rotate-45 border-volt text-volt"
              : "border-line text-ash group-hover:border-bone group-hover:text-bone"
          }`}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0.001 : 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2 px-1 pb-7 sm:grid-cols-3 md:px-4 lg:grid-cols-4">
              {g.items.map((it, i) => (
                <motion.div
                  key={it.name}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduce ? 0.001 : 0.5,
                    ease: EASE,
                    delay: reduce ? 0 : i * 0.045,
                  }}
                  className="group/chip flex items-center gap-3 border border-line bg-ink px-3 py-3 transition-all duration-500 hover:-translate-y-0.5 hover:border-volt/60 hover:bg-ink-card"
                >
                  <TechGlyph
                    name={it.glyph}
                    className="h-[18px] w-[18px] shrink-0 text-ash transition-colors duration-500 group-hover/chip:text-volt"
                  />
                  <span className="truncate font-mono text-[11px] uppercase tracking-[0.12em] text-bone/90">
                    {it.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Stack() {
  const [openId, setOpenId] = useState<string>(skillGroups[0].id);

  return (
    <section id="stack" className="relative border-t border-line py-16 md:py-28">
      <div className="mx-auto max-w-[1720px] px-5 md:px-10">
        <Reveal>
          <SectionHead
            index="03"
            label="Technology & skills"
            right={
              <span className="font-mono text-[11px] tracking-[0.18em] text-ash">
                {String(totalItems).padStart(2, "0")} TOOLS
              </span>
            }
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-14 md:gap-x-8">
          {/* sticky title column */}
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <MaskLines
                lines={[stack.heading[0]]}
                className="display text-[clamp(2.2rem,7vw,6.4rem)] text-white"
              />
              <FitText
                text={stack.heading[1]}
                className="text-white"
                max={300}
                fill={0.99}
                letterSpacing={-0.03}
              />
              <Reveal delay={0.12} className="mt-6 max-w-[42ch]">
                <p className="text-[14.5px] leading-[1.75] text-ash md:text-[16px]">
                  {stack.body}
                </p>
              </Reveal>

              <div className="mt-8 hidden items-end gap-6 border-t border-line pt-6 lg:flex">
                <div>
                  <p className="display text-[3.4rem] leading-none text-volt">05</p>
                  <p className="eyebrow mt-1">Disciplines</p>
                </div>
                <div>
                  <p className="display text-[3.4rem] leading-none text-bone">
                    {String(totalItems).padStart(2, "0")}
                  </p>
                  <p className="eyebrow mt-1">Tools & interests</p>
                </div>
                <p className="ml-auto max-w-[18ch] text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ash-dim">
                  Tap a row to open it
                </p>
              </div>
            </div>
          </div>

          {/* expanding rows */}
          <div className="col-span-12 border-t border-line lg:col-span-7">
            {skillGroups.map((g) => (
              <Group
                key={g.id}
                g={g}
                open={openId === g.id}
                onToggle={() => setOpenId((cur) => (cur === g.id ? "" : g.id))}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
