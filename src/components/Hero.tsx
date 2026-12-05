import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { hero, links, personal } from "@/content/site";
import { projects } from "@/content/projects";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./icons";
import { FitText } from "./FitText";
import { Magnetic, Marquee } from "./primitives";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const lineOneY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -55]);
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);

  const enter = (d: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.001 : 1.1, ease: EASE, delay: reduce ? 0 : d },
  });

  const [leadWord, ...rest] = hero.headline[1].split(" ");
  const bigWord = rest.join(" ");

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-20 md:pt-24">
      {/* layered ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="blueprint absolute inset-0 opacity-70" />
        <motion.div style={{ y: bgY }} className="absolute inset-x-0 top-[-14%] flex justify-center">
          <span className="hollow display select-none text-[clamp(7rem,30vw,26rem)] opacity-[0.06]">
            N
          </span>
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(200,255,0,0.06),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_120%,rgba(0,0,0,0.9),transparent_60%)]" />
      </div>

      <motion.div style={{ opacity: fade }} className="mx-auto max-w-[1720px] px-5 md:px-10">
        {/* meta rule */}
        <motion.div
          {...enter(0.05)}
          className="flex flex-wrap items-center justify-between gap-y-3 border-b border-line pb-4"
        >
          <span className="eyebrow">Portfolio — Vol. 01 / 2026</span>
          <span className="hidden items-center gap-2 eyebrow sm:flex">
            <PinIcon className="h-3.5 w-3.5 text-volt" />
            {personal.location}
          </span>
          <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-bone md:text-[11px]">
            <span className="relative flex h-1.5 w-1.5 text-volt">
              <span className="pulse-ring absolute inset-0 rounded-full" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-volt" />
            </span>
            {personal.statusLabel}
          </span>
        </motion.div>

        {/* headline line 1 */}
        <motion.div style={{ y: lineOneY }} className="pt-6 md:pt-10">
          <motion.div {...enter(0.12)}>
            <FitText
              as="h1"
              text={hero.headline[0]}
              className="text-white"
              max={300}
              fill={0.995}
              letterSpacing={-0.025}
            />
          </motion.div>
        </motion.div>

        {/* headline line 2 */}
        <div className="mt-6 md:mt-10">
          <motion.div {...enter(0.2)}>
            <FitText
              text={leadWord}
              className="mb-2 max-w-[32%] text-volt"
              max={112}
              fill={0.97}
              letterSpacing={-0.01}
            />
            <FitText
              text={bigWord}
              className="text-white"
              max={300}
              fill={0.995}
              letterSpacing={-0.025}
            />
          </motion.div>
        </div>

        {/* intro + links */}
        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-10 border-t border-line pt-8 md:mt-20 md:gap-x-6">
          <motion.div {...enter(0.45)} className="col-span-12 md:col-span-4 lg:col-span-3">
            <p className="eyebrow mb-4">Scroll</p>
            <div className="flex items-center gap-3">
              <motion.span
                className="block h-14 w-px origin-top bg-volt/50"
                animate={reduce ? {} : { scaleY: [0.15, 1, 0.15] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-ash-dim">
                {String(projects.length).padStart(2, "0")} projects
                <br />
                below
              </span>
            </div>
          </motion.div>

          <motion.div {...enter(0.5)} className="col-span-12 md:col-span-5 lg:col-span-5">
            <p className="max-w-[46ch] text-[15px] leading-[1.7] text-bone/85 md:text-[17px]">
              {personal.intro}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ash-dim">
              {personal.discipline}
            </p>
          </motion.div>

          <motion.div {...enter(0.58)} className="col-span-12 md:col-span-3 lg:col-span-4">
            <div className="flex flex-col gap-2.5">
              <Magnetic strength={0.22} className="block w-full">
                <a
                  href={`mailto:${links.email}`}
                  className="group flex h-12 w-full items-center justify-between gap-4 bg-bone px-5 text-ink-deep transition-colors duration-500 hover:bg-volt"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                    Get in touch
                  </span>
                  <MailIcon className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-12 items-center justify-between gap-2 border border-line px-4 transition-colors duration-500 hover:border-bone"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash transition-colors group-hover:text-bone">
                    GitHub
                  </span>
                  <GitHubIcon className="h-4 w-4 text-ash transition-colors group-hover:text-volt" />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-12 items-center justify-between gap-2 border border-line px-4 transition-colors duration-500 hover:border-bone"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash transition-colors group-hover:text-bone">
                    LinkedIn
                  </span>
                  <LinkedInIcon className="h-4 w-4 text-ash transition-colors group-hover:text-volt" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* giant identity marquee */}
      <div className="relative mt-14 border-y border-line bg-ink-deep/70 py-4 md:mt-24 md:py-6">
        <Marquee duration={36}>
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="flex shrink-0 items-baseline">
              <span
                className={`display px-5 text-[clamp(2.2rem,7.5vw,7rem)] md:px-8 ${
                  i % 2 === 1 ? "hollow" : "text-bone"
                }`}
              >
                {hero.marqueeLine}
              </span>
              <ArrowUpRight className="mb-2 h-5 w-5 shrink-0 text-volt md:mb-3 md:h-8 md:w-8" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
