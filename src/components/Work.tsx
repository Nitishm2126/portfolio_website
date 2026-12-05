import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { projects, type Project } from "@/content/projects";
import { links, work } from "@/content/site";
import { ArrowUpRight, GitHubIcon } from "./icons";
import { FitText } from "./FitText";
import { MaskLines, Reveal, SectionHead } from "./primitives";
import { ProjectModal } from "./ProjectModal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ASPECT: Record<Project["layout"], string> = {
  wide: "aspect-[4/3] md:aspect-[4/3]",
  tall: "aspect-[4/5] md:aspect-[3/4]",
  banner: "aspect-[4/3] md:aspect-[16/9]",
};

function Tile({ p, onOpen, i }: { p: Project; onOpen: (p: Project) => void; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className={`group relative col-span-1 ${p.span}`}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 46 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: reduce ? 0.001 : 0.9, ease: EASE, delay: reduce ? 0 : (i % 3) * 0.09 }}
    >
      <div
        data-cursor="view"
        className={`relative w-full overflow-hidden border border-line bg-ink-card ${ASPECT[p.layout]}`}
      >
        <img
          src={p.image}
          alt={p.alt}
          loading="lazy"
          decoding="async"
          className="duotone absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.94)_4%,rgba(10,10,10,0.45)_46%,rgba(10,10,10,0.15)_100%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(90%_70%_at_50%_0%,rgba(200,255,0,0.13),transparent_60%)]" />

        {/* corner meta */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3 md:p-4">
          <span className="border border-white/15 bg-ink-deep/60 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-bone/80 backdrop-blur-[2px]">
            {p.index}
          </span>
          <span className="flex items-center gap-2 border border-white/15 bg-ink-deep/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ash backdrop-blur-[2px]">
            <span className="h-1 w-1 rounded-full bg-volt" />
            {p.status}
          </span>
        </div>

        {/* sweep line on hover */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-volt transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />

        {/* copy */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 md:p-5">
          <p className="mb-1.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.18em] text-volt/90 opacity-80 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
            {p.kicker}
          </p>
          <h3 className="display text-[clamp(1.7rem,3.4vw,3.2rem)] text-white transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-0.5">
            {p.name}
          </h3>
          <p className="mt-2 line-clamp-2 max-w-[46ch] text-[12.5px] leading-[1.6] text-ash md:max-h-0 md:overflow-hidden md:text-[13.5px] md:opacity-0 md:transition-all md:duration-700 md:ease-[cubic-bezier(.22,1,.36,1)] md:group-hover:max-h-40 md:group-hover:opacity-100">
            {p.summary}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {p.tags.slice(0, 4).map((t) => (
              <span
                key={t}
                className="border border-white/12 px-2 py-[3px] font-mono text-[9px] uppercase tracking-[0.14em] text-ash transition-colors duration-500 group-hover:border-white/25 group-hover:text-bone/85"
              >
                {t}
              </span>
            ))}
            {p.tags.length > 4 && (
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash-dim">
                +{p.tags.length - 4}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpen(p)}
          aria-label={`Open ${p.name} project details`}
          className="absolute inset-0 z-10 h-full w-full cursor-pointer"
        />
      </div>
    </motion.article>
  );
}

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);

  const step = (dir: 1 | -1) =>
    setOpen((cur) => {
      if (!cur) return cur;
      const idx = projects.findIndex((p) => p.id === cur.id);
      const next = (idx + dir + projects.length) % projects.length;
      return projects[next];
    });

  return (
    <section id="work" className="relative border-t border-line py-16 md:py-28">
      <div className="mx-auto max-w-[1720px] px-5 md:px-10">
        <Reveal>
          <SectionHead
            index="01"
            label="Selected work"
            right={
              <span className="font-mono text-[11px] tracking-[0.18em] text-ash">
                {String(projects.length).padStart(2, "0")} PROJECTS
              </span>
            }
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-12 gap-x-4 gap-y-8 md:mt-14 md:gap-x-6">
          <div className="col-span-12 lg:col-span-8">
            <MaskLines
              lines={[work.heading[0]]}
              className="display text-[clamp(2.2rem,7.1vw,6.8rem)] text-white"
            />
            <FitText
              text={work.heading[1]}
              className="text-white"
              max={340}
              fill={0.995}
              letterSpacing={-0.03}
            />
          </div>
          <Reveal delay={0.15} className="col-span-12 lg:col-span-4">
            <div className="flex h-full flex-col justify-end gap-4 lg:border-l lg:border-line lg:pl-6">
              <p className="text-[14.5px] leading-[1.75] text-ash md:text-[16px]">{work.body}</p>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ash-dim">
                {work.note}
              </p>
            </div>
          </Reveal>
        </div>

        {/* bento */}
        <div className="mt-10 grid grid-cols-1 gap-3 md:mt-16 md:grid-cols-12 md:gap-4">
          {projects.map((p, i) => (
            <Tile key={p.id} p={p} i={i} onOpen={setOpen} />
          ))}

          {/* github tile */}
          <motion.article
            className="group relative col-span-1 md:col-span-4"
            initial={{ opacity: 0, y: 46 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.18 }}
          >
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="link"
              className="relative flex h-full min-h-[280px] w-full flex-col justify-between overflow-hidden border border-line bg-ink-raise p-5 transition-colors duration-700 hover:border-volt md:min-h-0"
            >
              <span className="pointer-events-none absolute inset-0 blueprint opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-[0.22em] text-volt">SRC</span>
                <GitHubIcon className="h-6 w-6 text-ash transition-all duration-700 group-hover:rotate-12 group-hover:text-volt" />
              </div>
              <div className="relative">
                <h3 className="display text-[clamp(2rem,4vw,3.6rem)] leading-[0.86] text-white">
                  EVERYTHING
                  <br />
                  ELSE LIVES
                  <br />
                  ON GITHUB.
                </h3>
                <span className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ash transition-colors duration-500 group-hover:text-bone">
                  @{links.github.replace(/\/+$/, "").split("/").pop()}
                  <ArrowUpRight className="h-4 w-4 text-volt transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </a>
          </motion.article>
        </div>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} onStep={step} />
    </section>
  );
}
