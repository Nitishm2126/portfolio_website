import { motion, useReducedMotion } from "framer-motion";
import { achievements, feature, type Achievement } from "@/content/achievements";
import { recognition } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { FitText } from "./FitText";
import { MaskLines, Reveal, SectionHead } from "./primitives";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Row({ a, i }: { a: Achievement; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: reduce ? 0.001 : 0.75, ease: EASE, delay: reduce ? 0 : i * 0.06 }}
      className="group relative border-b border-line"
    >
      <span className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-volt transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
      <div className="grid grid-cols-12 items-center gap-3 px-1 py-5 transition-[padding,background-color] duration-700 group-hover:bg-ink-raise/60 group-hover:px-4 md:py-7">
        <span className="col-span-2 font-mono text-[10px] tracking-[0.2em] text-ash-dim transition-colors group-hover:text-volt md:col-span-1">
          {String(i + 1).padStart(2, "0")}
        </span>
        <div className="col-span-10 md:col-span-5">
          <h4 className="display text-[clamp(1.35rem,2.9vw,2.5rem)] leading-[0.95] text-bone transition-colors duration-500 group-hover:text-white">
            {a.title}
          </h4>
        </div>
        <p className="col-span-12 text-[12.5px] leading-relaxed text-ash md:col-span-4 md:text-[13.5px]">
          {a.note}
        </p>
        <div className="col-span-12 flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
          <span className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ash transition-colors duration-500 group-hover:border-volt/50 group-hover:text-volt">
            {a.kind}
          </span>
          <ArrowUpRight className="hidden h-4 w-4 text-ash-dim transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-volt md:block" />
        </div>
      </div>
    </motion.li>
  );
}

export function Recognition() {
  const reduce = useReducedMotion();
  return (
    <section id="recognition" className="relative border-t border-line py-16 md:py-28">
      <div className="mx-auto max-w-[1720px] px-5 md:px-10">
        <Reveal>
          <SectionHead
            index="02"
            label="Achievements & recognition"
            right={
              <span className="font-mono text-[11px] tracking-[0.18em] text-ash">
                TEAM FINEWORKS
              </span>
            }
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-12 gap-x-4 gap-y-8 md:mt-14 md:gap-x-6">
          <div className="col-span-12 lg:col-span-8">
            <MaskLines
              lines={[recognition.heading[0]]}
              className="display text-[clamp(2.2rem,7.1vw,6.8rem)] text-white"
            />
            <FitText
              text={recognition.heading[1]}
              className="text-white"
              max={340}
              fill={0.995}
              letterSpacing={-0.03}
            />
          </div>
          <Reveal delay={0.15} className="col-span-12 lg:col-span-4">
            <div className="flex h-full flex-col justify-end lg:border-l lg:border-line lg:pl-6">
              <p className="text-[14.5px] leading-[1.75] text-ash md:text-[16px]">
                {recognition.body}
              </p>
            </div>
          </Reveal>
        </div>

        {/* feature result */}
        <Reveal className="mt-10 md:mt-16">
          <motion.div
            whileHover={reduce ? {} : { y: -4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="group relative overflow-hidden border border-line bg-ink-raise"
          >
            <span className="pointer-events-none absolute inset-0 blueprint opacity-40" />
            <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_100%_at_0%_50%,rgba(200,255,0,0.09),transparent_60%)]" />

            <div className="relative grid grid-cols-12 gap-x-4 gap-y-8 p-5 md:p-8">
              <div className="col-span-12 md:col-span-5">
                <p className="eyebrow mb-4">5G Innovation Hackathon — 2026</p>
                <div className="flex items-end gap-3">
                  <FitText
                    text={feature.rank}
                    className="max-w-[62%] text-volt"
                    max={230}
                    fill={0.96}
                    letterSpacing={-0.04}
                  />
                  <span className="display mb-2 text-[clamp(1rem,2vw,1.7rem)] leading-[0.85] text-bone">
                    PLACE
                    <br />
                    <span className="text-ash">WINNER</span>
                  </span>
                </div>
              </div>

              <div className="col-span-12 flex flex-col justify-between gap-6 md:col-span-7">
                <div>
                  <h3 className="display text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[0.92] text-white">
                    {feature.title}
                  </h3>
                  <div className="mt-4 flex flex-col gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
                    <span>{feature.issuer}</span>
                    <span className="text-ash-dim">{feature.venue}</span>
                  </div>
                </div>

                <div className="border-t border-line pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="eyebrow">
                      Team <span className="text-bone">{feature.team}</span> — built{" "}
                      <span className="text-volt">{feature.project}</span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash-dim">
                      {feature.line}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {feature.members.map((m, i) => (
                      <motion.span
                        key={m}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reduce ? 0.001 : 0.5,
                          ease: EASE,
                          delay: reduce ? 0 : 0.1 + i * 0.07,
                        }}
                        className="flex items-center gap-2 border border-line bg-ink px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-bone transition-colors duration-500 hover:border-volt hover:text-volt"
                      >
                        <span className="h-1 w-1 rounded-full bg-volt" />
                        {m}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </Reveal>

        {/* credential ledger */}
        <div className="mt-12 md:mt-16">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
            <span className="eyebrow">Credentials & memberships</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash-dim">
              Verified only
            </span>
          </div>
          <ul className="border-t border-line">
            {achievements.map((a, i) => (
              <Row key={a.id} a={a} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
