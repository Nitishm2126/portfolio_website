import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { about, personal } from "@/content/site";
import { FitText } from "./FitText";
import { MaskLines, Reveal, SectionHead } from "./primitives";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const ghostY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 60]);

  return (
    <section
      ref={ref}
      id="about"
      className="relative overflow-hidden border-t border-line py-16 md:py-28"
    >
      <motion.span
        aria-hidden
        style={{ y: ghostY }}
        className="hollow display pointer-events-none absolute -right-6 top-16 hidden select-none text-[clamp(8rem,17vw,17rem)] opacity-[0.05] xl:block"
      >
        CCE
      </motion.span>

      <div className="relative mx-auto max-w-[1720px] px-5 md:px-10">
        <Reveal>
          <SectionHead
            index="04"
            label="About"
            right={
              <span className="font-mono text-[11px] tracking-[0.18em] text-ash">
                {personal.locationShort.toUpperCase()}
              </span>
            }
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-12 gap-x-4 gap-y-12 md:mt-14 md:gap-x-6">
          {/* portrait */}
          <div className="col-span-12 md:col-span-5 lg:col-span-4">
            <motion.div style={{ y: imgY }}>
              <div className="group relative border border-line bg-ink-card transition-colors duration-700 hover:border-volt/40">
                <div data-cursor="view" className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={personal.portraits.about}
                    alt="Nitish M working at a desk with code on screen and hardware on the bench"
                    loading="lazy"
                    decoding="async"
                    className="duotone h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-line px-3 py-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Fig. 02 — Bench hours
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* copy */}
          <div className="col-span-12 min-w-0 md:col-span-7 lg:col-span-8">
            <div className="mb-10 md:mb-12">
              <MaskLines
                lines={[about.heading[0]]}
                className="display text-[clamp(2.4rem,8vw,7rem)] leading-[0.9] text-white"
              />
              <FitText
                text={about.heading[1]}
                className="mt-2 text-volt md:mt-3"
                tagClassName="leading-[0.88]"
                max={300}
                fill={0.985}
                letterSpacing={-0.01}
              />
            </div>

            <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
              <div className="min-w-0 lg:col-span-7">
                <Reveal>
                  <p className="display max-w-[28ch] text-[clamp(1.35rem,2.4vw,2.1rem)] leading-[1.24] tracking-[0.01em] text-bone">
                    {about.paragraphs[0]}
                  </p>
                </Reveal>
                <Reveal delay={0.08} className="mt-6 md:mt-7">
                  <p className="max-w-[54ch] text-[15px] leading-[1.8] text-ash md:text-[16.5px]">
                    {about.paragraphs[1]}
                  </p>
                </Reveal>
                <Reveal delay={0.14} className="mt-5">
                  <p className="max-w-[54ch] text-[15px] leading-[1.8] text-ash md:text-[16.5px]">
                    {about.paragraphs[2]}
                  </p>
                </Reveal>
              </div>

              <div className="min-w-0 lg:col-span-5 lg:border-l lg:border-line lg:pl-8">
                <Reveal delay={0.1}>
                  <p className="border-l-2 border-volt pl-4 text-[15px] font-medium italic leading-[1.7] text-bone md:text-[17px]">
                    “{about.paragraphs[3]}”
                  </p>
                </Reveal>

                <Reveal delay={0.18} className="mt-8">
                  <dl className="border-t border-line">
                    {about.facts.map((f) => (
                      <div
                        key={f.k}
                        className="group flex items-baseline justify-between gap-4 border-b border-line-soft py-2.5 transition-colors duration-500 hover:bg-ink-raise/50"
                      >
                        <dt className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ash-dim transition-colors duration-500 group-hover:text-volt">
                          {f.k}
                        </dt>
                        <dd className="text-right text-[12.5px] leading-snug text-bone/85 md:text-[13.5px]">
                          {f.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
